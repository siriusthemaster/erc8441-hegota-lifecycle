// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

/// @title VouchFixture: one account code that can vouch for an ecRecover input in two ways
/// @notice Measurement fixture for EIP-8151 "Vouched Signatures". It is the code a rejected
///         account (EIP-7851 0xef0101 delegation, or plain contract code) runs as its own.
///         Variant TSTORE is the rule merged in ethereum/EIPs 78597b80: a non-zero value in
///         the account's transient storage at keccak256(VOUCH_PREFIX || hash || v || r || s).
///         Variant VOUCH is the rule proposed in ethereum/EIPs PR 12949 (dbd6e37f): a CALL to
///         the VOUCH precompile at 0x12 with hash || v || r || s.
/// @dev    NOT AN ACCOUNT. Anyone can call `run`, so anyone can make the account vouch. A real
///         account checks its own authorization (for example a post-quantum signature) first.
///         Use it only on throwaway test accounts.
contract VouchFixture {
    bytes32 internal constant VOUCH_PREFIX = keccak256("EIP-8151 vouch");
    address internal constant VOUCH_ADDRESS = address(0x12);

    uint8 public constant NONE = 0; // no vouch, control
    uint8 public constant TSTORE = 1; // TSTORE(slot, 1)
    uint8 public constant VOUCH = 2; // CALL 0x12
    uint8 public constant TSTORE_REVERTED = 3; // TSTORE in a sub-call that reverts
    uint8 public constant VOUCH_REVERTED = 4; // CALL 0x12 in a sub-call that reverts
    uint8 public constant TSTORE_STATIC = 5; // TSTORE inside a STATICCALL
    uint8 public constant VOUCH_STATIC = 6; // CALL 0x12 inside a STATICCALL
    uint8 public constant VOUCH_DELEGATECALL = 7; // DELEGATECALL 0x12
    uint8 public constant VOUCH_CALLCODE = 8; // CALLCODE 0x12
    uint8 public constant TSTORE_CLEARED = 9; // TSTORE(slot, 1), recover, TSTORE(slot, 0), recover
    uint8 public constant VOUCH_LOW_GAS = 10; // CALL 0x12 with 99 gas
    uint8 public constant TSTORE_OTHER_SIG = 11; // TSTORE for the same hash, s + 1
    uint8 public constant VOUCH_OTHER_SIG = 12; // CALL 0x12 for the same hash, s + 1
    uint8 public constant VOUCH_WARM = 13; // CALL 0x12 twice, the second call is the measured one

    struct Result {
        uint8 variant;
        bool vouchOk; // the vouch step did not fail (for sub-call variants: the sub-call succeeded)
        uint256 vouchGas; // gas spent by the vouch step itself
        uint256 len1; // returndatasize of the first ecRecover call
        bytes32 out1; // its output word
        uint256 gas1; // its gas (first access of the recovered account, cold unless warmed)
        uint256 len2; // the same for a second call in the same transaction
        bytes32 out2;
        uint256 gas2;
    }

    event Measured(Result r);

    error SelfOnly();
    error BadInput();
    error Rollback();

    /// @param variant one of the constants above
    /// @param recoverAt the ecRecover to ask: 0x01 on a chain that implements EIP-8151, or a model
    /// @param input hash || v || r || s, 128 bytes
    function run(uint8 variant, address recoverAt, bytes calldata input) external returns (Result memory r) {
        if (input.length != 128) revert BadInput();
        r.variant = variant;
        (r.vouchOk, r.vouchGas) = _vouch(variant, input);
        (r.len1, r.out1, r.gas1) = _recover(recoverAt, input);
        if (variant == TSTORE_CLEARED) _tstore(input, 0);
        (r.len2, r.out2, r.gas2) = _recover(recoverAt, input);
        emit Measured(r);
    }

    /// @notice A second caller in the same transaction: what does ecRecover return to it now?
    function recoverOnly(address recoverAt, bytes calldata input) external view returns (uint256 len, bytes32 out) {
        (len, out,) = _recover(recoverAt, input);
    }

    /// @notice Lets a model of ecRecover read this account's transient storage. The real
    ///         precompile reads it directly; no opcode gives one account another's.
    function tloadView(bytes32 slot) external view returns (bytes32 v) {
        assembly {
            v := tload(slot)
        }
    }

    // ---- sub-call entry points (the account calls itself)

    function subTstore(bytes calldata input, bool thenRevert) external {
        if (msg.sender != address(this)) revert SelfOnly();
        _tstore(input, 1);
        if (thenRevert) revert Rollback();
    }

    function subVouch(bytes calldata input, bool thenRevert) external {
        if (msg.sender != address(this)) revert SelfOnly();
        (bool ok,) = _callVouch(0, gasleft(), input);
        if (!ok) revert Rollback();
        if (thenRevert) revert Rollback();
    }

    // ---- internals

    function _vouch(uint8 variant, bytes calldata input) internal returns (bool ok, uint256 used) {
        if (variant == NONE) return (true, 0);
        if (variant == TSTORE || variant == TSTORE_CLEARED) return (true, _tstore(input, 1));
        if (variant == VOUCH) return _callVouch(0, gasleft(), input);
        if (variant == VOUCH_WARM) {
            _callVouch(0, gasleft(), input);
            return _callVouch(0, gasleft(), input);
        }
        if (variant == VOUCH_DELEGATECALL) return _callVouch(1, gasleft(), input);
        if (variant == VOUCH_CALLCODE) return _callVouch(2, gasleft(), input);
        if (variant == VOUCH_LOW_GAS) return _callVouch(0, 99, input);
        if (variant == TSTORE_OTHER_SIG || variant == VOUCH_OTHER_SIG) {
            bytes memory other = input;
            assembly {
                let p := add(other, 128) // the s word
                mstore(p, add(mload(p), 1))
            }
            if (variant == TSTORE_OTHER_SIG) return (true, this.tstoreMemory(other));
            return this.vouchMemory(other);
        }

        bytes memory data;
        bool isStatic;
        if (variant == TSTORE_REVERTED) data = abi.encodeCall(this.subTstore, (input, true));
        else if (variant == VOUCH_REVERTED) data = abi.encodeCall(this.subVouch, (input, true));
        else if (variant == TSTORE_STATIC) (data, isStatic) = (abi.encodeCall(this.subTstore, (input, false)), true);
        else if (variant == VOUCH_STATIC) (data, isStatic) = (abi.encodeCall(this.subVouch, (input, false)), true);
        else revert BadInput();

        uint256 g = gasleft();
        // A static sub-call that halts burns all the gas it was given, so cap it.
        if (isStatic) (ok,) = address(this).staticcall{gas: 50_000}(data);
        else (ok,) = address(this).call(data);
        used = g - gasleft();
    }

    /// @dev Same as _tstore / _callVouch for an input held in memory (the "other signature" variants).
    function tstoreMemory(bytes calldata input) external returns (uint256) {
        if (msg.sender != address(this)) revert SelfOnly();
        return _tstore(input, 1);
    }

    function vouchMemory(bytes calldata input) external returns (bool, uint256) {
        if (msg.sender != address(this)) revert SelfOnly();
        return _callVouch(0, gasleft(), input);
    }

    /// @dev Pre PR 12949: slot = keccak256(VOUCH_PREFIX || input), TSTORE(slot, value).
    ///      The measured span is the slot hash plus the TSTORE.
    function _tstore(bytes calldata input, uint256 value) internal returns (uint256 used) {
        bytes32 prefix = VOUCH_PREFIX;
        assembly {
            let p := mload(0x40)
            mstore(p, prefix)
            calldatacopy(add(p, 32), input.offset, 128)
            let g := gas()
            tstore(keccak256(p, 160), value)
            used := sub(g, gas())
        }
    }

    /// @dev PR 12949: CALL 0x12 with the 128 input bytes. kind 0 CALL, 1 DELEGATECALL, 2 CALLCODE.
    ///      The measured span is the call instruction with everything it charges.
    function _callVouch(uint256 kind, uint256 gasToSend, bytes calldata input)
        internal
        returns (bool ok, uint256 used)
    {
        address target = VOUCH_ADDRESS;
        assembly {
            let p := mload(0x40)
            calldatacopy(p, input.offset, 128)
            switch kind
            case 0 {
                let g := gas()
                ok := call(gasToSend, target, 0, p, 128, 0, 0)
                used := sub(g, gas())
            }
            case 1 {
                let g := gas()
                ok := delegatecall(gasToSend, target, p, 128, 0, 0)
                used := sub(g, gas())
            }
            default {
                let g := gas()
                ok := callcode(gasToSend, target, 0, p, 128, 0, 0)
                used := sub(g, gas())
            }
        }
    }

    function _recover(address recoverAt, bytes calldata input)
        internal
        view
        returns (uint256 len, bytes32 out, uint256 used)
    {
        assembly {
            let p := mload(0x40)
            calldatacopy(p, input.offset, 128)
            mstore(add(p, 128), 0)
            let g := gas()
            let ok := staticcall(gas(), recoverAt, p, 128, add(p, 128), 32)
            used := sub(g, gas())
            len := returndatasize()
            out := mload(add(p, 128))
            if iszero(ok) { len := not(0) } // a halt, reported as len = 2^256 - 1
        }
    }
}
