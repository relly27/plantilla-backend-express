# Express Backend Service Template

A production-ready, highly structured template for building backend services with Node.js, Express, and Swagger.

## 🚀 Features

- **Clean Architecture**: Organized by layers (controllers, services, models, routes).
- **Swagger Documentation**: Automated API documentation with JSDoc.
- **Global Error Handling**: Centralized middleware for handling errors consistently.
- **Standardized Responses**: Utilities for uniform API success and error responses.
- **Security**: Pre-configured with Helmet and CORS.
- **Testing**: Ready-to-use setup with Jest and Supertest.
- **ES Modules**: Modern JavaScript syntax.

## 📁 Project Structure

```text
├── src/
│   ├── config/         # Configuration files (env, database, swagger)
│   ├── controllers/    # Request handlers
│   ├── middlewares/    # Custom Express middlewares
│   ├── models/         # Database models/schemas
│   ├── routes/         # API route definitions
│   ├── services/       # Business logic layer
│   ├── utils/          # Helper functions and utilities
│   ├── app.js          # Express app initialization
│   └── server.js       # Entry point to start the server
├── tests/              # Test files
├── .env.example        # Example environment variables
├── .gitignore          # Git ignore file
├── jest.config.js      # Jest configuration
└── package.json        # Dependencies and scripts
```

## 🛠️ Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn

### Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and adjust the variables.
   ```bash
   cp .env.example .env
   ```

### Running the Application

- **Development mode**:
  ```bash
  npm run dev
  ```
- **Production mode**:
  ```bash
  npm start
  ```

### API Documentation

Once the server is running, you can access the Swagger documentation at:
`http://localhost:3000/api/v1/docs`

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 📝 Best Practices Included

- **Layered Architecture**: Decouples business logic from HTTP concerns.
- **Environment Configuration**: Centralized config management using `dotenv`.
- **Validation**: (Recommended to add `joi` or `express-validator` for request validation).
- **Logging**: (Uses `morgan` for HTTP logging, recommended to add `winston` or `pino` for application logs).
