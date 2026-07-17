const { ethers, artifacts } = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  const Factory = await ethers.getContractFactory("TodoList");
  const todoList = await Factory.deploy();
  await todoList.waitForDeployment();

  const address = await todoList.getAddress();
  console.log("TodoList deployed to:", address);

  const webDir = path.join(__dirname, "../../web/src/contracts");
  fs.mkdirSync(webDir, { recursive: true });

  const artifact = await artifacts.readArtifact("TodoList");
  const network = await ethers.provider.getNetwork();
  const deployment = {
    address,
    abi: artifact.abi,
    network: network.name,
    chainId: Number(network.chainId),
    deployedAt: new Date().toISOString(),
  };

  fs.writeFileSync(
    path.join(webDir, "TodoList.json"),
    JSON.stringify(deployment, null, 2)
  );
  console.log("Deployment info written to web/src/contracts/TodoList.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
