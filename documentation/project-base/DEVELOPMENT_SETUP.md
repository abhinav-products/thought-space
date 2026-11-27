# Thought Space — Development Setup

## 1. Overview

This document explains how to set up the Thought Space development environment locally.

It covers prerequisites, installation, environment configuration, application startup, and common development commands.

## 2. Prerequisites

Install the following tools before starting development.

| Tool | Purpose |
|---|---|
| Node.js (LTS) | JavaScript runtime |
| npm | Package manager |
| Git | Version control |
| MongoDB | Database |
| VS Code | Code editor |
| Postman / Bruno | API testing |

Verify installations:

```bash
node -v
npm -v
git --version
```

## 3. Clone the Repository

```bash
git clone <repository-url>

cd thought-space
```

Replace `<repository-url>` with the actual GitHub repository URL.

## 4. Frontend Setup

### 4.1 Navigate to Client

```bash
cd client
```

### 4.2 Install Dependencies

```bash
npm install
```

### 4.3 Environment Configuration

Create a `.env` file inside `client/`.

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

Refer to `.env.example` for the required variables.

### 4.4 Start Development Server

```bash
npm run dev
```

The frontend should be accessible at:

```text
http://localhost:5173
```

## 5. Backend Setup

### 5.1 Navigate to Server

Open another terminal:

```bash
cd thought-space/server
```

### 5.2 Install Dependencies

```bash
npm install
```

### 5.3 Environment Configuration

Create a `.env` file inside `server/`.

```env
NODE_ENV=development

PORT=3000

MONGODB_URI=mongodb://127.0.0.1:27017/thought_space

JWT_SECRET=replace_with_a_strong_secret
JWT_EXPIRES_IN=1d

CLIENT_URL=http://localhost:5173

COOKIE_SECURE=false
COOKIE_SAME_SITE=lax
```

Refer to `.env.example` for the complete list of required variables.

Never commit actual environment files or secrets.

### 5.4 Start Backend

```bash
npm run dev
```

The backend should be accessible at:

```text
http://localhost:3000
```

## 6. MongoDB Setup

Thought Space uses MongoDB as its primary database.

Two options are available.

### Option A — Local MongoDB

Install and run MongoDB locally.

Default development connection:

```text
mongodb://127.0.0.1:27017/thought_space
```

The database can be created automatically when the application first writes data to it.

### Option B — MongoDB Atlas

Create a MongoDB Atlas cluster and obtain its connection string.

Example:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/thought_space
```

Configure the appropriate database access credentials and network access rules in Atlas.

## 7. Running the Applications

The frontend and backend run independently during development.

Open two terminal sessions.

**Terminal 1 — Frontend**

```bash
cd client
npm run dev
```

**Terminal 2 — Backend**

```bash
cd server
npm run dev
```

### Local Development URLs

| Application | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:3000 |
| API Base | http://localhost:3000/api |
| API Documentation | Configured documentation route |

## 8. Available Scripts

The exact scripts will depend on the installed tooling and package configuration.

Recommended frontend scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Start frontend development server |
| `npm run build` | Build production frontend |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript |

Recommended backend scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Start backend in development mode |
| `npm run build` | Compile TypeScript |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript |

These scripts should be configured in the respective `package.json` files.

## 9. OpenAPI Client Generation

The frontend API client will be generated from the backend OpenAPI specification.

The general workflow is:

1. Update backend API implementation.
2. Update the OpenAPI specification.
3. Generate the frontend API client.
4. Integrate generated services into frontend feature modules.

Generated files should not be manually edited.

The exact generation command will be documented after selecting and configuring the OpenAPI generator.

## 10. Environment Variable Guidelines

- Keep development and production environments separate.
- Maintain `.env.example` files.
- Never commit `.env` files.
- Validate backend environment variables during startup.
- Use frontend environment variables only for non-secret configuration.
- Never expose backend secrets through Vite environment variables.
- Use appropriate cookie settings for the deployment environment.

## 11. Troubleshooting

### MongoDB Connection Failure

Verify:

- MongoDB is running.
- The connection string is correct.
- Database credentials are valid.
- Atlas network access allows the connection.

### Frontend Cannot Connect to Backend

Verify:

- Backend is running.
- `VITE_API_BASE_URL` is correct.
- CORS configuration allows the frontend origin.
- Axios is configured to include credentials when cookie authentication is used.

### Authentication Cookie Not Persisting

Verify:

- Backend sets the cookie correctly.
- Axios uses `withCredentials: true`.
- Frontend requests include credentials.
- CORS allows credentials.
- Cookie domain, SameSite, and Secure settings match the development environment.

### TypeScript Errors

Run:

```bash
npm run typecheck
```

Check TypeScript configuration and resolve compilation errors before continuing.

## 12. Development Checklist

Before beginning development:

- [ ] Node.js installed.
- [ ] npm installed.
- [ ] Git installed.
- [ ] Repository cloned.
- [ ] Frontend dependencies installed.
- [ ] Backend dependencies installed.
- [ ] MongoDB configured.
- [ ] Frontend environment configured.
- [ ] Backend environment configured.
- [ ] Frontend starts successfully.
- [ ] Backend starts successfully.
- [ ] Database connection works.
- [ ] Frontend can communicate with backend.

## 13. Development Environment Standards

- Use the same Node.js major version across development environments.
- Keep frontend and backend dependencies separate.
- Keep environment variables documented.
- Use npm consistently.
- Keep the development environment as lightweight as possible.
- Avoid introducing Docker as a requirement for local development unless necessary.

## 14. Getting Started

Once the setup is complete, refer to the relevant version-specific PRD to begin implementing the project.

For the initial release, start with:

`documentation/prd/PRD-v1.0.0.md`