// Deploys SchoolSave's contracts to whichever network is passed via --network.
// Usage: npx hardhat run scripts/deploy.js --network botchainTestnet

import hre from "hardhat";

async function main() {
  const { ethers } = await hre.network.getOrCreate();

  // The wallet deploying the contract also becomes the fee collector for now,
  // since we don't have a separate treasury address set up yet.
  const [deployer] = await ethers.getSigners();

  // FtsoPriceHelper needs to exist first, since the vault takes its address in the constructor
  const FtsoPriceHelper = await ethers.getContractFactory("FtsoPriceHelper");
  const priceHelper = await FtsoPriceHelper.deploy();
  await priceHelper.waitForDeployment();
  console.log("FtsoPriceHelper deployed to:", await priceHelper.getAddress());

  const SchoolSaveVault = await ethers.getContractFactory("SchoolSaveVault");
  const vault = await SchoolSaveVault.deploy(deployer.address, await priceHelper.getAddress());
  await vault.waitForDeployment();

  console.log("SchoolSaveVault deployed to:", await vault.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});