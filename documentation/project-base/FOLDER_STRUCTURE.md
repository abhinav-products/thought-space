# Thought Space — Folder Structure

## 1. Overview

Thought Space uses a monorepo-style project structure with separate frontend and backend applications.

The architecture follows a feature-based organization to keep related functionality together and make the codebase easier to maintain.

## 2. Root Directory

```text
thought-space/
│
├── client/
├── server/
├── documentation/
│   ├── project-base/
│   └── prd/
│
├── .gitignore
├── .prettierrc
├── .prettierignore
├── package.json
└── README.md
```

### Root Directory Responsibilities

| Directory / File | Responsibility |
|---|---|
| `client/` | Frontend application |
| `server/` | Backend application |
| `documentation/` | Project documentation |
| `.gitignore` | Git ignore rules |
| `.prettierrc` | Formatting configuration |
| `.prettierignore` | Files excluded from formatting |
| `package.json` | Root scripts and workspace configuration, if needed |
| `README.md` | Main project documentation |

## 3. Frontend Folder Structure

```text
client/
│
├── public/
│
├── src/
│   │
│   ├── app/
│   │   ├── providers/
│   │   │   ├── AppProviders.tsx
│   │   │   ├── QueryProvider.tsx
│   │   │   ├── ReduxProvider.tsx
│   │   │   └── ThemeProvider.tsx
│   │   │
│   │   ├── router/
│   │   │   ├── index.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── GuestRoute.tsx
│   │   │
│   │   └── store/
│   │       ├── index.ts
│   │       └── slices/
│   │           └── auth.slice.ts
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── shared/
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── pages/
│   │   │   ├── schemas/
│   │   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   └── blogs/
│   │       ├── api/
│   │       ├── components/
│   │       ├── hooks/
│   │       ├── pages/
│   │       ├── schemas/
│   │       ├── types/
│   │       └── index.ts
│   │
│   ├── hooks/
│   ├── lib/
│   │   ├── axios.ts
│   │   └── utils.ts
│   │
│   ├── services/
│   │   └── generated/
│   │
│   ├── types/
│   ├── utils/
│   ├── assets/
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── components.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .env.example
```

## 4. Frontend Directory Responsibilities

### `app/`

Contains application-level configuration.

#### `providers/`

Contains global providers.

Examples:

- Query provider.
- Redux provider.
- Theme provider.
- Combined application providers.

#### `router/`

Contains route definitions and route guards.

#### `store/`

Contains Redux store configuration and client-state slices.

### `components/`

Contains reusable application-wide components.

#### `ui/`

Contains shadcn/ui components.

These components should be installed and customized through the shadcn/ui workflow.

#### `layout/`

Contains reusable application layouts.

Examples:

- Public layout.
- Dashboard layout.
- Authentication layout.

#### `shared/`

Contains reusable components that are not specific to one feature.

Examples:

- Loading indicators.
- Empty states.
- Confirmation dialogs.
- Error displays.

### `features/`

Contains feature-specific functionality.

Each feature should manage its own implementation.

#### `api/`

Contains API functions and feature-specific API wrappers.

#### `components/`

Contains components used only within that feature.

#### `hooks/`

Contains feature-specific React hooks.

#### `pages/`

Contains route-level page components.

#### `schemas/`

Contains Zod validation schemas.

#### `types/`

Contains feature-specific TypeScript types.

#### `index.ts`

Provides controlled exports from the feature.

### `hooks/`

Contains shared custom React hooks.

### `lib/`

Contains third-party library configurations and reusable library utilities.

### `services/`

Contains shared service integrations.

#### `generated/`

Contains generated OpenAPI API client files.

Generated files should not be manually modified.

### `types/`

Contains shared application-wide TypeScript types.

### `utils/`

Contains shared utility functions.

### `assets/`

Contains static frontend assets.

## 5. Backend Folder Structure

