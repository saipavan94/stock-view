const express = require('express');
const yahooFinance = require('yahoo-finance2').default;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

// Stock price endpoint using Yahoo Finance API
app.get('/api/stock/:symbol', async (req, res) => {
    const symbol = req.params.symbol.toUpperCase();
    
    try {
        // Fetch quote data from Yahoo Finance
        const quote = await yahooFinance.quote(symbol);
        
        if (!quote || !quote.regularMarketPrice) {
            return res.status(404).json({
                success: false,
                error: `Stock symbol "${symbol}" not found. Please verify the ticker symbol is correct.`
            });
        }
        
        // Extract relevant data
        const currentPrice = quote.regularMarketPrice;
        const previousClose = quote.regularMarketPreviousClose || currentPrice;
        const change = quote.regularMarketChange || 0;
        const changePercent = quote.regularMarketChangePercent || 0;
        const high = quote.regularMarketDayHigh || currentPrice;
        const low = quote.regularMarketDayLow || currentPrice;
        const open = quote.regularMarketOpen || previousClose;
        
        const stockData = {
            symbol: quote.symbol || symbol,
            price: parseFloat(currentPrice.toFixed(2)),
            previousClose: parseFloat(previousClose.toFixed(2)),
            change: parseFloat(change.toFixed(2)),
            changePercent: parseFloat(changePercent.toFixed(2)),
            high: parseFloat(high.toFixed(2)),
            low: parseFloat(low.toFixed(2)),
            open: parseFloat(open.toFixed(2)),
            volume: quote.regularMarketVolume || 0,
            marketCap: quote.marketCap || null,
            companyName: quote.longName || quote.shortName || symbol
        };
        
        res.json({
            success: true,
            data: stockData,
            source: 'Yahoo Finance'
        });
        
    } catch (error) {
        console.error('Error fetching stock data:', error.message);
        
        // Check if it's a symbol not found error
        if (error.message && error.message.includes('No data found')) {
            return res.status(404).json({
                success: false,
                error: `Stock symbol "${symbol}" not found. Please verify the ticker symbol is correct.`
            });
        }
        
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
