const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying PixelCoin contract...");

  // Get the contract factory
  const PixelCoin = await hre.ethers.getContractFactory("PixelCoin");
  
  // Deploy the contract
  const pixelCoin = await PixelCoin.deploy();
  
  // Wait for deployment (ethers v6)
  await pixelCoin.waitForDeployment();

  const contractAddress = await pixelCoin.getAddress();

  console.log("✅ PixelCoin deployed to:", contractAddress);
  console.log("📊 Initial supply: 1,000,000 PXC");
  console.log("🎮 Mint amount per action: 10 PXC");
  console.log("⏱️ Cooldown: 1 second");
  
  // Save deployment info
  const deploymentInfo = {
    contractAddress,
    network: hre.network.name,
    deployer: await pixelCoin.runner.getAddress(),
    deploymentTime: new Date().toISOString()
  };
  
  console.log("\n📋 Deployment Info:");
  console.log(JSON.stringify(deploymentInfo, null, 2));
  
  // Save to file
  const fs = require('fs');
  fs.writeFileSync(
    'deployment.json', 
    JSON.stringify(deploymentInfo, null, 2)
  );
  
  console.log("\n💾 Deployment info saved to deployment.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  }); 