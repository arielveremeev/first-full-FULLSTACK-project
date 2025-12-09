# User Management System - Frontend

A professional Angular-based user management application with authentication, built following intermediate Angular best practices and design patterns.

## 🎯 Project Overview

This application provides a complete user management system with the following features:

### Key Features
- **Authentication System** - Login screen with username/password validation
- **User List Management** - View all users with search and filter capabilities
- **Add/Edit Users** - Create new users or modify existing user information
- **Data Persistence** - All data stored in browser's localStorage with JSON serialization
- **Notification System** - Real-time toast notifications for user feedback
- **Route Protection** - Auth guard prevents unauthorized access to protected pages

## 🏗️ Architecture & Structure

### Models & Interfaces (`src/app/models/`)
- `user.model.ts` - Defines User interface with properties: id, firstName, lastName, email, phone, createdAt

### Services (`src/app/services/`)

#### 1. **StorageService** - Data Management
- Initializes localStorage with sample user data
- Methods: `getUsers()`, `addUser()`, `updateUser()`, `deleteUser()`
- Manages auth sessions: `setAuthSession()`, `getAuthSession()`, `isUserLoggedIn()`

#### 2. **AuthService** - Authentication & Session
- Implements subscriber-publisher pattern using RxJS BehaviorSubjects
- Manages login state and current user information
- Provides observables: `isLoggedIn$` and `currentUser$`
- Validates credentials (demo: any 3+ char username with password "password")

#### 3. **NotificationService** - User Feedback
- Publisher-Subscriber pattern for notifications
- Supports multiple notification types: success, error, warning, info
- Auto-dismiss functionality with customizable duration
- Provides methods: `show()`, `success()`, `error()`, `warning()`, `info()`

### Guards (`src/app/guards/`)
- `auth.guard.ts` - Functional route guard protecting authenticated routes
- Redirects unauthorized users to login page

### Components (`src/app/components/`)

#### 1. **LoginComponent**
- **Type**: Standalone component
- **Dependencies**: CommonModule, ReactiveFormsModule, AuthService, NotificationService, Router
- **Features**:
  - Form validation with error messages
  - Password visibility toggle
  - Demo credentials display
  - Loading state during authentication
  - Auto-redirect if already logged in

#### 2. **UsersListComponent**
- **Type**: Standalone component
- **Dependencies**: CommonModule, FormsModule, StorageService, AuthService
- **Features**:
  - Table display of all users with sorting capability
  - Real-time search filtering by name, email, or phone
  - Edit and Delete actions per user
  - Logout functionality
  - Loading and empty states

#### 3. **UserFormComponent**
- **Type**: Standalone component
- **Dependencies**: CommonModule, ReactiveFormsModule, StorageService, NotificationService
- **Features**:
  - Add new user functionality
  - Edit existing user functionality
  - Form validation with specific error messages
  - Phone number pattern validation (XXX-XXXX format)
  - Back navigation
  - Loading state during save

#### 4. **NotificationComponent**
- **Type**: Standalone component
- **Features**:
  - Fixed position toast notifications
  - Auto-dismiss with animation
  - Manual close button
  - Type-based styling (success, error, warning, info)
  - Subscribes to notification service events

### Routing (`src/app/app.routes.ts`)
```
/ → /login (redirect)
/login → LoginComponent
/users → UsersListComponent (protected)
/user/:id → UserFormComponent (protected, edit mode)
/user/new → UserFormComponent (protected, add mode)
** → /login (wildcard)
```

## �� Technology Stack

### Angular Version: 20.3.x
- **@angular/core** - Core framework
- **@angular/forms** - Reactive Forms for validation
- **@angular/router** - Client-side routing
- **@angular/common** - Common directives
- **RxJS** - Reactive programming library

### Key Libraries
- TypeScript 5.9
- Bootstrap (via custom CSS) - Professional styling

## 💾 Data Persistence

### localStorage Structure
- **app_users** - JSON array of User objects
- **app_auth_session** - Current authentication session info

### Sample Initial Data
3 demo users pre-loaded on first launch:
```
- John Doe (john.doe@example.com)
- Jane Smith (jane.smith@example.com)
- Michael Johnson (michael.johnson@example.com)
```

