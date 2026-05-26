# Iraavolt Farmer Direct Marketplace

A realistic FPO-based digital platform that helps farmers sell products through trusted FPO networks, improves farmer price realization, reduces unnecessary middlemen, and allows customers to buy farm products with transparent pricing, delivery tracking, and support.

## Features

### Farmer Portal
- ✅ Product listing and management
- ✅ Real-time price tracking
- ✅ Order management
- ✅ FPO network integration
- ✅ Earnings dashboard
- ✅ Delivery tracking

### Customer Portal
- ✅ Browse farm products
- ✅ Transparent pricing
- ✅ Real-time delivery tracking
- ✅ Secure checkout
- ✅ Order history
- ✅ Customer support chat

### Admin Panel
- ✅ FPO management
- ✅ User verification
- ✅ Transaction monitoring
- ✅ Analytics dashboard
- ✅ Support ticket management

## Tech Stack

- **Frontend**: React 18, Tailwind CSS, React Router
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Authentication**: JWT
- **Payment**: Stripe/Razorpay integration
- **Real-time**: Socket.io

## Installation

### Prerequisites
- Node.js >= 16.x
- npm or yarn
- MongoDB instance (optional for local testing)

### Setup

1. Clone the repository:
```bash
git clone https://github.com/MAILAGANIMAHESH/iraavolt-farmer-app.git
cd iraavolt-farmer-app
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start development server:
```bash
npm start
```

The app will be available at `http://localhost:3000`

## Project Structure

```
iraavolt-farmer-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ...
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── FarmerDashboard.jsx
│   │   ├── CustomerMarketplace.jsx
│   │   └── ...
│   ├── services/
│   │   ├── api.js
│   │   └── ...
│   ├── store/
│   │   └── store.js
│   ├── App.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Building

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Deployment

### Deploy to Vercel
```bash
npm i -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod
```

### Deploy to Heroku
```bash
heroku login
heroku create iraavolt-farmer-app
git push heroku main
```

## Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_STRIPE_KEY=your_stripe_key
REACT_APP_GOOGLE_MAPS_KEY=your_maps_key
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License

## Support

For support, email support@iraavolt.com or open an issue on GitHub.
