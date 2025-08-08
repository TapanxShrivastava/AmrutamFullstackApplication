# Amrutam Ayurveda Store

A full-stack e-commerce website for Ayurvedic products built with React, Node.js, MongoDB, and Tailwind CSS.

## Features

- 🛍️ Product catalog with categories
- 🔍 Product search and filtering
- 🛒 Shopping cart functionality
- 👤 User authentication (JWT)
- 💳 Secure checkout process
- 📦 Order management
- 📱 Responsive design
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

- **Frontend:** React.js, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js, JWT
- **Database:** MongoDB, Mongoose
- **Payment:** Stripe (integrated)

## Project Structure

```
amrutam-ayurveda-store/
├── backend/          # Node.js + Express + MongoDB
│   ├── models/       # MongoDB schemas
│   ├── routes/       # API routes
│   ├── controllers/  # Business logic
│   ├── middleware/   # Custom middleware
│   ├── config/       # Configuration files
│   └── server.js     # Main server file
├── frontend/         # React.js + Tailwind CSS
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   ├── hooks/       # Custom hooks
│   │   └── utils/       # Utility functions
│   └── public/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd amrutam-ayurveda-store
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Update .env with your MongoDB URI and JWT secret
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Database Setup**
   - Ensure MongoDB is running
   - The application will automatically create collections

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/amrutam-store
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=your-stripe-secret-key
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License. 