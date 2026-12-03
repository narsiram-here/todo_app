# Todo Backend API

[![License: ISC](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)
[![Build status](https://img.shields.io/badge/build-TODO-lightgrey.svg)]()
[![Primary language](https://img.shields.io/badge/language-JavaScript-yellow.svg)]()

## Description

A REST API for user authentication and personal todo management. It uses JWTs to protect todo routes and MongoDB to store user and todo data.

## Features

- User signup and login with email and password
- JWT-protected todo routes
- Create and list a user's todos
- Todo fields for title, caption, category, priority, due date, and completion status
- A delete route is registered; its handler needs fixing before use

## Tech Stack

- JavaScript (CommonJS)
- Node.js and Express
- MongoDB with Mongoose
- JSON Web Tokens (`jsonwebtoken`)
- `bcryptjs` for password hashing

## Prerequisites

- Node.js and npm — **[TODO: specify supported versions]**
- A MongoDB database — **[TODO: add setup instructions if needed]**

## Installation

1. Open a terminal in the backend project directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project directory:

   ```env
   PORT=5000
   JWT_SECRET=your-secure-secret
   MONGO_DB=your-mongodb-connection-string
   ```

## Usage

Start the development server:

```bash
npm run dev
```

Or start it normally:

```bash
npm start
```

The server uses port `5000` by default, or the value of `PORT`.

### Authentication endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/signup` | Register a user and receive a JWT |
| `POST` | `/login` | Log in and receive a JWT |

Example signup request:

```bash
curl -X POST http://localhost:5000/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Sam","email":"sam@example.com","password":"your-password"}'
```

### Todo endpoints

Todo endpoints require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/todos` | List the authenticated user's todos |
| `POST` | `/todos` | Create a todo |
| `DELETE` | `/todos/:id` | **[TODO: fix the current handler before use]** |

Example create request:

```bash
curl -X POST http://localhost:5000/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"title":"Example task","priority":"Medium","completed":false}'
```

**[TODO: Document the update endpoint after it is implemented.]**

## Contributing

Create a branch, make a focused change, and open a pull request with a clear description. **[TODO: add project-specific contribution and test instructions.]**

## License

ISC, as specified in `package.json`. **[TODO: add a `LICENSE` file if one is not already present.]**
