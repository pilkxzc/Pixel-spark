const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting Pixel Start Project...\n');

// Конфігурація
const config = {
  hardhatPort: 8545,
  serverPort: 3001,
  contractAddress: null
};

// Функція для запуску процесу
function runProcess(command, args, name, options = {}) {
  console.log(`📦 Starting ${name}...`);
  
  const process = spawn(command, args, {
    stdio: 'pipe',
    shell: true,
    ...options
  });

  process.stdout.on('data', (data) => {
    console.log(`[${name}] ${data.toString().trim()}`);
  });

  process.stderr.on('data', (data) => {
    console.log(`[${name}] ERROR: ${data.toString().trim()}`);
  });

  process.on('close', (code) => {
    console.log(`[${name}] Process exited with code ${code}`);
  });

  return process;
}

// Функція для очікування
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Функція для перевірки чи працює Hardhat node
async function waitForHardhatNode() {
  console.log('⏳ Waiting for Hardhat node to start...');
  
  for (let i = 0; i < 30; i++) {
    try {
      const response = await fetch(`http://127.0.0.1:${config.hardhatPort}`);
      if (response.ok) {
        console.log('✅ Hardhat node is ready!');
        return true;
      }
    } catch (error) {
      // Ігноруємо помилки під час очікування
    }
    await wait(1000);
  }
  
  console.log('❌ Hardhat node failed to start');
  return false;
}

// Функція для деплою контракту
async function deployContract() {
  console.log('📄 Deploying PixelCoin contract...');
  
  return new Promise((resolve, reject) => {
    const deployProcess = spawn('npx', ['hardhat', 'run', 'scripts/deploy.js', '--network', 'localhost'], {
      stdio: 'pipe',
      shell: true
    });

    let output = '';
    
    deployProcess.stdout.on('data', (data) => {
      const text = data.toString();
      output += text;
      console.log(`[DEPLOY] ${text.trim()}`);
    });

    deployProcess.stderr.on('data', (data) => {
      console.log(`[DEPLOY] ERROR: ${data.toString().trim()}`);
    });

    deployProcess.on('close', (code) => {
      if (code === 0) {
        // Шукаємо адресу контракту в виводі
        const match = output.match(/PixelCoin deployed to: (0x[a-fA-F0-9]{40})/);
        if (match) {
          config.contractAddress = match[1];
          console.log(`✅ Contract deployed at: ${config.contractAddress}`);
          resolve(config.contractAddress);
        } else {
          reject(new Error('Could not find contract address in output'));
        }
      } else {
        reject(new Error(`Deploy failed with code ${code}`));
      }
    });
  });
}

// Функція для оновлення адреси контракту у фронтенді
function updateContractAddress(address) {
  console.log('🔧 Updating contract address in frontend...');
  
  // Оновлюємо game.js
  const gameJsPath = path.join(__dirname, 'client', 'game.js');
  if (fs.existsSync(gameJsPath)) {
    let gameJs = fs.readFileSync(gameJsPath, 'utf8');
    
    // Додаємо константу з адресою контракту
    if (!gameJs.includes('CONTRACT_ADDRESS')) {
      const contractConfig = `
// Contract configuration
const CONTRACT_ADDRESS = "${address}";
const CONTRACT_ABI = []; // TODO: Add ABI here

`;
      gameJs = contractConfig + gameJs;
      fs.writeFileSync(gameJsPath, gameJs);
      console.log('✅ Updated game.js with contract address');
    }
  }
  
  // Створюємо конфігураційний файл
  const configData = {
    contractAddress: address,
    network: 'localhost',
    rpcUrl: `http://127.0.0.1:${config.hardhatPort}`,
    chainId: 31337,
    updatedAt: new Date().toISOString()
  };
  
  fs.writeFileSync('config.json', JSON.stringify(configData, null, 2));
  console.log('✅ Created config.json');
}

// Головна функція
async function main() {
  try {
    // 1. Запускаємо Hardhat node
    const hardhatProcess = runProcess('npx', ['hardhat', 'node'], 'Hardhat Node');
    
    // 2. Чекаємо поки Hardhat node запуститься
    const hardhatReady = await waitForHardhatNode();
    if (!hardhatReady) {
      console.log('❌ Failed to start Hardhat node');
      process.exit(1);
    }
    
    // 3. Деплоїмо контракт
    const contractAddress = await deployContract();
    
    // 4. Оновлюємо фронтенд
    updateContractAddress(contractAddress);
    
    // 5. Запускаємо сервер
    console.log('🌐 Starting Express server...');
    const serverProcess = runProcess('node', ['server/index.js'], 'Express Server');
    
    // 6. Показуємо інформацію
    console.log('\n🎉 Pixel Start Project is running!');
    console.log('📊 Hardhat Node: http://127.0.0.1:8545');
    console.log('🌐 Web Server: http://localhost:3001');
    console.log('🎮 Game: http://localhost:3001/game');
    console.log('📄 Contract: ' + contractAddress);
    console.log('\n💡 To stop all processes, press Ctrl+C');
    
    // Обробка завершення
    process.on('SIGINT', () => {
      console.log('\n🛑 Shutting down...');
      hardhatProcess.kill();
      serverProcess.kill();
      process.exit(0);
    });
    
  } catch (error) {
    console.error('❌ Error starting project:', error.message);
    process.exit(1);
  }
}

// Запускаємо головну функцію
main(); 