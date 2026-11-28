
# syntax=docker/dockerfile:1.7

# Stage 1: Development
FROM node:24-alpine AS development

WORKDIR /app

# Install frontend dependencies
COPY client/package*.json ./client/
RUN cd client && npm ci

# Install backend dependencies
COPY server/package*.json ./server/
RUN cd server && npm ci

# Copy source code
COPY client/ ./client/
COPY server/ ./server/

EXPOSE 3000

CMD ["sh", "-c", "cd /app/client && npm run dev:build & cd /app/server && npm run dev"]


# Stage 2: Build React frontend
FROM node:24-alpine AS client-build

WORKDIR /app/client

COPY client/package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

COPY client/ ./
RUN npm run build


# Stage 3: Build Express backend
FROM node:24-alpine AS server-build

WORKDIR /app/server

COPY server/package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

COPY server/ ./

RUN npm run build
RUN npm prune --omit=dev


# Stage 4: Production
FROM node:24-alpine AS production

WORKDIR /app/server

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=server-build /app/server/package*.json ./
COPY --from=server-build /app/server/node_modules ./node_modules
COPY --from=server-build /app/server/dist ./dist
COPY --from=server-build /app/server/generated ./generated

# Frontend is built into server/public
COPY --from=client-build /app/server/public ./public

EXPOSE 3000

CMD ["node", "dist/server.js"]