## 🎨 UI/UX Design

### Design Principles
- Professional gradient color scheme (purple to violet)
- Responsive mobile-first design
- Clear visual hierarchy
- Accessible form controls with labels
- Smooth animations and transitions

### Key UI Components
- Login form with professional styling
- Data table with hover effects
- Modal-like form dialogs
- Toast notification system
- Loading states and spinners

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Angular CLI 20.x

### Installation & Running
```bash
# Install dependencies
npm install

# Start development server
npm start
# or
ng serve

# Open browser to http://localhost:4200/
```

### Demo Credentials
- Username: admin, demo, or any 3+ character string
- Password: password

## 🏆 Learning Concepts Demonstrated

### Intermediate Angular Concepts
✅ Standalone Components
✅ Reactive Forms with validation
✅ RxJS Observables and BehaviorSubjects
✅ Services with Dependency Injection
✅ Route Guards for access control
✅ Parent-Child component communication (via services)
✅ Two-way data binding with ngModel
✅ *ngFor, *ngIf directives
✅ Form control access and error handling
✅ Component lifecycle hooks (OnInit, OnDestroy)
✅ Unsubscribe pattern with takeUntil
✅ Observable subscriptions

### Design Patterns
✅ Publisher-Subscriber pattern (NotificationService)
✅ Singleton pattern (Services via providedIn: 'root')
✅ Factory pattern (Component creation)
✅ Repository pattern (StorageService)
✅ Guard pattern (AuthGuard)

## 📝 Code Quality Features

### Best Practices Implemented
- Type safety with TypeScript interfaces
- Proper error handling
- Input validation on forms
- Clean code organization with feature folders
- Separation of concerns (models, services, components, guards)
- No hardcoded strings (using constants where appropriate)
- Proper resource cleanup (unsubscribe from observables)
- Accessibility considerations
- Responsive design

## 🔐 Security Notes

*Note: This is a demo application. In production, implement:*
- Backend API authentication
- JWT token management
- Secure password hashing
- HTTPS only transmission
- CSRF protection
- Input sanitization
- XSS protection

## 📄 File Structure
```
src/app/
├── models/
│   └── user.model.ts
├── services/
│   ├── auth.service.ts
│   ├── storage.service.ts
│   └── notification.service.ts
├── guards/
│   └── auth.guard.ts
├── components/
│   ├── login/
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.css
│   ├── users-list/
│   │   ├── users-list.component.ts
│   │   ├── users-list.component.html
│   │   └── users-list.component.css
│   ├── user-form/
│   │   ├── user-form.component.ts
│   │   ├── user-form.component.html
│   │   └── user-form.component.css
│   └── notification/
│       ├── notification.component.ts
│       ├── notification.component.html
│       └── notification.component.css
├── app.ts
├── app.routes.ts
└── app.config.ts
```

## 🧪 Testing the Application

### Manual Testing Steps

1. **Login Screen**
   - Navigate to http://localhost:4200/
   - Should redirect to /login
   - Try invalid credentials - should show error notification
   - Login with: username "admin", password "password"

2. **Users List**
   - After login, view all users in table format
   - Try search functionality (search by name, email, phone)
   - Click Edit button to modify a user
   - Click Delete button with confirmation

3. **Add/Edit User**
   - Click "+ Add New User" button
   - Fill form with validation
   - Test phone format validation (XXX-XXXX)
   - Edit existing user
   - Verify changes persist in localStorage

4. **Notifications**
   - All actions should trigger appropriate notifications
   - Notifications auto-dismiss after 3 seconds
   - Can manually close notifications

5. **Route Protection**
   - Try accessing /users without logging in
   - Should redirect to /login
   - After logout, protected routes become inaccessible

## 📚 Additional Resources

- [Angular Documentation](https://angular.dev)
- [RxJS Documentation](https://rxjs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 👨‍💻 Author Notes

This application demonstrates professional Angular development practices suitable for production environments. The code is intentionally written to be readable, maintainable, and educational, showcasing proper software engineering principles.

---

**Development Server**: http://localhost:4200/
**Angular Version**: 20.3.x
**Created**: December 2024
