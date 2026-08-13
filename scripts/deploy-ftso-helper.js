// Quick script to deploy FtsoPriceHelper and immediately check that the
// live feed actually works before I wire it into the real vault.
// Run with: npx hardhat run scripts/deploy-ftso-helper.js --network coston2

import hre from "hardhat";

async function main() {
  const { ethers } = await hre.network.getOrCreate();

  const Helper = await ethers.getContractFactory("FtsoPriceHelper");
  const helper = await Helper.deploy();
  await helper.waitForDeployment();
  console.log("Deployed to:", await helper.getAddress());

  // Checking the feed works right after deploy, before I build anything on top of it
  const [value, decimals, timestamp] = await helper.getFlrUsdPrice.staticCall();
  console.log(value.toString(), decimals, timestamp.toString());

  // Sanity check on the conversion math 1 FLR should come out to roughly
  // half a cent, matching what the raw feed value implies
  const usdCents = await helper.flrWeiToUsdCents.staticCall(ethers.parseEther("1000"));
  console.log("1000 FLR in USD cents:", usdCents.toString());
}

main().catch((err) => { console.error(err); process.exitCode = 1; });