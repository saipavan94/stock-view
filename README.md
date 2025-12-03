# Stock View

A modern web application for looking up real-time stock prices with a professional-grade user interface.

## Features

- **Modern Interface**: Clean, professional design with smooth animations and transitions
- **Real-time Prices**: Fetches current stock prices directly from Yahoo Finance - no API key required!
- **Comprehensive Data**: Displays current price, price changes, open/high/low prices, and previous close
- **Error Handling**: Clear error messages for invalid or non-existent stock tickers
- **Popular Stocks**: Quick access buttons for commonly searched stocks
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Professional UI**: Inspired by modern financial dashboards with excellent typography and visual hierarchy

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

## Usage

1. Start the application:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Enter a stock ticker symbol (e.g., AAPL, GOOGL, MSFT) and click "Get Quote"

## API Data Source

The application uses **Yahoo Finance** API through the `yahoo-finance2` npm package:

- **No API key required** - Works out of the box
- **Real-time data** - Live stock prices and market data
- **Reliable** - Direct integration with Yahoo Finance
- **Comprehensive** - Access to price, volume, market cap, and more

## Project Structure

```
stock-view/
├── server.js           # Express backend server with Yahoo Finance integration
├── package.json        # Project dependencies
├── public/             # Frontend files
│   ├── index.html      # Main HTML page
│   ├── styles.css      # Modern, professional styling
│   └── app.js          # Frontend JavaScript
└── README.md           # This file
```

## Error Handling

The application handles various error cases:

- **Invalid Ticker Format**: Shows error if ticker contains invalid characters
- **Stock Not Found**: Clear message when ticker doesn't exist
- **API Failures**: User-friendly error messages for connectivity problems
- **Network Issues**: Graceful error handling with helpful messages

## Development

To run in development mode:
```bash
npm run dev
```

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **API**: Yahoo Finance (via yahoo-finance2 package)
- **Design**: Modern CSS with gradients, shadows, and smooth animations

## Design Features

The application features a professional-grade UI with:
- Dark gradient background with subtle effects
- Clean, modern card-based layout
- Smooth animations and transitions
- Professional color scheme (blue primary, green for gains, red for losses)
- Excellent typography and spacing
- Responsive design for all screen sizes
- Hover effects and interactive elements

## Future Enhancements

Potential features for future versions:
- Historical price charts
- Multiple stock comparison
- Watchlist functionality
- Real-time updates with WebSockets
- Additional market data (volume, market cap, etc.)
- Dark/light mode toggle

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
