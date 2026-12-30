# Moneta — Full-Stack Expense Tracker

A full-stack expense tracker application for creating, viewing, updating, and deleting daily expenses. It uses React JS for the frontend and Node.js with Express.js for the backend. Expense data is stored persistently in a local JSON file using the Node.js File System (`fs`) module instead of MongoDB.

## Tech Stack

- **Frontend:** React JS (Vite), Tailwind CSS
- **Backend:** Node.js, Express.js
- **Storage:** Node.js File System (`fs`) module (JSON file)

## Features

- Create new expenses
- View all expenses
- Update existing expenses
- Delete expenses
- Filter and manage expense records
- Persistent data storage using a local JSON file

## Run Locally

### 1. Clone the repository

1. git clone <your-repository

2. Set up the Backend

npm install
node index.js


The backend server will run at: http://localhost:5006

### 2. Set up the Frontend

Open a frontend integrated terminal:

npm install

npm run dev

Open the URL provided by Vite (usually http://localhost:5173).

**Note:** Keep the backend server running while using the frontend application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/expenses` | Get all expenses |
| GET | `/expenses/:id` | Get a single expense |
| POST | `/expenses` | Create a new expense |
| PATCH | `/expenses/:id` | Update an expense |
| DELETE | `/expenses/:id` | Delete an expense |

## Data Storage

- Expense records are stored in a local JSON file.
- The backend uses Node.js `fs` module for reading and writing expense data.
- The data directory and JSON file are automatically created by the backend if they do not exist.
- No MongoDB or Mongoose is required.

---

**Moneta** — Spend with intention.