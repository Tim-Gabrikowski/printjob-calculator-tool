# Build from the repository root: docker build -f frontend/Dockerfile .
FROM node:24.18-slim AS build
WORKDIR /app/shared
COPY shared/package.json shared/package-lock.json shared/.npmrc ./
RUN npm ci
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json frontend/.npmrc ./
RUN npm ci
COPY shared/ /app/shared/
COPY frontend/ ./
# also builds shared; one bundle per language in dist/frontend/{en,de}
RUN npm run build

FROM nginx:stable-alpine
# URL of the server as the browser reaches it
ENV API_URL=http://localhost:3055
# only replace this variable in the template, not nginx's own $variables
ENV NGINX_ENVSUBST_FILTER='^API_URL$'
COPY frontend/nginx.conf.template /etc/nginx/templates/default.conf.template
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build /app/frontend/dist/frontend /usr/share/nginx/html
EXPOSE 80
