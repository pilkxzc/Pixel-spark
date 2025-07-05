document.getElementById('registerForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const email = this.email.value;
  const password = this.password.value;
  const messageDiv = document.getElementById('message');
  messageDiv.textContent = '';
  
  try {
    const res = await fetch('http://localhost:3001/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await res.json();
    
    if (data.success) {
      messageDiv.style.color = 'green';
      messageDiv.textContent = `${data.message} (ID: ${data.userId})`;
      
      // Зберігаємо дані користувача
      const userData = {
        id: data.userId,
        email: email,
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('userData', JSON.stringify(userData));
      
      // Перенаправляємо на профіль через 2 секунди
      setTimeout(() => {
        window.location.href = '/profile.html';
      }, 2000);
      
      this.reset();
    } else {
      messageDiv.style.color = 'red';
      messageDiv.textContent = data.message || 'Error occurred';
    }
  } catch (err) {
    messageDiv.style.color = 'red';
    messageDiv.textContent = 'Server error - check if server is running';
    console.error('Registration error:', err);
  }
});

// Додаємо функцію для перевірки статусу сервера
async function checkServerStatus() {
  try {
    const res = await fetch('http://localhost:3001/api/server-info');
    const data = await res.json();
    console.log('Server Status:', data);
    return true;
  } catch (err) {
    console.error('Server not responding:', err);
    return false;
  }
}

// Перевіряємо статус сервера при завантаженні сторінки
document.addEventListener('DOMContentLoaded', () => {
  checkServerStatus();
}); 