// Contract configuration
const CONTRACT_ADDRESS = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";
const CONTRACT_ABI = [
  {"inputs":[],"stateMutability":"nonpayable","type":"constructor"},
  {"inputs":[{"internalType":"address","name":"spender","type":"address"},{"internalType":"uint256","name":"allowance","type":"uint256"},{"internalType":"uint256","name":"needed","type":"uint256"}],"name":"ERC20InsufficientAllowance","type":"error"},
  {"inputs":[{"internalType":"address","name":"sender","type":"address"},{"internalType":"uint256","name":"balance","type":"uint256"},{"internalType":"uint256","name":"needed","type":"uint256"}],"name":"ERC20InsufficientBalance","type":"error"},
  {"inputs":[{"internalType":"address","name":"approver","type":"address"}],"name":"ERC20InvalidApprover","type":"error"},
  {"inputs":[{"internalType":"address","name":"receiver","type":"address"}],"name":"ERC20InvalidReceiver","type":"error"},
  {"inputs":[{"internalType":"address","name":"sender","type":"address"}],"name":"ERC20InvalidSender","type":"error"},
  {"inputs":[{"internalType":"address","name":"spender","type":"address"}],"name":"ERC20InvalidSpender","type":"error"},
  {"inputs":[{"internalType":"address","name":"owner","type":"address"}],"name":"OwnableInvalidOwner","type":"error"},
  {"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"OwnableUnauthorizedAccount","type":"error"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"owner","type":"address"},{"indexed":true,"internalType":"address","name":"spender","type":"address"},{"indexed":false,"internalType":"uint256","name":"value","type":"uint256"}],"name":"Approval","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint256","name":"newCooldown","type":"uint256"}],"name":"CooldownUpdated","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"previousOwner","type":"address"},{"indexed":true,"internalType":"address","name":"newOwner","type":"address"}],"name":"OwnershipTransferred","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"to","type":"address"},{"indexed":false,"internalType":"uint256","name":"amount","type":"uint256"}],"name":"TokensMinted","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"from","type":"address"},{"indexed":true,"internalType":"address","name":"to","type":"address"},{"indexed":false,"internalType":"uint256","name":"value","type":"uint256"}],"name":"Transfer","type":"event"},
  {"inputs":[],"name":"INITIAL_SUPPLY","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"MINT_AMOUNT","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"owner","type":"address"},{"internalType":"address","name":"spender","type":"address"}],"name":"allowance","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"spender","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"approve","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"balanceOf","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"user","type":"address"}],"name":"canMint","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"decimals","outputs":[{"internalType":"uint8","name":"","type":"uint8"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"user","type":"address"}],"name":"getLastMintTime","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"user","type":"address"}],"name":"getTimeUntilMint","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"","type":"address"}],"name":"lastMintTime","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"amount","type":"uint256"}],"name":"mint","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[],"name":"mintCooldown","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"to","type":"address"}],"name":"mintForGame","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[],"name":"name","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"owner","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"renounceOwnership","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"newCooldown","type":"uint256"}],"name":"setMintCooldown","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[],"name":"symbol","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"totalSupply","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"transfer","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"address","name":"from","type":"address"},{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"transferFrom","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"address","name":"newOwner","type":"address"}],"name":"transferOwnership","outputs":[],"stateMutability":"nonpayable","type":"function"}
];

// --- Допоміжна функція для отримання email користувача з localStorage ---
function getCurrentUserEmail() {
  try {
    const userData = localStorage.getItem('userData');
    if (!userData) return null;
    const user = JSON.parse(userData);
    return user.email || null;
  } catch {
    return null;
  }
}

// Pixel Clicker Game Logic
class PixelClickerGame {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.contract = null;
    this.userAddress = null;
    
    // Game state
    this.gameData = {
      totalClicks: 0,
      tokensEarned: 0,
      clickRate: 0,
      lastClickTime: 0,
      autoClickerLevel: 0,
      clickMultiplierLevel: 0,
      cooldownReducerLevel: 0
    };
    
