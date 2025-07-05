// Глобальні змінні
let currentUser = null;
let connectedWallets = {
  metamask: null,
  walletconnect: null,
  trust: null
};

// Додавання вибраної мережі у MetaMask
const NETWORKS = {
  hardhat: {
    chainId: '0x7A69',
    chainName: 'Hardhat Localhost',
    rpcUrls: ['http://127.0.0.1:8545'],
    nativeCurrency: { name: 'Ethereum', symbol: 'ETH', decimals: 18 }
  },
  sepolia: {
    chainId: '0xaa36a7',
    chainName: 'Sepolia Testnet',
    rpcUrls: ['https://rpc.sepolia.org'],
    nativeCurrency: { name: 'Ethereum', symbol: 'ETH', decimals: 18 },
    blockExplorerUrls: ['https://sepolia.etherscan.io']
  },
  goerli: {
    chainId: '0x5',
    chainName: 'Goerli Testnet',
    rpcUrls: ['https://rpc.ankr.com/eth_goerli'],
    nativeCurrency: { name: 'Ethereum', symbol: 'ETH', decimals: 18 },
    blockExplorerUrls: ['https://goerli.etherscan.io']
  },
  polygon: {
    chainId: '0x89',
    chainName: 'Polygon Mainnet',
    rpcUrls: ['https://polygon-rpc.com'],
    nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 },
    blockExplorerUrls: ['https://polygonscan.com']
  },
  bsc: {
    chainId: '0x38',
    chainName: 'BSC Mainnet',
    rpcUrls: ['https://bsc-dataseed.binance.org/'],
    nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 },
    blockExplorerUrls: ['https://bscscan.com']
  }
};

// Ініціалізація при завантаженні сторінки
document.addEventListener('DOMContentLoaded', () => {
  loadUserData();
  updateStats();
  updatePxcBalance();
});

// Завантаження даних користувача
function loadUserData() {
  // Отримуємо дані з localStorage або з сервера
  const userData = localStorage.getItem('userData');
  if (userData) {
    currentUser = JSON.parse(userData);
    displayUserInfo();
  } else {
    // Якщо немає даних, перенаправляємо на логін
    window.location.href = '/';
  }
}

// Відображення інформації про користувача
function displayUserInfo() {
  if (!currentUser) return;
  
  document.getElementById('userEmail').textContent = currentUser.email;
  document.getElementById('userId').textContent = currentUser.id;
  document.getElementById('joinDate').textContent = formatDate(currentUser.createdAt);
  
  // Створюємо ініціали з email
  const initials = currentUser.email.split('@')[0].substring(0, 2).toUpperCase();
  document.getElementById('userInitials').textContent = initials;
}

// Підключення MetaMask
async function connectMetaMask() {
  try {
    if (typeof window.ethereum !== 'undefined') {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      const account = accounts[0];
      
      if (account) {
        connectedWallets.metamask = account;
        updateWalletDisplay('metamask', account);
        updateStats();
        showNotification('MetaMask підключено успішно!', 'success');
      }
    } else {
      showNotification('MetaMask не знайдено! Встановіть розширення.', 'error');
    }
  } catch (error) {
    console.error('MetaMask connection error:', error);
    showNotification('Помилка підключення MetaMask', 'error');
  }
}

// Підключення WalletConnect (симуляція)
function connectWalletConnect() {
  // Симулюємо підключення
  const mockAddress = '0x' + Math.random().toString(16).substr(2, 40);
  connectedWallets.walletconnect = mockAddress;
  updateWalletDisplay('walletconnect', mockAddress);
  updateStats();
  showNotification('WalletConnect підключено успішно!', 'success');
}

// Підключення Trust Wallet (симуляція)
function connectTrustWallet() {
  // Симулюємо підключення
  const mockAddress = '0x' + Math.random().toString(16).substr(2, 40);
  connectedWallets.trust = mockAddress;
  updateWalletDisplay('trust', mockAddress);
  updateStats();
  showNotification('Trust Wallet підключено успішно!', 'success');
}

// Оновлення відображення гаманця
function updateWalletDisplay(walletType, address) {
  const addressElement = document.getElementById(`${walletType}-address`);
  const buttonElement = document.getElementById(`${walletType}-btn`);
  
  if (address) {
    addressElement.textContent = `${address.substring(0, 6)}...${address.substring(38)}`;
    buttonElement.textContent = 'Відключити';
    buttonElement.classList.add('connected');
  } else {
    addressElement.textContent = 'Не підключено';
    buttonElement.textContent = 'Підключити';
    buttonElement.classList.remove('connected');
  }
}

// Оновлення статистики
function updateStats() {
  const connectedCount = Object.values(connectedWallets).filter(wallet => wallet !== null).length;
  document.getElementById('totalWallets').textContent = connectedCount;
  
  // Симулюємо баланс
  const totalBalance = connectedCount * Math.random() * 10;
  document.getElementById('totalBalance').textContent = totalBalance.toFixed(4);
  
  document.getElementById('lastActivity').textContent = new Date().toLocaleTimeString();
}

// Оновлення гаманців
function refreshWallets() {
  showNotification('Оновлення гаманців...', 'info');
  setTimeout(() => {
    updateStats();
    showNotification('Гаманці оновлено!', 'success');
  }, 1000);
}

