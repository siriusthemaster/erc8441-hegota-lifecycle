// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

import {VouchFixture} from "../src/VouchFixture.sol";
import {
    EcRecover8151Model,
    VouchPrecompileModel,
    VOUCH_ADDRESS,
    RECOVER_TSTORE_RULE,
    RECOVER_VOUCH_RULE
} from "../src/Models.sol";

interface Vm {
    function addr(uint256 privateKey) external returns (address);
    function sign(uint256 privateKey, bytes32 digest) external returns (uint8 v, bytes32 r, bytes32 s);
    function etch(address target, bytes calldata code) external;
    function serializeUint(string calldata obj, string calldata key, uint256 value) external returns (string memory);
    function writeJson(string calldata json, string calldata path) external;
}

/// @notice A second contract that asks ecRecover after the account has vouched.
contract Stranger {
    function ask(address recoverAt, bytes calldata input) public view returns (bytes memory out) {
        (, out) = recoverAt.staticcall(input);
    }

    /// One call frame: ask, let the account vouch, ask again.
    function askVouchAsk(VouchFixture account, uint8 variant, address recoverAt, bytes calldata input)
        external
        returns (bytes memory before_, bytes memory after_)
    {
        before_ = ask(recoverAt, input);
        account.run(variant, recoverAt, input);
        after_ = ask(recoverAt, input);
    }
}