    // Upgrade costs
    this.upgradeCosts = {
      autoClicker: 100,
      clickMultiplier: 200,
      cooldownReducer: 150
    };
    
    // Load game data from localStorage
    this.loadGameData();
    
    // Initialize game
    this.init();
  }
  
  async init() {
    this.setupEventListeners();
    this.updateUI();
    this.startAutoClicker();
    this.updateCooldownInfo();
    // --- Синхронізація прогресу з сервером ---
    await this.syncProgressFromServer();
    // Try to connect wallet
    await this.connectWallet();
  }
  
  setupEventListeners() {
    // Pixel button click
    const pixelButton = document.getElementById('pixelButton');
    pixelButton.addEventListener('click', () => this.handleClick());
    
    // Auto-clicker interval
    setInterval(() => this.updateCooldownInfo(), 1000);
    setInterval(() => this.updateClickRate(), 60000); // Update click rate every minute
  }
  
  async connectWallet(forceRequest = false) {
    try {
      if (typeof window.ethereum !== 'undefined') {
        this.provider = new ethers.BrowserProvider(window.ethereum);
        const network = await this.provider.getNetwork();
        if (Number(network.chainId) !== 31337) {
          this.showNotification('Будь ласка, підключіть мережу Hardhat Localhost (Chain ID 31337)', 'error');
          return;
        }
        let accounts;
        if (forceRequest) {
          accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        } else {
          accounts = await this.provider.send("eth_requestAccounts", []);
        }
        this.userAddress = accounts[0];
        this.signer = await this.provider.getSigner();
        this.contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, this.signer);
        this.updateWalletStatus(true);
        this.showNotification('Гаманець підключено!', 'success');
        await this.loadTokenBalance();
        this.loadLeaderboard();
      } else {
        this.updateWalletStatus(false);
        this.showNotification('MetaMask не знайдено!', 'error');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      this.updateWalletStatus(false);
      this.showNotification('Помилка підключення гаманця', 'error');
    }
  }
  
  updateWalletStatus(connected) {
    const walletStatus = document.getElementById('walletStatus');
    const statusIcon = walletStatus.querySelector('.status-icon');
    const statusText = walletStatus.querySelector('span:last-child');
    
    if (connected) {
      statusIcon.textContent = '🟢';
      statusText.textContent = 'Підключено';
      walletStatus.style.background = 'rgba(46, 213, 115, 0.2)';
    } else {
      statusIcon.textContent = '🔴';
      statusText.textContent = 'Не підключено';
      walletStatus.style.background = 'rgba(255, 255, 255, 0.2)';
    }
  }
  
  async handleClick() {
    if (!this.userAddress) {
      this.showNotification('Спочатку підключіть гаманець!', 'error');
      return;
    }
    
    // Check cooldown
    const timeUntilMint = await this.getTimeUntilMint();
    if (timeUntilMint > 0) {
      this.showNotification(`Зачекайте ${Math.ceil(timeUntilMint / 1000)} секунд!`, 'error');
      return;
    }
    
    try {
      // Add click effect
      const pixelButton = document.getElementById('pixelButton');
      pixelButton.classList.add('clicked');
      setTimeout(() => pixelButton.classList.remove('clicked'), 300);
      
      // Update game stats
      this.gameData.totalClicks++;
      this.gameData.lastClickTime = Date.now();
      
      // Calculate tokens to earn (with multiplier)
      const baseTokens = 10;
      const multiplier = 1 + (this.gameData.clickMultiplierLevel * 0.5);
      const tokensToEarn = Math.floor(baseTokens * multiplier);
      
      // Mint tokens on blockchain
      await this.mintTokens(tokensToEarn);
      
      // Update UI
      this.updateUI();
      this.saveGameData();
      
      this.showNotification(`+${tokensToEarn} PXC!`, 'success');
      
    } catch (error) {
      console.error('Error handling click:', error);
      this.showNotification('Помилка заробітку токенів', 'error');
    }
  }
  
  async mintTokens(amount) {
    // For now, we'll simulate minting
    // In production, this would call the smart contract
    this.gameData.tokensEarned += amount;
    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Update token balance
    await this.loadTokenBalance();
    // --- Зберігаємо прогрес на сервері ---
    await this.syncProgressToServer();
  }
  
  async getTimeUntilMint() {
    // Simulate checking contract for cooldown
    const cooldownTime = 1000; // 1 second base cooldown
    const reducedCooldown = cooldownTime * (1 - this.gameData.cooldownReducerLevel * 0.1);
    const timeSinceLastClick = Date.now() - this.gameData.lastClickTime;
    
    return Math.max(0, reducedCooldown - timeSinceLastClick);
  }
  
  async loadTokenBalance() {
    if (!this.userAddress || !this.contract) return;
    try {
      // --- Отримуємо баланс напряму з контракту ---
      const balance = await this.contract.balanceOf(this.userAddress);
      const balanceNum = Number(balance);
      document.getElementById('tokenBalance').textContent = balanceNum.toLocaleString();
      this.gameData.tokensEarned = balanceNum;
    } catch (error) {
      console.error('Error loading token balance:', error);
    }
  }
  
  buyUpgrade(upgradeType) {
    const cost = this.upgradeCosts[upgradeType];
    if (this.gameData.tokensEarned < cost) {
      this.showNotification('Недостатньо токенів!', 'error');
      return;
    }
    // Apply upgrade
    switch (upgradeType) {
      case 'autoClicker':
        this.gameData.autoClickerLevel++;
        this.upgradeCosts.autoClicker = Math.floor(this.upgradeCosts.autoClicker * 1.5);
        break;
      case 'clickMultiplier':
        this.gameData.clickMultiplierLevel++;
        this.upgradeCosts.clickMultiplier = Math.floor(this.upgradeCosts.clickMultiplier * 1.5);
        break;
      case 'cooldownReducer':
        this.gameData.cooldownReducerLevel++;
        this.upgradeCosts.cooldownReducer = Math.floor(this.upgradeCosts.cooldownReducer * 1.5);
        break;
    }
    // Deduct tokens
    this.gameData.tokensEarned -= cost;
    // Update UI
    this.updateUI();
    this.saveGameData();
    this.loadTokenBalance();
    // --- Зберігаємо прогрес на сервері ---
    this.syncProgressToServer();
    this.showNotification(`Покращення куплено: ${upgradeType}!`, 'success');
  }
  
  startAutoClicker() {
    setInterval(() => {
      if (this.gameData.autoClickerLevel > 0 && this.userAddress) {
        this.handleClick();
      }
    }, 5000); // Auto-click every 5 seconds
  }
  
  updateCooldownInfo() {
    const cooldownInfo = document.getElementById('cooldownInfo');
    const pixelButton = document.getElementById('pixelButton');
    
    this.getTimeUntilMint().then(timeUntilMint => {
      if (timeUntilMint > 0) {
        const seconds = Math.ceil(timeUntilMint / 1000);
        cooldownInfo.textContent = `Зачекайте ${seconds}с`;
        pixelButton.style.opacity = '0.5';
        pixelButton.style.cursor = 'not-allowed';
      } else {
        cooldownInfo.textContent = 'Готово до кліку';
        pixelButton.style.opacity = '1';
        pixelButton.style.cursor = 'pointer';
      }
    });
  }
  
  updateClickRate() {
    // Calculate clicks per minute based on recent activity
    const oneMinuteAgo = Date.now() - 60000;
    const recentClicks = this.gameData.totalClicks; // Simplified calculation
    
    this.gameData.clickRate = recentClicks;
    this.updateUI();
  }
  
  updateUI() {
    // Update stats
    document.getElementById('totalClicks').textContent = this.gameData.totalClicks.toLocaleString();
    document.getElementById('tokensEarned').textContent = this.gameData.tokensEarned.toLocaleString();
    document.getElementById('clickRate').textContent = this.gameData.clickRate;
    
    // Update upgrade costs
    document.getElementById('autoClickerCost').textContent = this.upgradeCosts.autoClicker;
    document.getElementById('clickMultiplierCost').textContent = this.upgradeCosts.clickMultiplier;
    document.getElementById('cooldownReducerCost').textContent = this.upgradeCosts.cooldownReducer;
    
    // Update upgrade buttons
    this.updateUpgradeButtons();
  }
  
  updateUpgradeButtons() {
    const upgrades = ['autoClicker', 'clickMultiplier', 'cooldownReducer'];
    
    upgrades.forEach(upgrade => {
      const button = document.getElementById(`${upgrade}Btn`);
      const cost = this.upgradeCosts[upgrade];
      
      if (this.gameData.tokensEarned >= cost) {
        button.disabled = false;
        button.textContent = 'Купити';
      } else {
        button.disabled = true;
        button.textContent = 'Недостатньо токенів';
      }
    });
  }
  
  async loadLeaderboard() {
    try {
      // Simulate loading leaderboard data
      const leaderboardData = [
        { rank: 1, name: 'Player1', score: 1500 },
        { rank: 2, name: 'Player2', score: 1200 },
        { rank: 3, name: 'Player3', score: 900 },
        { rank: 4, name: 'Player4', score: 750 },
        { rank: 5, name: 'Player5', score: 600 }
      ];
      
      const leaderboard = document.getElementById('leaderboard');
      leaderboard.innerHTML = '';
      
      leaderboardData.forEach(player => {
        const item = document.createElement('div');
        item.className = 'leaderboard-item';
        item.innerHTML = `
          <div class="leaderboard-rank">#${player.rank}</div>
          <div class="leaderboard-name">${player.name}</div>
          <div class="leaderboard-score">${player.score} PXC</div>
        `;
        leaderboard.appendChild(item);
      });
      
    } catch (error) {
      console.error('Error loading leaderboard:', error);
      document.getElementById('leaderboard').innerHTML = '<div class="loading">Помилка завантаження</div>';
    }
  }
  
  showNotification(message, type = 'info') {
    const notificationArea = document.getElementById('notificationArea');
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notificationArea.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }
  
  saveGameData() {
    localStorage.setItem('pixelClickerData', JSON.stringify(this.gameData));
  }
  
  loadGameData() {
    const saved = localStorage.getItem('pixelClickerData');
    if (saved) {
      this.gameData = { ...this.gameData, ...JSON.parse(saved) };
    }
  }

  async syncProgressFromServer() {
    const email = getCurrentUserEmail();
    if (!email) return;
    try {
      const res = await fetch(`/api/user-progress?email=${encodeURIComponent(email)}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.gameData) {
        this.gameData = { ...this.gameData, ...data.gameData };
        this.updateUI();
      }
    } catch (e) {
      console.warn('Не вдалося отримати прогрес із сервера:', e);
    }
  }

  async syncProgressToServer() {
    const email = getCurrentUserEmail();
    if (!email) return;
    try {
      await fetch('/api/user-progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, gameData: this.gameData })
      });
    } catch (e) {
      console.warn('Не вдалося зберегти прогрес на сервері:', e);
    }
  }
}

// Global functions
function goBack() {
  window.location.href = 'profile.html';
}

function buyUpgrade(upgradeType) {
  game.buyUpgrade(upgradeType);
}

function connectWalletManually() {
  if (window.game && typeof window.game.connectWallet === 'function') {
    window.game.connectWallet(true);
  }
}

// Initialize game when page loads
let game;
document.addEventListener('DOMContentLoaded', () => {
  game = new PixelClickerGame();
  window.game = game;
}); 