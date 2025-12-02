// DOM elements
const stockForm = document.getElementById('stockForm');
const stockInput = document.getElementById('stockInput');
const searchBtn = document.getElementById('searchBtn');
const btnText = document.getElementById('btnText');
const btnLoader = document.getElementById('btnLoader');
const errorMessage = document.getElementById('errorMessage');
const resultSection = document.getElementById('resultSection');
const suggestionButtons = document.querySelectorAll('.suggestion-btn');

// Result elements
const stockSymbol = document.getElementById('stockSymbol');
const dataSource = document.getElementById('dataSource');
const currentPrice = document.getElementById('currentPrice');
const changeValue = document.getElementById('changeValue');
const changePercent = document.getElementById('changePercent');
const priceChange = document.getElementById('priceChange');
const openPrice = document.getElementById('openPrice');
const highPrice = document.getElementById('highPrice');
const lowPrice = document.getElementById('lowPrice');
const prevClose = document.getElementById('prevClose');
const demoNotice = document.getElementById('demoNotice');

// Format currency
function formatCurrency(value) {
    return value.toFixed(2);
}

// Format percentage
function formatPercent(value) {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    resultSection.style.display = 'none';
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}

// Show loading state
function setLoading(isLoading) {
    searchBtn.disabled = isLoading;
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';
    } else {
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

// Fetch stock data
async function fetchStockData(symbol) {
    const response = await fetch(`/api/stock/${encodeURIComponent(symbol)}`);
    const data = await response.json();
    
    if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch stock data');
    }
    
    return data;
}

// Display stock data
function displayStockData(data) {
    const stock = data.data;
    
    // Update stock symbol and source
    stockSymbol.textContent = stock.symbol;
    dataSource.textContent = data.source || 'Live Data';
    
    // Update current price
    currentPrice.textContent = formatCurrency(stock.price);
    
    // Update price change
    const isPositive = stock.change >= 0;
    priceChange.className = `price-change ${isPositive ? 'positive' : 'negative'}`;
    changeValue.textContent = `$${formatCurrency(Math.abs(stock.change))}`;
    changePercent.textContent = `(${formatPercent(stock.changePercent)})`;
    
    // Update details
    openPrice.textContent = stock.open ? `$${formatCurrency(stock.open)}` : '-';
    highPrice.textContent = stock.high ? `$${formatCurrency(stock.high)}` : '-';
    lowPrice.textContent = stock.low ? `$${formatCurrency(stock.low)}` : '-';
    prevClose.textContent = stock.previousClose ? `$${formatCurrency(stock.previousClose)}` : '-';
    
    // Show demo notice if using demo data
    if (stock.demo) {
        demoNotice.style.display = 'block';
    } else {
        demoNotice.style.display = 'none';
    }
    
    // Show result section
    hideError();
    resultSection.style.display = 'block';
}

// Handle form submission
stockForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const symbol = stockInput.value.trim().toUpperCase();
    
    if (!symbol) {
        showError('Please enter a stock ticker symbol');
        return;
    }
    
    // Validate symbol format (letters and dots only)
    if (!/^[A-Z.]+$/.test(symbol)) {
        showError('Invalid ticker symbol format. Please use letters only (e.g., AAPL, GOOGL)');
        return;
    }
    
    setLoading(true);
    
    try {
        const data = await fetchStockData(symbol);
        displayStockData(data);
        stockInput.value = symbol; // Update input with uppercase version
    } catch (error) {
        showError(error.message);
    } finally {
        setLoading(false);
    }
});

// Handle suggestion button clicks
suggestionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const symbol = button.getAttribute('data-symbol');
        stockInput.value = symbol;
        stockForm.dispatchEvent(new Event('submit'));
    });
});

// Focus input on page load
stockInput.focus();

// Clear error when user starts typing
stockInput.addEventListener('input', () => {
    if (errorMessage.style.display === 'block') {
        hideError();
    }
});
