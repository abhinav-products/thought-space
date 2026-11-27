# Thought Space — Development Guidelines

## 1. Purpose

This document defines the coding standards, development practices, naming conventions, and architectural rules followed throughout Thought Space.

All contributors should follow these guidelines to maintain consistency and code quality.

## 2. General Development Principles

- Write readable and maintainable code.
- Prefer simple solutions over unnecessary abstractions.
- Use TypeScript throughout the application.
- Follow feature-based organization.
- Keep responsibilities separated.
- Avoid unnecessary code duplication.
- Reuse existing utilities and components where appropriate.
- Validate user input on the backend.
- Handle errors consistently.
- Keep dependencies minimal.
- Implement only what is required for the current release.

## 3. Naming Conventions

### Files and Directories

| Item | Convention | Example |
|---|---|---|
| Directories | lowercase | `features/` |
| React components | PascalCase | `BlogCard.tsx` |
| React pages | PascalCase | `BlogDetailsPage.tsx` |
| Custom hooks | camelCase with `use` prefix | `useBlogs.ts` |
| Utility files | camelCase | `formatDate.ts` |
| Backend controllers | kebab or feature-based lowercase | `blog.controller.ts` |
| Backend services | kebab or feature-based lowercase | `blog.service.ts` |
| Models | kebab or feature-based lowercase | `blog.model.ts` |
| Validation files | kebab or feature-based lowercase | `blog.validation.ts` |
| Redux slices | feature-based lowercase | `auth.slice.ts` |
| TypeScript types | camelCase filenames | `blog.types.ts` |

Use the existing project folder conventions consistently.

### Variables and Functions

Use `camelCase`.

Examples:

```ts
const userName = "Abhinav";

function getUserProfile() {
  // Implementation
}
```

### Components and Types

Use `PascalCase`.

Examples:

```ts
function BlogCard() {
  // Component
}

interface Blog {
  id: string;
  title: string;
}
```

### Constants

Use `UPPER_SNAKE_CASE` for application-wide constants.

```ts
const API_BASE_URL = "/api";
const DEFAULT_PAGE_SIZE = 10;
```

### Boolean Variables

Use meaningful boolean prefixes.

Examples:

```ts
const isLoading = false;
const hasPermission = true;
const shouldRedirect = false;
```

## 4. TypeScript Guidelines

- Avoid using `any`.
- Prefer explicit types for function parameters and return values when useful.
- Use interfaces for object contracts where appropriate.
- Use type aliases for unions and composed types.
- Avoid unnecessary type assertions.
- Use `unknown` when handling values of uncertain types.
- Prefer strict TypeScript configuration.
- Keep types close to the feature that uses them.
- Share types only when they genuinely belong to multiple modules.

## 5. Frontend Development Guidelines

### Component Structure

- Keep components focused on a single responsibility.
- Extract reusable UI into separate components.
- Avoid unnecessarily large components.
- Keep feature-specific components inside their respective feature directories.
- Use shared components only when they have multiple consumers.

### React Guidelines

- Prefer functional components.
- Use React hooks appropriately.
- Avoid unnecessary state.
- Avoid unnecessary effects.
- Keep business logic out of presentation components.
- Avoid prop drilling when an appropriate shared state mechanism is available.

### State Management Rules

#### TanStack Query

Use for:

- Fetching API data.
- Managing mutations.
- Caching server responses.
- Invalidating queries.
- Managing asynchronous server state.

Do not manually duplicate API data in Redux.

#### Redux Toolkit

Use for:

- Authenticated user information.
- Authentication-related client state.
- Other genuinely global client-side state when needed.

Do not use Redux for every component's local state.

#### Local Component State

Use React state for temporary, component-specific UI state.

Examples:

- Dialog visibility.
- Dropdown visibility.
- Temporary form interactions.

### Forms

- Use React Hook Form for form management.
- Use Zod for validation.
- Keep validation schemas organized.
- Display meaningful validation messages.
- Handle submission errors properly.

### UI Development

- Use shadcn/ui for reusable interface components.
- Use Tailwind CSS for styling.
- Use Lucide React for icons.
- Use Sonner for toast notifications.
- Maintain consistent spacing and typography.
- Ensure responsive behaviour.
- Avoid unnecessary inline styles.

## 6. Backend Development Guidelines

### Routes

- Keep routes focused on endpoint definitions.
- Connect routes to appropriate controllers.
- Apply middleware where required.
- Avoid business logic inside route files.

### Controllers

- Handle HTTP request and response operations.
- Extract validated request data.
- Call service functions.
- Return appropriate status codes.
- Avoid database operations directly inside controllers.

