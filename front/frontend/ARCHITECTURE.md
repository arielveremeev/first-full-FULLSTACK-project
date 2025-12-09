# 📊 Application Architecture & Flow

## Component Hierarchy

```
App (Root Component)
├── NotificationComponent (Global)
└── RouterOutlet
    ├── LoginComponent (public)
    ├── UsersListComponent (protected)
    ├── UserFormComponent (protected)
    └── Route Guard: authGuard
```

## Application Flow Diagram

```
User Starts App
    ↓
[http://localhost:4200/]
    ↓
Routes to /login (default)
    ↓
┌─────────────────────────┐
│  LoginComponent         │
│ - Username input        │
│ - Password input        │
│ - Login button          │
└─────────────────────────┘
    ↓
isAuthenticated() ?
    ↓
    ├─ NO → Show error notification, stay on login
    │
    └─ YES → authService.login() + StorageService.setAuthSession()
         ↓
     Redirect to /users
         ↓
    ┌─────────────────────────┐
    │  UsersListComponent     │
    │ - User list table       │
    │ - Search functionality  │
    │ - Edit button           │
    │ - Delete button         │
    │ - Add new user button   │
    │ - Logout button         │
    └─────────────────────────┘
         ↓
    User Action?
         ├─ Edit User → Route to /user/:id
         │   ↓
         │   ┌──────────────────────────┐
         │   │  UserFormComponent       │
         │   │ - (Edit Mode)            │
         │   │ - Load user data         │
         │   │ - Form fields pre-filled │
         │   │ - Update button          │
         │   └──────────────────────────┘
         │       ↓
         │   StorageService.updateUser()
         │       ↓
         │   Notification: "User updated"
         │       ↓
         │   Back to /users
         │
         ├─ Add User → Route to /user/new
         │   ↓
         │   ┌──────────────────────────┐
         │   │  UserFormComponent       │
         │   │ - (Add Mode)             │
         │   │ - Empty form fields      │
         │   │ - Create button          │
         │   └──────────────────────────┘
         │       ↓
         │   StorageService.addUser()
         │       ↓
         │   Notification: "User created"
         │       ↓
         │   Back to /users
         │
         ├─ Delete User
         │   ↓
         │   Confirmation dialog
         │       ↓
         │   User confirms?
         │       ├─ NO → Cancel
         │       └─ YES →
         │           ↓
         │           StorageService.deleteUser()
         │           ↓
         │           Notification: "User deleted"
         │           ↓
         │           Refresh users list
         │
         ├─ Search Users
         │   ↓
         │   Filter users by search term
         │   (name, email, phone)
         │   ↓
         │   Display filtered results
         │
         └─ Logout
             ↓
             AuthService.logout()
             ↓
             StorageService.clearAuthSession()
             ↓
             Notification: "Logged out"
             ↓
             Redirect to /login
```

## Service Architecture

```
┌──────────────────────────────────┐
│   Angular Dependency Injection   │
│      (providedIn: 'root')        │
└──────────────────────────────────┘
              ↓
    ┌─────────┴─────────┬─────────────┐
    ↓                   ↓             ↓
┌─────────────┐  ┌─────────────┐  ┌──────────────┐
│AuthService  │  │StorageService   NotificationServ
│             │  │             │  │              │
│ - login()   │  │ - getUsers()│  │ - show()     │
│ - logout()  │  │ - addUser() │  │ - success()  │
│ - isLoggedIn│  │ - updateUser   │ - error()    │
│ - isAuth$   │  │ - deleteUser   │ - warning()  │
│ - currentU$│  │ - setSession    │ - info()     │
└─────────────┘  │ - getSession    │ - clear()    │
    Uses:        │ - clearSession  └──────────────┘
  localStorage   │ - isLoggedIn()  Uses:
  BehaviorSub    │               Subjects
  Subjects       └────────────────  Observables
                 Uses:
                localStorage
                Direct methods
```

## Data Flow

