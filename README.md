# Backend Application

## Overview
This backend application provides a RESTful API for managing users, transactions, and budgets. It is designed to handle user authentication, transaction management, and budget tracking.

## Project Structure
```
backend-app
├── server.js
├── models
│   ├── User.js
│   ├── Transaction.js
│   └── Budget.js
├── routes
│   ├── auth.js
│   ├── transactions.js
│   └── budget.js
├── middleware
│   └── authMiddleware.js
└── README.md
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd backend-app
   ```
3. Install the required dependencies:
   ```
   npm install
   ```

## Usage
To start the server, run:
```
node server.js
```
The server will start on the specified port (default is 3000).

## API Endpoints

### Authentication
- **POST /auth/register**: Register a new user.
- **POST /auth/login**: Log in an existing user.

### Transactions
- **POST /transactions**: Create a new transaction.
- **GET /transactions/:id**: Retrieve a transaction by ID.
- **PUT /transactions/:id**: Update a transaction by ID.
- **DELETE /transactions/:id**: Delete a transaction by ID.

### Budgets
- **POST /budget**: Create a new budget.
- **GET /budget/:id**: Retrieve a budget by ID.
- **PUT /budget/:id**: Update a budget by ID.
- **DELETE /budget/:id**: Delete a budget by ID.

## License
This project is licensed under the MIT License.