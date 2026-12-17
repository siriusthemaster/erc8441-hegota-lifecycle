// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

// Local models of the two EIP-8151 vouch rules, for an EVM that implements neither
// (Foundry's revm). They model behaviour, not price: the gas a model burns is the gas of
// its Solidity code, not the gas of the EIP.

address constant VOUCH_ADDRESS = address(0x12);
// The ecRecover model that follows ethereum/EIPs 78597b80 (vouch = transient storage slot).
address constant RECOVER_TSTORE_RULE = address(0x815101);
// The ecRecover model that follows ethereum/EIPs PR 12949 at dbd6e37f (vouch = VOUCH precompile).
address constant RECOVER_VOUCH_RULE = address(0x815102);

bytes32 constant VOUCH_PREFIX = keccak256("EIP-8151 vouch");

interface ITloadView {
    function tloadView(bytes32 slot) external view returns (bytes32);
}

/// @notice ecRecover with the EIP-8151 account code check and vouch lookup. Etched at
///         RECOVER_TSTORE_RULE and at RECOVER_VOUCH_RULE; the address selects the rule.
/// @dev Differences from the precompile: no EIP-8038 code check price, no block access list
///      record, and the TSTORE rule reads the account's transient storage through a view
///      call into the account (`tloadView`), because no opcode reads another account's.
contract EcRecover8151Model {
    fallback(bytes calldata) external returns (bytes memory) {
        bytes memory input = new bytes(128); // zero-padded or truncated to four words
        assembly {
            let n := calldatasize()
            if gt(n, 128) { n := 128 }
            calldatacopy(add(input, 32), 0, n)
        }
        (bool ok, bytes memory out) = address(1).staticcall(input);
        if (!ok || out.length != 32) return "";
        address recovered = abi.decode(out, (address));

        bytes memory code = recovered.code;
        bool permitted =
            code.length == 0 || (code.length == 23 && code[0] == 0xef && code[1] == 0x01 && code[2] == 0x00);
        if (permitted) return out;

        bool vouched;
        if (address(this) == RECOVER_TSTORE_RULE) {
            bytes32 slot = keccak256(abi.encodePacked(VOUCH_PREFIX, input));
            try ITloadView(recovered).tloadView(slot) returns (bytes32 v) {
                vouched = v != 0;
            } catch {}
        } else {
            (bool ok2, bytes memory r) = VOUCH_ADDRESS.staticcall(abi.encode(recovered, keccak256(input)));
            vouched = ok2 && r.length == 32 && abi.decode(r, (uint256)) != 0;
        }
        return vouched ? out : bytes("");
    }
}

/// @notice The VOUCH precompile of PR 12949, etched at 0x12.
/// @dev The per-transaction set of (caller, key) pairs is this contract's transient storage:
///      it lasts for the transaction, it is rolled back with a reverting scope, and writing it
///      in a static context halts, which are the three properties the PR gives the set.
///      Differences from the precompile: it does not cost exactly VOUCH_GAS (the insufficient
///      gas threshold is 100 gas at entry, less the few gas of the entry code), and an etched
///      account is cold on first access while a precompile is always warm.
contract VouchPrecompileModel {
    fallback() external payable {
        // Lookup by the ecRecover model: (address, key) -> 1 or 0. Not part of the precompile.
        if (msg.sender == RECOVER_VOUCH_RULE && msg.data.length == 64) {
            bytes32 pairKey = keccak256(msg.data);
            assembly {
                mstore(0, tload(pairKey))
                return(0, 32)
            }
        }
        assembly {
            // 2. Consume VOUCH_GAS. If the gas is insufficient, halt for out of gas.
            if lt(gas(), 100) { invalid() }
        }
        // 3. Reached by DELEGATECALL or CALLCODE: return empty output.
        if (address(this) != VOUCH_ADDRESS) return;
        // 4. Four 32-byte words, zero-padded or truncated.
        bytes memory input = new bytes(128);
        assembly {
            let n := calldatasize()
            if gt(n, 128) { n := 128 }
            calldatacopy(add(input, 32), 0, n)
        }
        bytes32 pair = keccak256(abi.encode(msg.sender, keccak256(input)));
        assembly {
            // 1. In a static context TSTORE halts exceptionally, as the precompile must.
            tstore(pair, 1)
        }
    }
}
