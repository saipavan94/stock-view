const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// Stock price endpoint using Yahoo Finance alternative API
app.get('/api/stock/:symbol', async (req, res) => {
    const symbol = req.params.symbol.toUpperCase();
    
    try {
        // Using finnhub.io as a free stock API alternative
        // Note: In production, you should use environment variables for API keys
        const apiKey = process.env.FINNHUB_API_KEY || 'demo';
        
        // Try multiple data sources for reliability
        let stockData = null;
        let source = '';
        
        // Option 1: Try Finnhub API (requires API key)
        try {
            const finnhubResponse = await axios.get(
                `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`,
                { timeout: 5000 }
            );
            
            if (finnhubResponse.data && finnhubResponse.data.c && finnhubResponse.data.c > 0) {
                stockData = {
                    symbol: symbol,
                    price: finnhubResponse.data.c,
                    previousClose: finnhubResponse.data.pc,
                    change: finnhubResponse.data.d,
                    changePercent: finnhubResponse.data.dp,
                    high: finnhubResponse.data.h,
                    low: finnhubResponse.data.l,
                    open: finnhubResponse.data.o,
                    timestamp: finnhubResponse.data.t
                };
                source = 'Finnhub';
            }
        } catch (error) {
            console.log('Finnhub API failed, trying alternative...');
        }
        
        // Option 2: Try Alpha Vantage (free tier available)
        if (!stockData && process.env.ALPHA_VANTAGE_API_KEY) {
            try {
                const alphaVantageResponse = await axios.get(
                    `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${process.env.ALPHA_VANTAGE_API_KEY}`,
                    { timeout: 5000 }
                );
                
                const quote = alphaVantageResponse.data['Global Quote'];
                if (quote && quote['05. price']) {
                    stockData = {
                        symbol: symbol,
                        price: parseFloat(quote['05. price']),
                        previousClose: parseFloat(quote['08. previous close']),
                        change: parseFloat(quote['09. change']),
                        changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
                        high: parseFloat(quote['03. high']),
                        low: parseFloat(quote['04. low']),
                        open: parseFloat(quote['02. open']),
                        volume: parseInt(quote['06. volume'])
                    };
                    source = 'Alpha Vantage';
                }
            } catch (error) {
                console.log('Alpha Vantage API failed');
            }
        }
        
        // Option 3: Use mock data for demo purposes (when no API key is available)
        if (!stockData) {
            // Generate realistic-looking demo data for popular stocks
            const mockPrices = {
                'AAPL': 178.50,
                'GOOGL': 141.80,
                'MSFT': 378.90,
                'AMZN': 151.25,
                'TSLA': 238.75,
                'META': 352.10,
                'NVDA': 495.20,
                'AMD': 135.60,
                'NFLX': 485.30,
                'DIS': 93.45
            };
            
            const basePrice = mockPrices[symbol] || null;
            
            if (basePrice) {
                // Add some random variation to make it look more realistic
                const variation = (Math.random() - 0.5) * basePrice * 0.02;
                const currentPrice = basePrice + variation;
                const change = variation;
                const changePercent = (change / basePrice) * 100;
                
                stockData = {
                    symbol: symbol,
                    price: parseFloat(currentPrice.toFixed(2)),
                    previousClose: basePrice,
                    change: parseFloat(change.toFixed(2)),
                    changePercent: parseFloat(changePercent.toFixed(2)),
                    high: parseFloat((currentPrice + Math.abs(variation) * 0.5).toFixed(2)),
                    low: parseFloat((currentPrice - Math.abs(variation) * 0.5).toFixed(2)),
                    open: parseFloat((basePrice + (Math.random() - 0.5) * basePrice * 0.01).toFixed(2)),
                    demo: true
                };
                source = 'Demo Data';
            }
        }
        
        if (stockData) {
            res.json({
                success: true,
                data: stockData,
                source: source
            });
        } else {
            res.status(404).json({
                success: false,
                error: `Stock symbol "${symbol}" not found. Please verify the ticker symbol is correct.`
            });
        }
        
    } catch (error) {
        console.error('Error fetching stock data:', error.message);
        res.status(500).json({
            success: false,
            error: 'Unable to fetch stock data. Please try again later.'
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`Stock View application running on port ${PORT}`);
    console.log(`Visit http://localhost:${PORT} to use the application`);
});
