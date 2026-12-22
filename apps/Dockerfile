FROM node:22-alpine AS frontend-builder

WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json

RUN npm ci --workspace=@realtime-chat/web --include-workspace-root=false

COPY apps/web ./apps/web

ARG VITE_API_URL=/api/v1
ENV VITE_API_URL=${VITE_API_URL}

RUN npm run build --workspace=@realtime-chat/web

FROM node:22-alpine AS api-builder

WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json

RUN npm ci --workspace=@realtime-chat/api --include-workspace-root=false

COPY apps/api ./apps/api

RUN npm run build --workspace=@realtime-chat/api

FROM node:22-alpine AS api-runtime-deps

WORKDIR /app

COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json

RUN npm ci --omit=dev --workspace=@realtime-chat/api --include-workspace-root=false

FROM nginx:1.27-alpine AS runtime

RUN apk add --no-cache nodejs

COPY infra/nginx.conf /etc/nginx/conf.d/default.conf
COPY infra/docker-entrypoint.sh /usr/local/bin/docker-entrypoint
COPY --from=frontend-builder /app/apps/web/dist /usr/share/nginx/html
COPY --from=api-runtime-deps /app/node_modules /app/node_modules
COPY --from=api-builder /app/apps/api/dist /app/apps/api/dist

RUN chmod +x /usr/local/bin/docker-entrypoint

EXPOSE 80

ENTRYPOINT ["/usr/local/bin/docker-entrypoint"]