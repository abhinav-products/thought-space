
# syntax=docker/dockerfile:1.7

# Stage 1: Build React frontend
FROM node:24-alpine AS client-build

WORKDIR /app/client

COPY client/package*.json ./

RUN --mount=type=cache,target=/root/.npm npm ci

COPY client/ ./
RUN npm run build


# Stage 2: Build Express backend
FROM node:24-alpine AS server-build

WORKDIR /app/server

COPY server/package*.json ./

RUN --mount=type=cache,target=/root/.npm npm ci

COPY server/ ./

RUN npm run build
RUN npm prune --omit=dev


# Stage 3: Production image
FROM node:24-alpine AS production

WORKDIR /app/server

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=server-build /app/server/package*.json ./
COPY --from=server-build /app/server/node_modules ./node_modules
COPY --from=server-build /app/server/dist ./dist
COPY --from=server-build /app/server/generated ./generated

COPY --from=client-build /app/server/public ./public

EXPOSE 3000

CMD ["node", "dist/server.js"]