/// @notice Both vouch variants of EIP-8151 under one harness: the same account code
///         (VouchFixture), the same inputs, the same checks, run against a model of each rule.
///         Rule "TSTORE" is ethereum/EIPs 78597b80, rule "VOUCH" is PR 12949 at dbd6e37f.
contract VouchVsTstoreTest {
    Vm internal constant vm = Vm(address(uint160(uint256(keccak256("hevm cheat code")))));

    uint256 internal constant KEY = uint256(keccak256("c-015 rejected account")); // throwaway test key
    address internal account; // has code, so EIP-8151 rejects its signatures unless it vouches
    Stranger internal stranger;
    bytes internal vouchModelCode;

    event log_named_uint(string key, uint256 val);

    // expectation of one run
    uint8 internal constant EMPTY = 0; // ecRecover returned empty output
    uint8 internal constant ADDR = 1; // ecRecover returned the account's address

    function setUp() public {
        account = vm.addr(KEY);
        vm.etch(account, address(new VouchFixture()).code);
        bytes memory model = address(new EcRecover8151Model()).code;
        vm.etch(RECOVER_TSTORE_RULE, model);
        vm.etch(RECOVER_VOUCH_RULE, model);
        vouchModelCode = address(new VouchPrecompileModel()).code;
        stranger = new Stranger();
    }

    // ---- helpers

    function _input(bytes memory tag) internal returns (bytes memory) {
        bytes32 h = keccak256(tag);
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(KEY, h);
        return abi.encodePacked(h, uint256(v), r, s);
    }

    function _installVouchPrecompile() internal {
        vm.etch(VOUCH_ADDRESS, vouchModelCode);
    }

    function _run(address rule, uint8 variant) internal returns (VouchFixture.Result memory) {
        return VouchFixture(account).run(variant, rule, _input(abi.encodePacked(rule, variant)));
    }

    function _check(string memory what, VouchFixture.Result memory r, bool vouchOk, uint8 first, uint8 second)
        internal
        view
    {
        require(r.vouchOk == vouchOk, string.concat(what, ": vouch step outcome"));
        _checkOut(string.concat(what, ": first ecRecover"), r.len1, r.out1, first);
        _checkOut(string.concat(what, ": second ecRecover"), r.len2, r.out2, second);
    }

    function _checkOut(string memory what, uint256 len, bytes32 out, uint8 want) internal view {
        if (want == EMPTY) {
            require(len == 0, string.concat(what, " should be empty"));
        } else {
            require(
                len == 32 && out == bytes32(uint256(uint160(account))),
                string.concat(what, " should return the account")
            );
        }
    }

    /// @dev The matrix. `t` is what the TSTORE variants must do under this rule, `v` the VOUCH variants.
    function _matrix(address rule, bool tstoreRule) internal {
        VouchFixture f = VouchFixture(account);
        uint8 t = tstoreRule ? ADDR : EMPTY;
        uint8 v = tstoreRule ? EMPTY : ADDR;

        _check("NONE", _run(rule, f.NONE()), true, EMPTY, EMPTY);

        VouchFixture.Result memory r = _run(rule, f.TSTORE());
        _check("TSTORE", r, true, t, t);
        emit log_named_uint(tstoreRule ? "TSTORE rule, TSTORE vouch gas" : "VOUCH rule, TSTORE vouch gas", r.vouchGas);

        r = _run(rule, f.VOUCH());
        _check("VOUCH", r, true, v, v);
        emit log_named_uint(
            tstoreRule ? "TSTORE rule, CALL 0x12 gas, cold empty account" : "VOUCH rule, CALL 0x12 gas (model, cold)",
            r.vouchGas
        );

        r = _run(rule, f.VOUCH_WARM());
        _check("VOUCH_WARM", r, true, v, v);
        emit log_named_uint(
            tstoreRule ? "TSTORE rule, CALL 0x12 gas, warm empty account" : "VOUCH rule, CALL 0x12 gas (model, warm)",
            r.vouchGas
        );

        // a vouch made in a scope that reverts is gone, under both rules
        _check("TSTORE_REVERTED", _run(rule, f.TSTORE_REVERTED()), false, EMPTY, EMPTY);
        _check("VOUCH_REVERTED", _run(rule, f.VOUCH_REVERTED()), false, EMPTY, EMPTY);

        // static context: TSTORE halts under both rules. A call to 0x12 is harmless before
        // PR 12949 (empty account) and halts with it.
        _check("TSTORE_STATIC", _run(rule, f.TSTORE_STATIC()), false, EMPTY, EMPTY);
        _check("VOUCH_STATIC", _run(rule, f.VOUCH_STATIC()), tstoreRule, EMPTY, EMPTY);

        // DELEGATECALL and CALLCODE to 0x12 vouch for nothing
        _check("VOUCH_DELEGATECALL", _run(rule, f.VOUCH_DELEGATECALL()), true, EMPTY, EMPTY);
        _check("VOUCH_CALLCODE", _run(rule, f.VOUCH_CALLCODE()), true, EMPTY, EMPTY);

        // a TSTORE vouch can be withdrawn; there is no VOUCH counterpart
        _check("TSTORE_CLEARED", _run(rule, f.TSTORE_CLEARED()), true, t, EMPTY);

        // 99 gas is below VOUCH_GAS
        _check("VOUCH_LOW_GAS", _run(rule, f.VOUCH_LOW_GAS()), tstoreRule, EMPTY, EMPTY);

        // a vouch for another signature over the same hash does not count
        _check("TSTORE_OTHER_SIG", _run(rule, f.TSTORE_OTHER_SIG()), true, EMPTY, EMPTY);
        _check("VOUCH_OTHER_SIG", _run(rule, f.VOUCH_OTHER_SIG()), true, EMPTY, EMPTY);
    }

    // ---- tests

    /// Rule of 78597b80: 0x12 is an account without code, the vouch is a transient storage slot.
    function test_matrix_tstoreRule() public {
        _matrix(RECOVER_TSTORE_RULE, true);
    }

    /// Rule of PR 12949: the vouch is a call to the VOUCH precompile, transient storage is ignored.
    function test_matrix_vouchRule() public {
        _installVouchPrecompile();
        _matrix(RECOVER_VOUCH_RULE, false);
    }

    /// While a vouch is set, ecRecover returns the account to any caller, under both rules.
    function test_anyCallerSeesTheVouch_bothRules() public {
        _installVouchPrecompile();
        VouchFixture f = VouchFixture(account);
        bytes32 want = keccak256(abi.encode(account));
        (bytes memory before_, bytes memory after_) =
            stranger.askVouchAsk(f, f.TSTORE(), RECOVER_TSTORE_RULE, _input("stranger, TSTORE rule"));
        require(before_.length == 0 && keccak256(after_) == want, "TSTORE rule");
        (before_, after_) = stranger.askVouchAsk(f, f.VOUCH(), RECOVER_VOUCH_RULE, _input("stranger, VOUCH rule"));
        require(before_.length == 0 && keccak256(after_) == want, "VOUCH rule");
    }

    /// Under both rules a vouch is gone when the transaction ends. (foundry.toml sets
    /// isolate = true, so each top-level call below is a transaction of its own.)
    function test_vouchEndsWithTheTransaction_bothRules() public {
        _installVouchPrecompile();
        VouchFixture f = VouchFixture(account);
        bytes32 want = bytes32(uint256(uint160(account)));
        bytes memory a = _input("next tx, TSTORE rule");
        VouchFixture.Result memory r = f.run(f.TSTORE(), RECOVER_TSTORE_RULE, a);
        require(r.len1 == 32 && r.out1 == want, "TSTORE rule, same transaction");
        require(stranger.ask(RECOVER_TSTORE_RULE, a).length == 0, "TSTORE rule, next transaction");
        bytes memory b = _input("next tx, VOUCH rule");
        r = f.run(f.VOUCH(), RECOVER_VOUCH_RULE, b);
        require(r.len1 == 32 && r.out1 == want, "VOUCH rule, same transaction");
        require(stranger.ask(RECOVER_VOUCH_RULE, b).length == 0, "VOUCH rule, next transaction");
    }

    /// Only the account can vouch for itself: a vouch by another account that runs the same
    /// code, for the account's signature, changes nothing.
    function test_anotherAccountCannotVouch_bothRules() public {
        _installVouchPrecompile();
        address other = address(0xBEEF);
        vm.etch(other, account.code);
        VouchFixture o = VouchFixture(other);
        bytes memory a = _input("other, TSTORE rule");
        VouchFixture.Result memory r = o.run(o.TSTORE(), RECOVER_TSTORE_RULE, a);
        require(r.len1 == 0 && r.len2 == 0, "TSTORE rule");
        bytes memory b = _input("other, VOUCH rule");
        r = o.run(o.VOUCH(), RECOVER_VOUCH_RULE, b);
        require(r.len1 == 0 && r.len2 == 0, "VOUCH rule");
    }

    /// An account with no code, or with an EIP-7702 delegation, needs no vouch under either rule.
    function test_permittedClasses_needNoVouch() public {
        uint256 k = uint256(keccak256("c-015 plain account"));
        address plain = vm.addr(k);
        bytes32 h = keccak256("permitted");
        (uint8 v, bytes32 r, bytes32 s) = vm.sign(k, h);
        bytes memory input = abi.encodePacked(h, uint256(v), r, s);
        bytes32 want = keccak256(abi.encode(plain));
        require(keccak256(stranger.ask(RECOVER_TSTORE_RULE, input)) == want, "empty code, TSTORE rule");
        require(keccak256(stranger.ask(RECOVER_VOUCH_RULE, input)) == want, "empty code, VOUCH rule");
        vm.etch(plain, abi.encodePacked(hex"ef0100", address(stranger)));
        require(keccak256(stranger.ask(RECOVER_TSTORE_RULE, input)) == want, "0xef0100, TSTORE rule");
        require(keccak256(stranger.ask(RECOVER_VOUCH_RULE, input)) == want, "0xef0100, VOUCH rule");
        vm.etch(plain, hex"6000");
        require(stranger.ask(RECOVER_TSTORE_RULE, input).length == 0, "contract code, TSTORE rule");
        require(stranger.ask(RECOVER_VOUCH_RULE, input).length == 0, "contract code, VOUCH rule");
    }
}
