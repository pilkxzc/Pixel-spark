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
    if (res.ok) {
      messageDiv.style.color = 'green';
      messageDiv.textContent = data.message;
      this.reset();
    } else {
      messageDiv.style.color = 'red';
      messageDiv.textContent = data.message || 'Error';
    }
  } catch (err) {
    messageDiv.style.color = 'red';
    messageDiv.textContent = 'Server error';
  }
}); 