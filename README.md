# Express Task API

A simple CRUD REST API built with Express.js to manage tasks. Built as a learning project while going from JavaScript/Node.js fundamentals into backend API development.

## Features

- Full CRUD operations (Create, Read, Update, Delete) for tasks
- Search tasks by title using query parameters
- Custom reusable middleware for request validation
  - Strict validation for creating tasks (POST)
  - Lenient validation for partial updates (PUT)
- Centralized error handling with async/await + try/catch
- Custom request logging middleware
- Environment variable configuration using dotenv
- 404 handling for unknown routes

## Tech Stack

- Node.js
- Express.js
- dotenv

## Getting Started

### Installation

\`\`\`bash
git clone https://github.com/Mehak3o3oo3/express-task-api.git
cd express-task-api
npm install
\`\`\`

### Environment Setup

Create a `.env` file in the root directory:

\`\`\`
PORT=9000
\`\`\`

### Run the server

\`\`\`bash
node index.js
\`\`\`

Server will start on `http://localhost:9000`

## API Routes

| Method | Route              | Description                  |
|--------|---------------------|-------------------------------|
| GET    | /api/tasks          | Get all tasks                |
| GET    | /api/tasks?search=  | Search tasks by title         |
| GET    | /api/tasks/:id       | Get a single task by ID      |
| POST   | /api/tasks           | Create a new task            |
| PUT    | /api/tasks/:id       | Update a task (partial update supported) |
| DELETE | /api/tasks/:id       | Delete a task                |

## Request Body Example (POST)

\`\`\`json
{
  "title": "Learn MongoDB",
  "completed": false
}
\`\`\`

## Status

This project is a work in progress, built step by step while learning backend development. Next planned addition: MongoDB integration for persistent data storage.
