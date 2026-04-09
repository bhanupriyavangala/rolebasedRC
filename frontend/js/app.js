// API calls for RoleBasedAC frontend

const API_BASE = 'http://localhost:8080'; // Adjust if backend port changes

// Login function
async function login(username, password) {
    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });
        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('token', data.token);
            window.location.href = 'dashboard.html';
        } else {
            throw new Error(data.message || 'Login failed');
        }
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
}

// Fetch meter data
async function fetchMeterData() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return;
    }
    try {
        const response = await fetch(`${API_BASE}/meters`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
        const data = await response.json();
        if (response.ok) {
            return data;
        } else {
            throw new Error(data.message || 'Failed to fetch meter data');
        }
    } catch (error) {
        console.error('Fetch meter data error:', error);
        throw error;
    }
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
}

// DOM ready
document.addEventListener('DOMContentLoaded', function() {
    // Handle login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const messageDiv = document.getElementById('message');
            try {
                await login(username, password);
            } catch (error) {
                messageDiv.textContent = error.message;
            }
        });
    }

    // Handle logout
    const logoutBtn = document.getElementById('logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }

    // Load meter data on dashboard
    const meterDataDiv = document.getElementById('meterData');
    if (meterDataDiv) {
        fetchMeterData().then(data => {
            meterDataDiv.innerHTML = '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
        }).catch(error => {
            meterDataDiv.textContent = 'Error loading meter data: ' + error.message;
        });
    }
});