// Експорт даних
function exportData() {
  const data = {
    user: currentUser,
    wallets: connectedWallets,
    exportDate: new Date().toISOString()
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pixel-start-data-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  
  showNotification('Дані експортовано!', 'success');
}

// Відключення всіх гаманців
function disconnectAll() {
  if (confirm('Ви впевнені, що хочете відключити всі гаманці?')) {
    connectedWallets = {
      metamask: null,
      walletconnect: null,
      trust: null
    };
    
    // Оновлюємо відображення
    updateWalletDisplay('metamask', null);
    updateWalletDisplay('walletconnect', null);
    updateWalletDisplay('trust', null);
    updateStats();
    
    showNotification('Всі гаманці відключено!', 'success');
  }
}

// Запуск гри
function startGame() {
  window.location.href = '/game';
}

// Вихід з профілю
function logout() {
  if (confirm('Ви впевнені, що хочете вийти?')) {
    localStorage.removeItem('userData');
    window.location.href = '/';
  }
}

// Показ повідомлень
function showNotification(message, type = 'info') {
  // Створюємо елемент повідомлення
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 8px;
    border: 2px solid #323232;
    box-shadow: 4px 4px #323232;
    background: ${type === 'success' ? '#2ed573' : type === 'error' ? '#ff4757' : '#667eea'};
    color: white;
    font-weight: 600;
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Видаляємо через 3 секунди
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Форматування дати
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('uk-UA');
}

// Додаємо CSS анімації
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Додати мережу Hardhat у MetaMask
async function addHardhatNetwork() {
  if (window.ethereum) {
    try {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [{
          chainId: '0x7A69', // 31337 у hex
          chainName: 'Hardhat Localhost',
          rpcUrls: ['http://127.0.0.1:8545'],
          nativeCurrency: {
            name: 'Ethereum',
            symbol: 'ETH',
            decimals: 18
          }
        }]
      });
      showNotification('Мережу Hardhat додано!', 'success');
    } catch (err) {
      showNotification('Не вдалося додати мережу: ' + err.message, 'error');
    }
  } else {
    showNotification('MetaMask не знайдено!', 'error');
  }
}

// Додавання вибраної мережі у MetaMask
async function addSelectedNetwork() {
  const select = document.getElementById('networkSelect');
  const key = select.value;
  const params = NETWORKS[key];
  if (!params) return showNotification('Мережа не знайдена', 'error');

  // Для Hardhat - попередження про HTTP
  if (key === 'hardhat' && !params.rpcUrls[0].startsWith('https://')) {
    showNotification('MetaMask не дозволяє додавати HTTP мережі через скрипт. Додайте вручну!', 'error');
    return;
  }

  if (window.ethereum) {
    try {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [params]
      });
      showNotification('Мережу додано!', 'success');
    } catch (err) {
      showNotification('Не вдалося додати мережу: ' + err.message, 'error');
    }
  } else {
    showNotification('MetaMask не знайдено!', 'error');
  }
}

// Імпорт токена PixelCoin у MetaMask
async function importPixelCoin() {
  if (!window.ethereum) {
    showNotification('MetaMask не знайдено!', 'error');
    return;
  }

  try {
    await window.ethereum.request({
      method: 'wallet_watchAsset',
      params: {
        type: 'ERC20',
        options: {
          address: '0x5FbDB2315678afecb367f032d93F642f64180aa3',
          symbol: 'PXC',
          decimals: 18,
          image: 'https://via.placeholder.com/32/667eea/ffffff?text=PXC'
        }
      }
    });
    showNotification('Токен PixelCoin додано у MetaMask!', 'success');
  } catch (error) {
    console.error('Помилка додавання токена:', error);
    if (error.code === 4001) {
      showNotification('Додавання токена скасовано користувачем', 'error');
    } else {
      showNotification('Помилка додавання токена: ' + error.message, 'error');
    }
  }
}

// --- Спалити токени PixelCoin ---
async function burnTokens() {
  const amountInput = document.getElementById('burnAmount');
  const amount = Number(amountInput.value);
  if (!window.ethereum) return showNotification('MetaMask не знайдено!', 'error');
  if (!amount || amount <= 0) return showNotification('Введіть коректну кількість!', 'error');

  // Вкажіть актуальну адресу контракту!
  const CONTRACT_ADDRESS = '0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9';
  const ABI = [
    'function balanceOf(address) view returns (uint256)',
    'function burn(uint256)'
  ];
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    const address = await signer.getAddress();
    const balance = await contract.balanceOf(address);
    if (amount > Number(balance)) return showNotification('Недостатньо токенів!', 'error');
    const tx = await contract.burn(amount);
    await tx.wait();
    showNotification('Токени успішно спалено!', 'success');
    amountInput.value = '';
    await updatePxcBalance();
  } catch (e) {
    showNotification('Помилка спалювання: ' + (e?.message || e), 'error');
  }
}

// --- Оновлення балансу PXC у профілі ---
async function updatePxcBalance() {
  if (!window.ethereum) return;
  // Вкажіть актуальну адресу контракту!
  const CONTRACT_ADDRESS = '0x8A791620dd6260079BF849Dc5567aDC3F2FdC318';
  const ABI = [
    'function balanceOf(address) view returns (uint256)',
    'function decimals() view returns (uint8)'
  ];
  try {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);
    const address = await signer.getAddress();
    const balance = await contract.balanceOf(address);
    const decimals = await contract.decimals();
    const displayBalance = Number(balance) / 10 ** Number(decimals);
    const el = document.getElementById('pxc-balance');
    if (el) el.textContent = displayBalance.toLocaleString(undefined, {maximumFractionDigits: 6});
  } catch (e) {
    // Можна показати 0 або повідомлення про помилку
  }
} 