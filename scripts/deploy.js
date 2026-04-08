const hre = require("hardhat");

async function main() {
  const Factory = await hre.ethers.getContractFactory("Evidence");
  const contract = await Factory.deploy();
  await contract.deployed();

  console.log("Deployed at:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
