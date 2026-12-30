# Moneto — Node.js & Express Expense Tracker Backend

A lightweight REST API built with Node.js and Express.js that handles expense creation, retrieval, updating, and deletion. Expense data is stored locally in a JSON file using the Node.js File System (`fs`) module instead of MongoDB.

## Run locally

1. Install dependencies: `npm install`
2. Start the server: `node index.js`
3. The server will run at [http://localhost:5006](http://localhost:5006).

## API Endpoints

- `GET /expenses` — Fetch all expenses
- `POST /expenses` — Create a new expense
- `GET /expenses/:id` — Fetch a single expense by ID
- `PATCH /expenses/:id` — Update an existing expense
- `DELETE /expenses/:id` — Delete an expense by ID

## Data Storage

- Expense data is stored locally in a JSON file.
- The JSON file and its directory are automatically created by the backend if they do not exist.
- Uses the Node.js File System (`fs`) module for expense data storage and CRUD operations.
- No MongoDB or Mongoose is required.