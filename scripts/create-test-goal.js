// Creates one test goal on the deployed vault and contributes toward it,
// so there's real data to show when demoing tomorrow.
// Usage: npx hardhat run scripts/create-test-goal.js --network coston2

import hre from "hardhat";

async function main() {
  const { ethers } = await hre.network.getOrCreate();
  const [deployer] = await ethers.getSigners();

  // Paste in the SchoolSaveVault address from the last deploy
  const vaultAddress = "0xd82378cD929036AfC32db97DFe86b9fCF2e46258";
  const vault = await ethers.getContractAt("SchoolSaveVault", vaultAddress);

  // One week from now, in seconds
  const deadline = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60;

  const tx = await vault.createGoal(
    deployer.address,
    ethers.parseEther("1000"), // target: 1000 FLR
    deadline,
    "Term 1 school fees"
  );
  await tx.wait();
  console.log("Goal created");

  // Contribute a bit so progress isn't sitting at zero
  const contributeTx = await vault.contribute(0, { value: ethers.parseEther("10") });
  await contributeTx.wait();
  console.log("Contributed 300 FLR toward goal 0");

  const progress = await vault.getProgress(0);
  console.log("Progress:", progress);

  const progressUsd = await vault.getProgressUsd.staticCall(0);
  console.log("Progress in USD cents:", progressUsd);
}

main().catch((err) => { console.error(err); process.exitCode = 1; });