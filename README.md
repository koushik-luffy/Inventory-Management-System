# Inventory Management System

A production-ready Inventory Management System built with Angular and Node.js.

## Features
- Dashboard with metrics and low-stock alerts
- Product Management (CRUD operations)
- Point of Sale / Transaction recording system
- Secure backend API with rate-limiting and API keys
- Automated backend tests (Jest/Supertest)

## Prerequisites
- Node.js (v18+)
- npm

## Setup Instructions

### 1. Database & Environment Configuration
The backend is pre-configured to use SQLite for easy local development. The database file will be generated automatically.
An example `.env` file is located in the `backend` folder. The API uses an `API_KEY` for authentication.

### 2. Running the Backend
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   *The server will start on `http://localhost:3000`.*

### 3. Running the Frontend
1. Open a separate terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Angular development server:
   ```bash
   npm start
   ```
   *The application will be accessible at `http://localhost:4200`.*

## Automated Testing
Automated tests are set up for the backend API endpoints covering Products, Transactions, and Reports.
To run the tests:
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Run the test command:
   ```bash
   npm test
   ```

## Docker Deployment (Optional)
This project includes a Docker configuration for easy deployment.
1. Run the following command from the project root:
   ```bash
   docker-compose up -d
   ```
2. The frontend will be available at `http://localhost` and the backend at `http://localhost:3000`.

## Security Implementations
- API Key Authentication (`X-API-KEY` header)
- Rate limiting middleware to prevent brute-force attacks
- Parameterized DB queries (via Sequelize ORM) preventing SQL injection
- Centralized error handling
- Request logging
