const API_BASE_URL = 'http://localhost:3000'; // Update if your backend is hosted elsewhere

async function loginUser(username, password) {
  try {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
      credentials: 'include' // Important for sessions
    });
    
    const data = await response.json();
    
    if (data.success) {
      localStorage.setItem('loggedInUser', username);
      window.location.href = 'dashboard.html';
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('An error occurred during login');
  }
}

async function logoutUser() {
  try {
    const response = await fetch(`${API_BASE_URL}/logout`, {
      method: 'POST',
      credentials: 'include'
    });
    
    const data = await response.json();
    
    if (data.success) {
      localStorage.removeItem('loggedInUser');
      window.location.href = 'index.html';
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

async function checkAuth() {
  try {
    const response = await fetch(`${API_BASE_URL}/check-auth`, {
      credentials: 'include'
    });
    
    const data = await response.json();
    
    if (!data.authenticated) {
      localStorage.removeItem('loggedInUser');
      window.location.href = 'index.html';
    } else {
      document.getElementById('user-info').textContent = `Welcome, ${data.username}`;
    }
  } catch (error) {
    console.error('Error:', error);
    window.location.href = 'index.html';
  }
}