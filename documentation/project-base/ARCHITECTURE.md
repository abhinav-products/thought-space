# Thought Space — Application Architecture

## 1. Overview

Thought Space follows a client-server architecture using the MERN stack.

The application consists of two independently developed applications:

- **Client:** React + TypeScript frontend.
- **Server:** Express + TypeScript backend.

MongoDB serves as the primary database.

The frontend communicates with the backend through REST APIs documented using OpenAPI.

## 2. High-Level Architecture

```text
                 USER
                   |
                   v
          REACT FRONTEND
          (Vite + TypeScript)
                   |
          +--------+--------+
          |                 |
          v                 v
     Redux Toolkit     TanStack Query
     Client State       Server State
                            |
                            v
                      Axios Client
                            |
                            v
                    REST API REQUEST
                            |
                            v
                  EXPRESS BACKEND
                  (Node + TypeScript)
                            |
                 +----------+----------+
                 |                     |
                 v                     v
             Middleware           Validation
                 |                     |
                 +----------+----------+
                            |
                            v
                        Controller
                            |
                            v
                         Service
                            |
                            v
                         Model
                            |
                            v
                        MongoDB
```

## 3. Frontend Architecture

The frontend follows a feature-based architecture.

Each feature contains its own components, API functions, hooks, validation schemas, and types.

### Main Layers

#### 3.1 App Layer

Responsible for application initialization.

Responsibilities:

- Global providers.
- Router configuration.
- Redux store configuration.
- Query client configuration.
- Application-level setup.

#### 3.2 Features Layer

Contains application-specific functionality.

Each feature should be independently organized.

Examples:

- Authentication.
- Blogs.
- Future features.

A feature should own its components, hooks, API integration, schemas, and types whenever possible.

#### 3.3 Shared Components

Contains reusable components used across multiple features.

Examples:

- Navigation.
- Application layouts.
- Reusable dialogs.
- Loading indicators.
- Empty states.

#### 3.4 Services Layer

Contains API client configuration and generated API services.

The generated OpenAPI client should be accessed through feature-level API modules or shared service wrappers.

## 4. Backend Architecture

The backend follows a modular, layered architecture.

Each business module maintains its own routes, controllers, services, models, validations, and types as needed.

### 4.1 Routes

Responsibilities:

- Define API endpoints.
- Connect endpoints to controllers.
- Apply appropriate middleware.

Routes should not contain business logic.

### 4.2 Middleware

Responsibilities:

- Authentication.
- Authorization.
- Request processing.
- Error handling.
- Not-found handling.

### 4.3 Validation

Responsibilities:

- Validate request bodies.
- Validate route parameters.
- Validate query parameters.
- Reject invalid input before business logic executes.

Zod will be used for validation.

### 4.4 Controllers

Responsibilities:

- Receive HTTP requests.
- Extract request information.
- Call appropriate services.
- Return HTTP responses.

Controllers should remain lightweight.

### 4.5 Services

Responsibilities:

- Implement business logic.
- Coordinate database operations.
- Enforce business rules.
- Handle feature-specific operations.

Business logic should primarily live in service modules.

### 4.6 Models

Responsibilities:

- Define MongoDB document structures.
- Define schema validation rules.
- Configure indexes.
- Define relationships and references.

Mongoose will manage database models.

## 5. Backend Request Lifecycle

Every API request should follow a consistent execution flow.

```text
Incoming Request
      |
      v
Express Router
      |
      v
Middleware
      |
      v
Request Validation
      |
      v
Controller
      |
      v
Service
      |
      v
Database Model
      |
      v
MongoDB
      |
      v
Service Response
      |
      v
Controller Response
      |
      v
Client
```

Errors should be passed to centralized error-handling middleware.

## 6. API Architecture

Thought Space will use RESTful APIs.

### API Prefix

All backend endpoints will use:

`/api`

### API Module Organization

API routes will be grouped by business feature.

Examples:

- `/api/auth`
- `/api/blogs`

Future modules should follow the same convention.

### API Contract

OpenAPI will serve as the formal API specification.

The frontend should consume generated API services instead of manually recreating backend request and response interfaces.

## 7. Authentication Architecture

Authentication will use JWT-based authentication.

### Initial Strategy

- Backend generates JWTs.
- Authentication tokens are stored in HttpOnly cookies.
- Backend middleware verifies incoming authentication.
- Frontend retrieves the authenticated user through an API endpoint.
- Redux stores the authenticated user's client-side information.
- TanStack Query manages the authentication API requests.

### Authentication Flow

```text
User Login
    |
    v
Frontend Login Form
    |
    v
Login API Request
    |
    v
Backend Validates Credentials
    |
    v
JWT Generated
    |
    v
HttpOnly Cookie Set
    |
    v
Frontend Retrieves User
    |
    v
Redux Authentication State Updated
    |
    v
Protected Application Access
```

### Authentication Initialization

On application startup:

1. Frontend checks the current authentication session using the backend.
2. Backend validates the authentication cookie.
3. Backend returns the authenticated user.
4. Redux authentication state is updated.
5. Protected routes become available.

If authentication is invalid or expired, the frontend should clear the authenticated state.

The initial release does not require a separate refresh-token mechanism.

## 8. State Management Architecture

### Server State

TanStack Query manages data obtained from backend APIs.

Examples:

- Blog listings.
- Individual blog details.
- User's blogs.
- Authentication API responses.

### Client State

Redux Toolkit manages client-side authentication state.

Examples:

- Authenticated user.
- Authentication status.
- Authentication initialization status.

Avoid storing duplicate API responses in Redux.

## 9. Database Architecture

MongoDB is the primary database.

Mongoose provides schema definitions, models, validation, and database interactions.

Feature modules should interact with the database through their respective models and services.

Database-related responsibilities should not be placed inside frontend components or controllers.

## 10. Error Handling Architecture

### Backend

Use centralized error handling.

The backend should:

- Handle known application errors.
- Handle validation errors.
- Handle authentication and authorization errors.
- Handle database errors.
- Return consistent error responses.
- Avoid exposing internal stack traces in production.

### Frontend

The frontend should:

- Display meaningful error messages.
- Handle API failures.
- Display form validation errors.
- Provide appropriate loading states.
- Handle authentication failures.
- Prevent unnecessary duplicate requests.

## 11. Security Architecture

Security responsibilities include:

- Password hashing.
- JWT signature verification.
- Secure authentication cookie configuration.
- Request validation.
- CORS restrictions.
- Helmet security headers.
- Ownership verification.
- Environment-based secrets.
- Protection against unauthorized resource access.

Security checks must be implemented on the backend. Frontend route protection is not a replacement for backend authorization.

## 12. Architecture Principles

- Maintain separation of concerns.
- Keep modules feature-oriented.
- Keep controllers lightweight.
- Keep business logic in services.
- Avoid unnecessary abstractions.
- Prefer reusable shared utilities.
- Keep frontend and backend independently maintainable.
- Use OpenAPI as the API contract.
- Design new features to integrate with the existing architecture.
- Avoid introducing complexity before it is required.

## 13. Future Extensibility

New features should be added as independent modules.

For example, future functionality may introduce:

- Comments module.
- Likes module.
- Bookmarks module.
- User profile module.
- Notifications module.

New features should reuse shared infrastructure without unnecessarily coupling themselves to existing modules.