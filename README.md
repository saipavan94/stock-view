# Stock View

A web application for looking up current stock prices in real-time.

## Features

- **Simple Interface**: Clean, user-friendly input field for entering stock ticker symbols
- **Real-time Prices**: Fetches current stock prices from reliable financial APIs
- **Comprehensive Data**: Displays current price, price changes, open/high/low prices, and previous close
- **Error Handling**: Clear error messages for invalid or non-existent stock tickers
- **Popular Stocks**: Quick access buttons for commonly searched stocks
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Demo Mode**: Works out-of-the-box with demo data for popular stocks

## Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd stock-view
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Configure API keys for live data:
   - Copy `.env.example` to `.env`
   - Add your API keys from:
     - [Finnhub](https://finnhub.io/) - Free tier available
     - [Alpha Vantage](https://www.alphavantage.co/) - Free tier available

```bash
cp .env.example .env
# Edit .env and add your API keys
```

## Usage

1. Start the application:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Enter a stock ticker symbol (e.g., AAPL, GOOGL, MSFT) and click "Get Price"

## API Data Sources

The application supports multiple data sources for reliability:

1. **Finnhub API** (Primary) - Requires API key
2. **Alpha Vantage** (Secondary) - Requires API key
3. **Demo Data** (Fallback) - Works without API keys for popular stocks

Without API keys configured, the application will use demo data for popular stocks like AAPL, GOOGL, MSFT, AMZN, TSLA, etc.

## Project Structure

```
stock-view/
├── server.js           # Express backend server
├── package.json        # Project dependencies
├── .env.example        # Environment variables template
├── public/             # Frontend files
│   ├── index.html      # Main HTML page
│   ├── styles.css      # Styling
│   └── app.js          # Frontend JavaScript
└── README.md           # This file
```

## Error Handling

The application handles various error cases:

- **Invalid Ticker Format**: Shows error if ticker contains invalid characters
- **Stock Not Found**: Clear message when ticker doesn't exist
- **API Failures**: Graceful fallback to alternative data sources
- **Network Issues**: User-friendly error messages for connectivity problems

## Development

To run in development mode:
```bash
npm run dev
```

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **APIs**: Finnhub, Alpha Vantage
- **HTTP Client**: Axios

## Future Enhancements

Potential features for future versions:
- Historical price charts
- Multiple stock comparison
- Watchlist functionality
- Real-time updates with WebSockets
- Additional market data (volume, market cap, etc.)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