```
┌────────────────────────────────────────────────────────┐
│              Browser localStorage                      │
├────────────────────────────────────────────────────────┤
│  app_users:                    app_auth_session:       │
│  [User, User, User, ...]       {username, loginTime}   │
└────────────────────────────────────────────────────────┘
                    ↑                    ↑
                    │                    │
              ┌─────────────────────────────────┐
              │     StorageService              │
              │  - Manages all CRUD ops         │
              │  - JSON serialize/deserialize   │
              │  - Session management          │
              └─────────────────────────────────┘
                    ↑
        ┌───────────┼───────────┐
        ↓           ↓           ↓
    Components  Services  Observable Streams
        ↓           ↓           ↓
  UsersListComponent←authService.isLoggedIn$
      ↓
  UserFormComponent←notificationService.notification$
```

## Route Protection Flow

```
User navigates to /users
    ↓
authGuard checks
    ↓
authService.isAuthenticated()?
    ↓
    ├─ YES → Allow navigation to UsersListComponent
    │
    └─ NO → router.navigate(['/login'])
             (Redirect to login)
```

## Component Communication

```
Components communicate through:

1. LoginComponent
   ├─ Injects: AuthService, NotificationService, Router
   └─ Actions: login() → triggers AuthService.login()

2. UsersListComponent
   ├─ Injects: StorageService, AuthService, NotificationService
   └─ Actions: edit/delete/add → triggers StorageService methods
                               → shows notifications

3. UserFormComponent
   ├─ Injects: StorageService, NotificationService, Router
   └─ Actions: save() → triggers StorageService.add/update()
                      → shows notifications
                      → navigates back

4. NotificationComponent
   ├─ Subscribes to: NotificationService.notification$
   └─ Displays: Toast notifications globally
```

## Observable Subscriptions

```
Component Subscriptions:

UsersListComponent
  └─ StorageService → List of users (direct method call)

LoginComponent
  └─ AuthService.isLoggedIn$ → Check if logged in

NotificationComponent
  ├─ NotificationService.notification$ → Show notification
  └─ NotificationService.remove$ → Remove notification

AuthService (internal)
  └─ StorageService → Check session on init
```

## State Management (localStorage)

```
Initial State (First Load):
  app_users: [
    { id: '1', firstName: 'John', ... },
    { id: '2', firstName: 'Jane', ... },
    { id: '3', firstName: 'Michael', ... }
  ]

Active Session:
  app_auth_session: {
    username: 'admin',
    loginTime: '2024-12-01T...',
    isLoggedIn: true
  }

After Operations:
  ↓ (Data persists in localStorage)
  ↓ (Page reload = data still available)
  ↓ (Session restored on app start)
```

## Error Handling Flow

```
Form Validation
    ↓
Invalid?
    ├─ YES → Show validation error in form
    │        Return (don't submit)
    │
    └─ NO → Proceed to submit
             ↓
        Operation (API call simulation)
             ↓
        Success?
             ├─ YES → Show success notification
             │        Update UI
             │        Navigate away (if needed)
             │
             └─ NO → Show error notification
                    Keep user on page
                    Allow retry
```

## Authentication State Management

```
No Session
    ↓
User logs in
    ↓
AuthService.login() called
    ├─ Validates credentials
    ├─ Updates isLoggedInSubject → true
    ├─ Updates currentUserSubject → username
    └─ Calls StorageService.setAuthSession()
       ↓
Session established in localStorage
       ↓
authGuard allows navigation to /users
       ↓
User accesses protected routes
       ↓
User logs out
    ├─ AuthService.logout() called
    ├─ Updates isLoggedInSubject → false
    ├─ Updates currentUserSubject → null
    └─ Calls StorageService.clearAuthSession()
       ↓
Session cleared from localStorage
       ↓
authGuard redirects to /login
```

---

This architecture demonstrates professional Angular application structure with proper separation of concerns, reactive programming patterns, and best practices.
