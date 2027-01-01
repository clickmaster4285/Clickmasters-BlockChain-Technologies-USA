// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
contract Mock is ERC20 { constructor() ERC20("M","M") { _mint(msg.sender, 10_000_000e18); } }
contract FeeMock is ERC20 { constructor() ERC20("F","F") { _mint(msg.sender, 10_000_000e18); }
  function _update(address f, address t, uint256 v) internal override { if (f!=address(0) && t!=address(0)) { super._update(f, address(0xdead), v/100); super._update(f,t,v-v/100);} else super._update(f,t,v);} }
