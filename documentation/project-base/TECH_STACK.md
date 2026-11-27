# Thought Space — Technology Stack

## 1. Overview

Thought Space uses the MERN stack with TypeScript across both frontend and backend applications.

The technology stack is selected to support modular development, type safety, reusable components, efficient server-state management, and future extensibility.

## 2. Frontend Technologies

| Technology | Purpose |
|---|---|
| React | Building user interfaces |
| TypeScript | Static typing and maintainability |
| Vite | Development server and build tooling |
| React Router | Client-side routing |
| Tailwind CSS | Utility-first styling |
| shadcn/ui | Reusable and customizable UI components |
| TanStack Query | Server-state management |
| Redux Toolkit | Client-side authentication state |
| Axios | HTTP communication |
| React Hook Form | Form management |
| Zod | Schema validation |
| Lucide React | Icon library |
| Sonner | Toast notifications |

### Frontend Responsibilities

- Render application interfaces.
- Handle user interactions.
- Manage client-side routing.
- Communicate with backend APIs.
- Manage server state through TanStack Query.
- Manage authentication-related client state through Redux Toolkit.
- Validate forms.
- Maintain reusable and consistent UI components.

## 3. Backend Technologies

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend application framework |
| TypeScript | Static typing |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| Zod | Request and environment validation |
| JSON Web Token (JWT) | Authentication token generation and verification |
| bcrypt | Password hashing |
| Helmet | HTTP security headers |
| CORS | Cross-origin resource configuration |
| cookie-parser | Cookie parsing |
| Pino | Application logging |

### Backend Responsibilities

- Expose REST APIs.
- Handle application business logic.
- Validate incoming requests.
- Manage database operations.
- Handle authentication and authorization.
- Enforce application security.
- Provide consistent API responses.
- Handle errors centrally.

## 4. API and Documentation Technologies

| Technology | Purpose |
|---|---|
| OpenAPI | API specification |
| Swagger UI / Scalar | Interactive API documentation |
| OpenAPI TypeScript Code Generator | Generate typed frontend API clients |

### API Development Approach

OpenAPI will act as the API contract between the frontend and backend.

The backend API specifications will define:

- Endpoints.
- HTTP methods.
- Request parameters.
- Request body schemas.
- Response schemas.
- Authentication requirements.
- HTTP status codes.

The frontend API client will be generated from the OpenAPI specification to minimize manually maintained API types.

## 5. State Management

Thought Space will use two separate state management solutions.

### TanStack Query — Server State

Used for:

- API queries.
- API mutations.
- Server data caching.
- Query invalidation.
- Loading and error states.
- Background data synchronization.

### Redux Toolkit — Client State

Used primarily for:

- Authenticated user information.
- Authentication-related client state.
- Authentication initialization status, where appropriate.

**Rule:** Do not duplicate server data in Redux. API responses should remain managed by TanStack Query.

## 6. Form Management and Validation

### React Hook Form

Used for:

- Managing form inputs.
- Handling form submissions.
- Tracking validation states.
- Managing form errors.

### Zod

Used for:

- Frontend form validation.
- Backend request validation.
- Environment variable validation.

Frontend and backend schemas should be maintained according to their respective responsibilities.

## 7. Styling and UI

### Tailwind CSS

Used for utility-based styling and responsive layouts.

### shadcn/ui

Used for reusable UI components that can be customized within the project.

### Lucide React

Used for consistent iconography.

### Sonner

Used for displaying application notifications and feedback.

## 8. Development Tools

| Tool | Purpose |
|---|---|
| Git | Version control |
| GitHub | Repository hosting and collaboration |
| npm | Package management |
| ESLint | Code quality |
| Prettier | Code formatting |
| Postman / Bruno | API testing |
| VS Code | Development environment |

## 9. Testing Tools

Testing tools can be introduced according to project requirements.

Recommended options:

| Tool | Purpose |
|---|---|
| Vitest | Unit and integration testing |
| React Testing Library | Frontend component testing |
| Supertest | Backend API testing |
| Playwright | End-to-end testing |

## 10. Technology Selection Principles

- Prefer stable and well-maintained dependencies.
- Avoid unnecessary libraries.
- Use TypeScript consistently.
- Keep frontend and backend responsibilities separate.
- Avoid duplicating functionality across libraries.
- Introduce new dependencies only when they provide meaningful value.
- Keep dependencies updated carefully.

## 11. Stack Summary

| Layer | Technology |
|---|---|
| Frontend | React + Vite + TypeScript |
| Backend | Node.js + Express + TypeScript |
| Database | MongoDB |
| ODM | Mongoose |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Routing | React Router |
| Server State | TanStack Query |
| Client State | Redux Toolkit |
| Forms | React Hook Form |
| Validation | Zod |
| HTTP Client | Axios |
| Authentication | JWT + bcrypt |
| API Specification | OpenAPI |
| API Documentation | Swagger UI / Scalar |
| Logging | Pino |
| Version Control | Git + GitHub |