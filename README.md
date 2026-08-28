# Investment Website

A modern, full-stack investment portfolio management platform built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

- **Portfolio Management** - Create and manage multiple investment portfolios
- **Real-time Market Data** - Integration with financial APIs for live stock prices
- **Asset Allocation** - Visual analytics and portfolio allocation charts
- **Transaction History** - Track all buy/sell transactions
- **User Authentication** - Secure login with JWT tokens
- **Performance Analytics** - Detailed performance metrics and charts
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with modern features
- **Vanilla JavaScript** - No heavy frameworks
- **Chart.js** - Data visualization

## Project Structure

```
investment-website/
├── server/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── index.js
├── public/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── index.html
├── tests/
├── .gitignore
├── package.json
└── README.md
```

## Installation

1. Clone the repository
```bash
git clone https://github.com/kingslogoh/investment-website.git
cd investment-website
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file
```env
MONGODB_URI=mongodb://localhost:27017/investment-db
JWT_SECRET=your_secret_key_here
PORT=3000
NODE_ENV=development
```

4. Start the application
```bash
npm run dev
```

5. Open your browser to `http://localhost:3000`

## API Documentation

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Portfolio
- `GET /api/portfolio` - Get user portfolios
- `POST /api/portfolio` - Create new portfolio
- `PUT /api/portfolio/:id` - Update portfolio
- `DELETE /api/portfolio/:id` - Delete portfolio

### Transactions
- `GET /api/transactions` - Get all transactions
- `POST /api/transactions` - Add transaction
- `PUT /api/transactions/:id` - Update transaction
- `DELETE /api/transactions/:id` - Delete transaction

### Market Data
- `GET /api/market/stock/:symbol` - Get stock data
- `GET /api/market/search` - Search stocks

## Testing

Run tests with coverage:
```bash
npm test
```

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@investmentwebsite.com or open an issue on GitHub.
