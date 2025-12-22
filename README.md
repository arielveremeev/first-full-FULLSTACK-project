# Full-Stack User Management Application

A complete full-stack application with Angular frontend and Node.js/Express backend.

## Features

### Authentication
- **Admin Login**: Default admin user (username: `ariel`, password: `password`)
- **User Signup**: New users can register with username and password
- **Session Management**: Persistent login state

### User Management (CRUD)
- Create new users with form validation
- View all users in a table
- Edit existing users
- Delete users with confirmation
- Search/filter users by name, email, or phone

### Backend API
Three main entities with full CRUD operations:
- **Users** - User profile management
- **Permissions** - Permission definitions
- **User Permissions** - User-permission relationships

## Project Structure

```
first_project/
├── back/                    # Node.js Backend
│   ├── models/             # Data models
│   ├── controllers/        # Business logic
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   └── server.js          # Main server file
│
├── front/frontend/         # Angular Frontend
│   └── src/
│       └── app/
│           ├── components/ # UI components
│           ├── services/   # API & business services
│           ├── guards/     # Route guards
│           └── models/     # TypeScript interfaces
│
└── start.sh               # Startup script
```

## Quick Start

### Run Everything at Once
```bash
./start.sh
```

This will:
- Install dependencies (if needed)
- Start backend on `http://localhost:3000`
- Start frontend on `http://localhost:4200`

### Manual Start

**Backend:**
```bash
cd back
npm install
npm run dev
```

**Frontend (new terminal):**
```bash
cd front/frontend
npm install
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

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
- `GET /api/user-permissions/user/:userId` - Get permissions for user
- `POST /api/user-permissions` - Assign permission to user
- `PUT /api/user-permissions/:id` - Update user permission
- `DELETE /api/user-permissions/:id` - Remove user permission

## Login Credentials

**Admin Account:**
- Username: `ariel`
- Password: `password`

**New Users:**
- Can register via the signup button on login page
- All users are stored in backend memory
- Users are displayed in the table after login

## Technologies

### Backend
- Node.js
- Express.js
- UUID (for unique IDs)
- CORS (cross-origin requests)

### Frontend
- Angular 17+
- Standalone Components
- Reactive Forms
- HttpClient for API calls
- RxJS for reactive programming

## Development Notes

- Backend uses in-memory storage (data resets on restart)
- Frontend connects to backend API for all operations
- No database required - perfect for learning/testing
- All code comments have been removed for production readiness
