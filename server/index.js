const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware для логування
app.use((req, res, next) => {
  try {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.url;
    const ip = req.ip || req.connection.remoteAddress;
    const userAgent = req.get('User-Agent');
    
    console.log(`[${timestamp}] ${method} ${url} - IP: ${ip} - User-Agent: ${userAgent}`);
    
    // Логуємо тіло запиту для POST запитів
    if (method === 'POST' && req.body) {
      console.log(`[${timestamp}] Request Body:`, JSON.stringify(req.body, null, 2));
    }
    
    next();
  } catch (error) {
    console.error('Logging middleware error:', error);
    next();
  }
});

app.use(cors());
app.use(bodyParser.json());

// Налаштування статичних файлів
const clientPath = path.join(__dirname, '../client');
console.log('📁 Client path:', clientPath);
console.log('📄 Checking if index.html exists...');

// Перевіряємо чи існує файл
const indexPath = path.join(clientPath, 'index.html');
if (fs.existsSync(indexPath)) {
  console.log('✅ index.html found at:', indexPath);
} else {
  console.error('❌ index.html NOT found at:', indexPath);
}

app.use(express.static(clientPath));

// Явний роут для головної сторінки
app.get('/', (req, res) => {
  console.log('🌐 Serving index.html for root route');
  res.sendFile(indexPath, (err) => {
    if (err) {
      console.error('❌ Error serving index.html:', err);
      res.status(500).send('Error loading page');
    } else {
      console.log('✅ index.html served successfully');
    }
  });
});

// Роут для сторінки профілю
app.get('/profile', (req, res) => {
  const profilePath = path.join(clientPath, 'profile.html');
  console.log('👤 Serving profile.html');
  res.sendFile(profilePath, (err) => {
    if (err) {
      console.error('❌ Error serving profile.html:', err);
      res.status(500).send('Error loading profile page');
    } else {
      console.log('✅ profile.html served successfully');
    }
  });
});

// Роут для сторінки логіну
app.get('/login', (req, res) => {
  const loginPath = path.join(clientPath, 'login.html');
  console.log('🔐 Serving login.html');
  res.sendFile(loginPath, (err) => {
    if (err) {
      console.error('❌ Error serving login.html:', err);
      res.status(500).send('Error loading login page');
    } else {
      console.log('✅ login.html served successfully');
    }
  });
});

// Роут для сторінки гри
app.get('/game', (req, res) => {
  const gamePath = path.join(clientPath, 'game.html');
  console.log('🎮 Serving game.html');
  res.sendFile(gamePath, (err) => {
    if (err) {
      console.error('❌ Error serving game.html:', err);
      res.status(500).send('Error loading game page');
    } else {
      console.log('✅ game.html served successfully');
    }
  });
});

