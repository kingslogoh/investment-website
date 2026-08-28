// API Configuration
const API_URL = window.location.origin + '/api';
let authToken = localStorage.getItem('authToken');
let currentPortfolioId = null;

// DOM Elements
const authSection = document.getElementById('authSection');
const dashboardSection = document.getElementById('dashboardSection');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const logoutBtn = document.getElementById('logoutBtn');
const portfolioModal = document.getElementById('portfolioModal');
const createPortfolioBtn = document.getElementById('createPortfolioBtn');
const portfolioForm = document.getElementById('portfolioForm');
const transactionForm = document.getElementById('transactionForm');

// API Helper Functions
const fetchAPI = async (endpoint, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API Error');
  }

  return response.json();
};

// Auth Functions
const login = async (e) => {
  e.preventDefault();
  try {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const data = await fetchAPI('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    authToken = data.token;
    localStorage.setItem('authToken', authToken);
    showDashboard();
  } catch (error) {
    showError('Login failed: ' + error.message);
  }
};

const register = async (e) => {
  e.preventDefault();
  try {
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    const data = await fetchAPI('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });

    authToken = data.token;
    localStorage.setItem('authToken', authToken);
    showDashboard();
  } catch (error) {
    showError('Registration failed: ' + error.message);
  }
};

const logout = () => {
  authToken = null;
  localStorage.removeItem('authToken');
  authSection.style.display = 'flex';
  dashboardSection.style.display = 'none';
};

// Portfolio Functions
const loadPortfolios = async () => {
  try {
    const portfolios = await fetchAPI('/portfolio');
    const portfolioList = document.getElementById('portfolioList');
    portfolioList.innerHTML = '';

    portfolios.forEach(portfolio => {
      const card = document.createElement('div');
      card.className = 'portfolio-card';
      card.innerHTML = `
        <h4>${portfolio.name}</h4>
        <p>${portfolio.description || 'No description'}</p>
        <div class="portfolio-value">Total: $${portfolio.totalValue || 0}</div>
        <button onclick="selectPortfolio('${portfolio._id}')">View</button>
      `;
      portfolioList.appendChild(card);
    });

    document.getElementById('portfolioCount').textContent = portfolios.length;
  } catch (error) {
    showError('Failed to load portfolios: ' + error.message);
  }
};

const createPortfolio = async (e) => {
  e.preventDefault();
  try {
    const name = document.getElementById('portfolioName').value;
    const description = document.getElementById('portfolioDescription').value;

    await fetchAPI('/portfolio', {
      method: 'POST',
      body: JSON.stringify({ name, description })
    });

    portfolioForm.reset();
    portfolioModal.classList.remove('show');
    loadPortfolios();
    showSuccess('Portfolio created successfully');
  } catch (error) {
    showError('Failed to create portfolio: ' + error.message);
  }
};

const selectPortfolio = (portfolioId) => {
  currentPortfolioId = portfolioId;
  document.getElementById('transactionsSection').style.display = 'block';
  loadTransactions();
};

// Transaction Functions
const addTransaction = async (e) => {
  e.preventDefault();
  if (!currentPortfolioId) {
    showError('Please select a portfolio first');
    return;
  }

  try {
    const symbol = document.getElementById('symbol').value;
    const type = document.getElementById('transactionType').value;
    const quantity = document.getElementById('quantity').value;
    const price = document.getElementById('price').value;

    await fetchAPI('/transactions', {
      method: 'POST',
      body: JSON.stringify({
        portfolioId: currentPortfolioId,
        symbol,
        type,
        quantity,
        price
      })
    });

    transactionForm.reset();
    loadTransactions();
    showSuccess('Transaction added successfully');
  } catch (error) {
    showError('Failed to add transaction: ' + error.message);
  }
};

const loadTransactions = async () => {
  if (!currentPortfolioId) return;

  try {
    const transactions = await fetchAPI(`/transactions?portfolioId=${currentPortfolioId}`);
    const list = document.getElementById('transactionsList');
    list.innerHTML = '';

    transactions.forEach(tx => {
      const item = document.createElement('div');
      item.className = 'transaction-item';
      item.innerHTML = `
        <div>
          <span class="symbol">${tx.symbol}</span>
          <span class="type ${tx.type}">${tx.type.toUpperCase()}</span>
        </div>
        <div>
          ${tx.quantity} @ $${tx.price} = $${tx.totalValue}
        </div>
      `;
      list.appendChild(item);
    });
  } catch (error) {
    showError('Failed to load transactions: ' + error.message);
  }
};

// UI Functions
const showDashboard = () => {
  authSection.style.display = 'none';
  dashboardSection.style.display = 'block';
  loadPortfolios();
};

const showError = (message) => {
  const alertDiv = document.createElement('div');
  alertDiv.className = 'error';
  alertDiv.textContent = message;
  document.body.insertBefore(alertDiv, document.body.firstChild);
  setTimeout(() => alertDiv.remove(), 5000);
};

const showSuccess = (message) => {
  const alertDiv = document.createElement('div');
  alertDiv.className = 'success';
  alertDiv.textContent = message;
  document.body.insertBefore(alertDiv, document.body.firstChild);
  setTimeout(() => alertDiv.remove(), 3000);
};

// Event Listeners
loginForm.addEventListener('submit', login);
registerForm.addEventListener('submit', register);
logoutBtn.addEventListener('click', logout);
createPortfolioBtn.addEventListener('click', () => portfolioModal.classList.add('show'));
portfolioForm.addEventListener('submit', createPortfolio);
transactionForm.addEventListener('submit', addTransaction);

// Tab Switching
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    document.getElementById(e.target.dataset.tab + 'Form').classList.add('active');
  });
});

// Modal Close
document.querySelector('.close').addEventListener('click', () => {
  portfolioModal.classList.remove('show');
});

window.addEventListener('click', (e) => {
  if (e.target === portfolioModal) {
    portfolioModal.classList.remove('show');
  }
});

// Initialize
if (authToken) {
  showDashboard();
}