```text
server/
│
├── src/
│   │
│   ├── config/
│   │   ├── database.ts
│   │   ├── env.ts
│   │   └── swagger.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.route.ts
│   │   │   ├── auth.validation.ts
│   │   │   └── auth.types.ts
│   │   │
│   │   ├── user/
│   │   │   ├── user.model.ts
│   │   │   ├── user.service.ts
│   │   │   └── user.types.ts
│   │   │
│   │   └── blog/
│   │       ├── blog.model.ts
│   │       ├── blog.controller.ts
│   │       ├── blog.service.ts
│   │       ├── blog.route.ts
│   │       ├── blog.validation.ts
│   │       └── blog.types.ts
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── not-found.middleware.ts
│   │
│   ├── shared/
│   │   ├── constants/
│   │   ├── errors/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── app.ts
│   └── server.ts
│
├── openapi/
│   └── openapi.yaml
│
├── package.json
├── tsconfig.json
└── .env.example
```

## 6. Backend Directory Responsibilities

### `config/`

Contains application configuration.

- `database.ts`: MongoDB connection.
- `env.ts`: Environment variable validation.
- `swagger.ts`: OpenAPI documentation setup.

### `modules/`

Contains independent business modules.

#### `auth/`

Handles authentication functionality.

- `auth.controller.ts`: Authentication HTTP handlers.
- `auth.service.ts`: Authentication business logic.
- `auth.route.ts`: Authentication routes.
- `auth.validation.ts`: Authentication request schemas.
- `auth.types.ts`: Authentication-specific types.

#### `user/`

Handles user-related database operations and business logic.

- `user.model.ts`: User Mongoose model.
- `user.service.ts`: User-related operations.
- `user.types.ts`: User-related types.

#### `blog/`

Handles blogging functionality.

- `blog.model.ts`: Blog Mongoose model.
- `blog.controller.ts`: Blog HTTP handlers.
- `blog.service.ts`: Blog business logic.
- `blog.route.ts`: Blog routes.
- `blog.validation.ts`: Blog request schemas.
- `blog.types.ts`: Blog-specific types.

### `middleware/`

Contains application-wide Express middleware.

Examples:

- Authentication.
- Error handling.
- Not-found handling.

### `shared/`

Contains utilities shared across backend modules.

#### `constants/`

Application-wide constants.

#### `errors/`

Custom application error classes.

#### `types/`

Shared backend TypeScript types.

#### `utils/`

Reusable backend helper functions.

### Application Entry Files

#### `app.ts`

Responsible for:

- Creating the Express application.
- Registering middleware.
- Registering API routes.
- Configuring documentation.
- Registering error handling.

#### `server.ts`

Responsible for:

- Starting the server.
- Connecting to MongoDB.
- Handling startup and shutdown.

### `openapi/`

Contains the API specification.

The OpenAPI document is the contract used to generate the frontend API client.

## 7. Documentation Structure

```text
documentation/
│
├── project-base/
│   ├── PROJECT_OVERVIEW.md
│   ├── TECH_STACK.md
│   ├── ARCHITECTURE.md
│   ├── FOLDER_STRUCTURE.md
│   ├── DEVELOPMENT_GUIDELINES.md
│   └── DEVELOPMENT_SETUP.md
│
└── prd/
    └── PRD-v1.0.0.md
```

## 8. Folder Organization Principles

1. Organize frontend code by feature.
2. Organize backend code by business module.
3. Keep shared code separate from feature-specific code.
4. Avoid unnecessary deeply nested directories.
5. Keep components close to the features that use them.
6. Keep generated files separate from manually maintained files.
7. Avoid creating directories before they are required.
8. Do not place business logic inside UI components.
9. Do not place database logic inside controllers.
10. Maintain consistent naming conventions.

## 9. Future Feature Organization

When new features are introduced, they should follow the existing organizational pattern.

Example frontend:

```text
features/
├── auth/
├── blogs/
├── comments/
├── bookmarks/
└── profiles/
```

Example backend:

```text
modules/
├── auth/
├── user/
├── blog/
├── comment/
├── bookmark/
└── profile/
```

Only introduce these directories when the corresponding functionality is actually being developed.

## 10. Structure Maintenance

The folder structure is an architectural reference, not a requirement to create every file immediately.

Directories and files should be introduced incrementally as development progresses.

Update this document whenever meaningful structural changes are made.