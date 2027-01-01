// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable2Step, Ownable} from "@openzeppelin/contracts/access/Ownable2Step.sol";

/// Illustrative only. Compiles, but has not been audited. One grant per beneficiary.
contract VestingSketch is Ownable2Step {
    using SafeERC20 for IERC20;

    struct Grant {
        uint128 total; // tokens actually received for this grant
        uint128 released; // tokens already paid out
        uint64 start;
        uint64 cliff; // seconds after start
        uint64 duration; // seconds after start
        uint64 revokedAt; // 0 while the grant is live
    }

    IERC20 public immutable token;
    uint256 public totalOwed; // sum of (total - released) over all grants
    mapping(address => Grant) public grants;

    constructor(IERC20 token_, address admin) Ownable(admin) {
        token = token_;
    }

    function createGrant(address to, uint128 amount, uint64 start, uint64 cliff, uint64 duration)
        external
        onlyOwner
    {
        require(to != address(0) && amount > 0, "bad input");
        require(duration > 0 && cliff <= duration, "bad schedule");
        require(grants[to].total == 0, "grant exists");

        // Record what arrived, not what was asked for (fee-on-transfer tokens).
        uint256 before = token.balanceOf(address(this));
        token.safeTransferFrom(msg.sender, address(this), amount);
        uint256 received = token.balanceOf(address(this)) - before;
        require(received == amount, "unsupported token");

        grants[to] = Grant(amount, 0, start, cliff, duration, 0);
        totalOwed += amount;
    }

    function vested(address who, uint256 time) public view returns (uint256) {
        Grant memory g = grants[who];
        if (g.revokedAt != 0) return g.total; // after a revoke, total is the vested part
        if (time < uint256(g.start) + g.cliff) return 0;
        if (time >= uint256(g.start) + g.duration) return g.total;
        return (uint256(g.total) * (time - g.start)) / g.duration; // multiply first
    }

    function release() external {
        Grant storage g = grants[msg.sender];
        uint256 amount = vested(msg.sender, block.timestamp) - g.released;
        require(amount > 0, "nothing due");
        g.released += uint128(amount); // state first
        totalOwed -= amount;
        token.safeTransfer(msg.sender, amount); // transfer last
    }

    /// Stops future vesting. Vested tokens stay claimable by the beneficiary.
    function revoke(address who) external onlyOwner {
        Grant storage g = grants[who];
        require(g.total > 0 && g.revokedAt == 0, "not live");
        uint256 keep = vested(who, block.timestamp);
        uint256 refund = g.total - keep;
        g.revokedAt = uint64(block.timestamp);
        g.total = uint128(keep);
        totalOwed -= refund;
        token.safeTransfer(owner(), refund);
    }

    /// Only tokens above what grants are owed can be swept.
    function sweepExcess() external onlyOwner {
        token.safeTransfer(owner(), token.balanceOf(address(this)) - totalOwed);
    }
}
