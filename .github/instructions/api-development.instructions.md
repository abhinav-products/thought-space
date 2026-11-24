---
applyTo: "server/src/**/*.ts"
---

# API Development Instructions

Use these instructions whenever creating or modifying a REST API in `server/src`.

## Architecture

- Follow the existing feature-module structure:
  - `server/src/module/<feature>/<feature>.types.ts`
  - `<feature>.model.ts` for Mongoose models
  - `<feature>.dao.ts` for database operations
  - `<feature>.validator.ts` for Zod request validation
  - `<feature>.controller.ts` for HTTP handlers
  - `<feature>.route.ts` for Express routes
- Keep route handlers thin. Put validation in validators, persistence in DAOs, and orchestration in controllers.
- Use default exports consistently with the existing auth module.
- Use NodeNext `.js` suffixes in TypeScript imports, including `@/` aliases such as `@/shared/utils/apiError.utils.js`.
- Keep public API behavior under `/api`; register feature routers in `server/src/shared/routes/index.route.ts`.

## Models and Data Access

- Define typed Mongoose interfaces and exported document types.
- Put model-level validation and hooks on the Mongoose schema.
- Never query or mutate Mongoose models directly in controllers or routes. Use a DAO class.
- Use DAO methods for find/create/update/delete operations and return typed Mongoose promises.
- Hash sensitive values with schema hooks or purpose-built utilities; never return password or refresh token fields.

## Validation

- Create Zod schemas for request bodies and, where relevant, params and queries.
- Attach validation with the existing `validate()` middleware.
- Use `.trim()`, `.toLowerCase()`, lengths, enums, and explicit user-facing messages where appropriate.
- Preserve parsed values by assigning `req.body = schema.parse(req.body)`; do not perform ad hoc casts.
- Do not invent route-specific error formats. Let Zod errors flow to the shared error middleware.

## Controllers and Responses

- Wrap controller handlers with `AsyncHandler` and return `ApiResponse` methods.
- Use `ApiResponse.created()` for resource creation and `ApiResponse.ok()` for successful reads, updates, and actions.
- Throw the matching `ApiError` for expected failures:
  - `badRequest` or `validation` for invalid input
  - `unAuthorized` for missing or invalid authentication
  - `forbidden` for authenticated users lacking permission
  - `notFound` for missing resources
  - `conflict` for duplicate resources or conflicting state
- Include a useful action-specific message and relevant sanitized data.
- Do not catch and swallow errors in controllers or DAOs.
- Do not expose internal errors, stack traces, password hashes, refresh tokens, or raw database documents.

## Routes and OpenAPI

- Use Express Router and apply middleware in this order: authentication/authorization, parameter/query/body validation, then controller.
- Document every route with an `@openapi` JSDoc block directly above the route registration.
- Include tags, summary, description, request body where applicable, security for protected routes, and success/error responses.
- Reuse or add named schemas in the Swagger configuration and OpenAPI components when needed.
- Use RESTful plural resource paths and HTTP methods. Keep `/api` in app mounting rather than route definitions.
- Treat route parameter names consistently across the route, validator, controller, and OpenAPI documentation.

## Security

- Apply `requireAuth` to endpoints that require authentication and authorize ownership or roles in the controller or dedicated middleware.
- Read authenticated user IDs through existing auth utilities rather than trusting a body or query ID.
- Validate all external input, including params and query values.
- Avoid leaking existence information for sensitive resources.
- Do not log credentials, tokens, cookies, or complete sensitive request bodies.

## Testing and Verification

- Add or update focused tests if the repository has a test setup.
- Before finishing, run the smallest relevant build or type-check command, normally `npm run build` from `server/`.
- When routes or schemas change, regenerate and verify the OpenAPI output with `npm run generate:openapi`.
- Report clearly if no test runner exists or verification could not be completed.
