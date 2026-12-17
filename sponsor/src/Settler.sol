// SPDX-License-Identifier: MIT
pragma solidity 0.8.28;

interface IERC20Like {
    function transferFrom(address from, address to, uint256 value) external returns (bool);
}

/// @title Settler: the target of a post_op frame that pulls a sponsor's reimbursement
/// @notice In a sponsored first spend the account approves this contract for the reimbursement
///         in its user_op, and a post_op frame (DEFAULT mode, caller ENTRY_POINT) calls `settle`,
///         which pulls the approved amount to the sponsor.
/// @dev    Measurement fixture, NOT a paymaster design: anyone can call `settle` for any
///         approval given to this contract. Devnet only.
contract Settler {
    event Settled(address indexed token, address indexed from, address indexed to, uint256 amount);

    error PullFailed();

    function settle(address token, address from, address to, uint256 amount) external {
        if (!IERC20Like(token).transferFrom(from, to, amount)) revert PullFailed();
        emit Settled(token, from, to, amount);
    }
}
