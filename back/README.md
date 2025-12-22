# Backend API - User Management System

## Overview
This is a Node.js/Express backend API with MySQL database for managing users, permissions, and user permissions.

## Database Setup

### Prerequisites
- MySQL or MariaDB installed and running

### Setup Steps

1. **Run the database setup script:**
```bash
cd back
./setup-db.sh
```

2. **Configure environment variables:**
```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=user_management
PORT=3000
```

## Project Structure
```
back/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── models/                # Data models
│   ├── user.model.js
│   ├── permission.model.js
│   └── userPermission.model.js
├── controllers/           # Business logic
│   ├── user.controller.js
│   ├── permission.controller.js
│   └── userPermission.controller.js
├── routes/                # API routes
│   ├── user.routes.js
│   ├── permission.routes.js
│   └── userPermission.routes.js
└── middleware/            # Custom middleware
    ├── errorHandler.js
    ├── logger.js
    └── validation.js
```

## Installation

1. Navigate to the back directory:
```bash
cd back
```

2. Install dependencies:
```bash
npm install
```

## Running the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:3000` by default.

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Permissions
- `GET /api/permissions` - Get all permissions
- `GET /api/permissions/:id` - Get permission by ID
- `POST /api/permissions` - Create new permission
- `PUT /api/permissions/:id` - Update permission
- `DELETE /api/permissions/:id` - Delete permission

### User Permissions
- `GET /api/user-permissions` - Get all user permissions
- `GET /api/user-permissions/:id` - Get user permission by ID
- `GET /api/user-permissions/user/:userId` - Get all permissions for a user
- `POST /api/user-permissions` - Create new user permission
- `PUT /api/user-permissions/:id` - Update user permission
- `DELETE /api/user-permissions/:id` - Delete user permission

## Request Examples

### Create User
```bash
POST /api/users
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "123-456-7890"
}
```

### Create Permission
```bash
POST /api/permissions
Content-Type: application/json

{
  "name": "admin",
  "description": "Administrator access"
}
```

### Create User Permission
```bash
POST /api/user-permissions
Content-Type: application/json

{
  "userId": "user-uuid-here",
  "permissionId": "permission-uuid-here"
}
```

## Response Format

Success response:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

Error response:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Technologies Used
- Node.js
- Express.js
- UUID for unique IDs
- CORS for cross-origin requests
- Body-parser for parsing requests

## Notes
- Data is stored in memory (will reset when server restarts)
- All entities use UUID for IDs
- CORS is enabled for all origins
- Request logging is enabled for all endpoints