// Інформація про сервер
app.get('/api/server-info', (req, res) => {
  try {
    const serverInfo = {
      name: 'Pixel Start Server',
      version: '1.0.0',
      port: PORT,
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      platform: process.platform,
      nodeVersion: process.version,
      timestamp: new Date().toISOString()
    };
    res.json(serverInfo);
  } catch (error) {
    console.error('Server info error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Статистика користувачів
app.get('/api/stats', (req, res) => {
  try {
    const usersPath = path.join(__dirname, '../data/users.json');
    let users = [];
    if (fs.existsSync(usersPath)) {
      users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
    }
    
    const stats = {
      totalUsers: users.length,
      lastUpdated: new Date().toISOString(),
      serverUptime: process.uptime()
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Тестовий роут для серверної інформації
app.get('/server', (req, res) => {
  try {
    res.send(`
      <h1>Pixel Start Server is running!</h1>
      <p>Server Time: ${new Date().toISOString()}</p>
      <p>Uptime: ${Math.floor(process.uptime())} seconds</p>
      <p><a href="/api/server-info">Server Info</a></p>
      <p><a href="/api/stats">User Stats</a></p>
      <p><a href="/api/users">All Users</a></p>
      <p><a href="/">Go to Registration Form</a></p>
    `);
  } catch (error) {
    console.error('Server route error:', error);
    res.status(500).send('Internal server error');
  }
});

// Реєстрація користувача
app.post('/api/register', (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      console.log(`[${new Date().toISOString()}] Registration failed: Missing email or password`);
      return res.status(400).json({ 
        success: false,
        message: 'Email and password are required.',
        timestamp: new Date().toISOString()
      });
    }
    
    const usersPath = path.join(__dirname, '../data/users.json');
    let users = [];
    
    if (fs.existsSync(usersPath)) {
      users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
    }
    
    if (users.find(u => u.email === email)) {
      console.log(`[${new Date().toISOString()}] Registration failed: User already exists - ${email}`);
      return res.status(409).json({ 
        success: false,
        message: 'User already exists.',
        timestamp: new Date().toISOString()
      });
    }
    
    const newUser = { 
      email, 
      password,
      createdAt: new Date().toISOString(),
      id: Date.now().toString()
    };
    
    users.push(newUser);
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
    
    console.log(`[${new Date().toISOString()}] User registered successfully: ${email}`);
    res.status(201).json({ 
      success: true,
      message: 'User registered successfully.',
      userId: newUser.id,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Internal server error',
      timestamp: new Date().toISOString()
    });
  }
});

// Логін користувача
app.post('/api/login', (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      console.log(`[${new Date().toISOString()}] Login failed: Missing email or password`);
      return res.status(400).json({ 
        success: false,
        message: 'Email and password are required.',
        timestamp: new Date().toISOString()
      });
    }
    
    const usersPath = path.join(__dirname, '../data/users.json');
    let users = [];
    
    if (fs.existsSync(usersPath)) {
      users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
    }
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      console.log(`[${new Date().toISOString()}] Login failed: Invalid credentials for ${email}`);
      return res.status(401).json({ 
        success: false,
        message: 'Invalid credentials.',
        timestamp: new Date().toISOString()
      });
    }
    
    console.log(`[${new Date().toISOString()}] User logged in successfully: ${email}`);
    res.json({ 
      success: true,
      message: 'Login successful.',
      user: { id: user.id, email: user.email, createdAt: user.createdAt },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Internal server error',
      timestamp: new Date().toISOString()
    });
  }
});

// Отримати всіх користувачів (тільки для тесту)
app.get('/api/users', (req, res) => {
  try {
    const usersPath = path.join(__dirname, '../data/users.json');
    let users = [];
    
    if (fs.existsSync(usersPath)) {
      users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
    }
    
    // Не повертаємо паролі
    const safeUsers = users.map(user => ({
      id: user.id,
      email: user.email,
      createdAt: user.createdAt
    }));
    
    res.json({
      users: safeUsers,
      total: safeUsers.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Internal server error',
      timestamp: new Date().toISOString()
    });
  }
});

// --- API для збереження та зчитування прогресу користувача ---

// Отримати прогрес користувача
app.get('/api/user-progress', (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required.' });
    const usersPath = path.join(__dirname, '../data/users.json');
    let users = [];
    if (fs.existsSync(usersPath)) {
      users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
    }
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    res.json({
      success: true,
      gameData: user.gameData || null,
      wallet: user.wallet || null
    });
  } catch (error) {
    console.error('Get user progress error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Оновити прогрес користувача
app.post('/api/user-progress', (req, res) => {
  try {
    const { email, gameData, wallet } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required.' });
    const usersPath = path.join(__dirname, '../data/users.json');
    let users = [];
    if (fs.existsSync(usersPath)) {
      users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
    }
    const user = users.find(u => u.email === email);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    if (gameData) user.gameData = gameData;
    if (wallet) user.wallet = wallet;
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
    res.json({ success: true, message: 'User progress updated.' });
  } catch (error) {
    console.error('Update user progress error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Обробка помилок
app.use((err, req, res, next) => {
  console.error(`[${new Date().toISOString()}] Error:`, err);
  res.status(500).json({ 
    success: false,
    message: 'Internal server error',
    timestamp: new Date().toISOString()
  });
});

// Запуск сервера
let server;
try {
  server = app.listen(PORT, () => {
    console.log(`🚀 Pixel Start Server running on http://localhost:${PORT}`);
    console.log(`📊 Server Info: http://localhost:${PORT}/api/server-info`);
    console.log(`📈 User Stats: http://localhost:${PORT}/api/stats`);
    console.log(`👥 All Users: http://localhost:${PORT}/api/users`);
    console.log(`⏰ Started at: ${new Date().toISOString()}`);
    console.log(`💡 Press Ctrl+C to stop the server`);
    console.log(`🔄 Server will auto-restart on file changes (nodemon)`);
  });
} catch (error) {
  console.error('Server startup error:', error);
}

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server gracefully...');
  if (server) {
    server.close(() => {
      console.log('✅ Server closed');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Received SIGTERM, shutting down...');
  if (server) {
    server.close(() => {
      console.log('✅ Server closed');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
}); 