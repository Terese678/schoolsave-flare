// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ContractRegistry} from "@flarenetwork/flare-periphery-contracts/coston2/ContractRegistry.sol";
import {FtsoV2Interface} from "@flarenetwork/flare-periphery-contracts/coston2/FtsoV2Interface.sol";

// Small wrapper around Flare's price oracle so the rest of the app
// doesn't need to know how to talk to it directly.
contract FtsoPriceHelper {

    // Flare's own code for the FLR/USD price pair — this comes from their feed list, not something we made up.
    bytes21 public constant FLR_USD_FEED_ID = 0x01464c522f55534400000000000000000000000000;

    function getFlrUsdPrice()
        public
        returns (
            uint256 value,      // the price itself
            int8 decimals,      // how many places to shift it to get the real number
            uint64 timestamp    // last time this price updated
        )
    {
        // Always ask the registry for the current oracle address, in case Flare ever moves it.
        FtsoV2Interface ftsoV2 = ContractRegistry.getFtsoV2();
        return ftsoV2.getFeedById(FLR_USD_FEED_ID);
    }
}