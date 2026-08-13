// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ContractRegistry} from "@flarenetwork/flare-periphery-contracts/coston2/ContractRegistry.sol";
import {FtsoV2Interface} from "@flarenetwork/flare-periphery-contracts/coston2/FtsoV2Interface.sol";

// Small wrapper around Flare's price oracle so the rest of the app
// doesn't need to know how to talk to it directly.
contract FtsoPriceHelper {

    // Flare's own code for the FLR/USD price pair — this comes from their feed list.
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

    // Converts a wei amount of FLR into USD cents, e.g. for showing progress
    // in dollar terms on the dashboard.
    // Only handles feeds where decimals is positive, since that's what
    // FLR/USD actually returns (checked live on Coston2: decimals = 8).
    function flrWeiToUsdCents(uint256 flrWei) public returns (uint256 usdCents) {
        (uint256 value, int8 decimals, ) = getFlrUsdPrice();
        require(decimals >= 0, "unexpected negative decimals for this feed");

        usdCents = (flrWei * value) / (10 ** (16 + uint256(uint8(decimals))));
    }
}