### Services

- Contain business logic.
- Coordinate database operations.
- Enforce business rules.
- Handle feature-specific operations.
- Remain independent of Express request and response objects where practical.

### Models

- Define Mongoose schemas.
- Configure appropriate indexes.
- Define relationships and references.
- Avoid placing complex business workflows inside models.

### Middleware

- Keep middleware reusable.
- Handle authentication and authorization.
- Centralize error processing.
- Avoid duplicating checks across routes.

## 7. Validation Guidelines

All incoming backend data must be validated.

Use Zod for:

- Request body validation.
- Query parameter validation.
- Route parameter validation.
- Environment variable validation.

Frontend validation improves the user experience but must never replace backend validation.

## 8. API Development Guidelines

- Follow RESTful API conventions.
- Use consistent endpoint naming.
- Use appropriate HTTP methods.
- Return appropriate HTTP status codes.
- Maintain consistent response structures.
- Document endpoints using OpenAPI.
- Keep request and response schemas updated.
- Regenerate the frontend API client after contract changes.

### API Naming

Use plural resource names where appropriate.

Examples:

```text
GET    /api/blogs
GET    /api/blogs/:blogId
POST   /api/blogs
PATCH  /api/blogs/:blogId
DELETE /api/blogs/:blogId
```

### Response Handling

Responses should follow a consistent structure.

Success:

```json
{
  "success": true,
  "message": "Operation completed successfully.",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Something went wrong.",
  "errors": []
}
```

## 9. Error Handling

### Backend

- Use centralized error middleware.
- Create reusable custom error classes when appropriate.
- Handle expected application errors.
- Avoid exposing sensitive information.
- Log unexpected errors.
- Return consistent error responses.

### Frontend

- Display meaningful error messages.
- Handle loading and error states.
- Handle API failures.
- Avoid silently swallowing errors.
- Provide appropriate user feedback.

## 10. Security Guidelines

- Never store plaintext passwords.
- Never expose JWT secrets.
- Never commit `.env` files.
- Validate all incoming data.
- Enforce backend authentication.
- Enforce resource ownership.
- Configure CORS explicitly.
- Use Helmet.
- Configure authentication cookies appropriately.
- Never return sensitive user information.
- Avoid logging passwords, tokens, or other secrets.

## 11. Git Guidelines

### Branch Naming

Use descriptive branch names.

Examples:

```text
main
develop
feature/authentication
feature/blog-crud
fix/auth-cookie
refactor/blog-service
docs/project-documentation
```

### Commit Messages

Use conventional commit prefixes.

| Prefix | Purpose |
|---|---|
| `feat` | New functionality |
| `fix` | Bug fixes |
| `refactor` | Code restructuring |
| `docs` | Documentation |
| `style` | Formatting and styling |
| `test` | Tests |
| `chore` | Maintenance |

Examples:

```text
feat: implement user registration
feat: add blog CRUD APIs
fix: resolve authentication cookie issue
refactor: separate blog service logic
docs: update project architecture
```

### Git Practices

- Commit small, meaningful changes.
- Avoid committing generated build artifacts unless required.
- Never commit secrets.
- Keep the main branch stable.
- Use descriptive pull request titles when working with branches.

## 12. Testing Guidelines

- Test important business logic.
- Test API endpoints.
- Test authentication and authorization.
- Test validation rules.
- Test error handling.
- Test critical frontend interactions.
- Test important user workflows.
- Fix release-blocking bugs before deployment.

## 13. Code Quality

Before considering a feature complete:

- Check TypeScript errors.
- Run ESLint.
- Run formatting checks.
- Remove unused imports and variables.
- Verify loading states.
- Verify error states.
- Test expected behaviour.
- Review security implications.

## 14. Documentation Guidelines

- Keep project documentation updated.
- Document significant architectural decisions.
- Update OpenAPI specifications when API contracts change.
- Update folder structure documentation when architecture changes.
- Maintain separate PRDs for version-specific requirements.
- Keep README installation instructions accurate.

## 15. Development Workflow

Follow this workflow when implementing a feature:

1. Understand the requirement.
2. Check the relevant PRD.
3. Identify frontend and backend responsibilities.
4. Define database requirements.
5. Implement backend functionality.
6. Validate API behaviour.
7. Update OpenAPI specifications.
8. Generate the frontend API client.
9. Implement frontend functionality.
10. Test the complete workflow.
11. Review code quality.
12. Update relevant documentation.
13. Commit the changes.

## 16. Final Rule

Consistency is more important than introducing unnecessary patterns.

Follow the established architecture, reuse existing solutions, and introduce new abstractions only when they solve a real problem.