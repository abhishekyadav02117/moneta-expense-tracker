# Moneto — Expense Tracker

## About

Moneto is a full-stack expense tracker that allows users to create, view, update, and delete expenses. It uses a JSON file to store expense data through Node.js File System (`fs`) module instead of MongoDB.

## Built with

- React
- Tailwind CSS
- Node.js
- Express.js
- Node.js File System (`fs`) module

## Run locally

1. Start your backend in its own terminal: `node index.js`
2. In the frontend folder, run: `npm install`
3. Then run: `npm run dev`
4. Open the URL printed by Vite (usually [http://localhost:5173](http://localhost:5173)).

The backend must be running at [http://localhost:5006](http://localhost:5006).

## API endpoints

- `GET /expenses` — Get all expenses
- `GET /expenses/:id` — Get a single expense
- `POST /expenses` — Create a new expense
- `PATCH /expenses/:id` — Update an expense
- `DELETE /expenses/:id` — Delete an expense

Expense data is stored in a JSON file using the Node.js `fs` module, not MongoDB.