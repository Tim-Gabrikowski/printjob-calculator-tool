# Build from the repository root: docker build -f server/Dockerfile .
# Node 24.18 brings npm 11.16, the first version the .npmrc rules need.
ARG NODE_IMAGE=node:24.18-slim

FROM ${NODE_IMAGE} AS build
WORKDIR /app/shared
COPY shared/package.json shared/package-lock.json shared/.npmrc ./
RUN npm ci
WORKDIR /app/server
COPY server/package.json server/package-lock.json server/.npmrc ./
RUN npm ci
COPY shared/ /app/shared/
COPY server/ ./
# also builds shared
RUN npm run build

FROM ${NODE_IMAGE}
# Node as PID 1 ignores SIGTERM; tini forwards it
RUN apt-get update \
	&& apt-get install -y --no-install-recommends tini \
	&& rm -rf /var/lib/apt/lists/*
ENV NODE_ENV=production
ENV PORT=3055

# server/node_modules/@printjob/shared links to ../shared, which resolves its
# own dependencies, so both keep the layout of the repository.
WORKDIR /app/shared
COPY shared/package.json shared/package-lock.json shared/.npmrc ./
RUN npm ci --omit=dev
COPY --from=build /app/shared/dist ./dist
WORKDIR /app/server
COPY server/package.json server/package-lock.json server/.npmrc ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=build /app/server/dist ./dist
COPY server/data ./data

# settings.json with the cost factors is written here
RUN mkdir config && chown node:node config
VOLUME /app/server/config

USER node
EXPOSE 3055
ENTRYPOINT ["tini", "--"]
CMD ["node", "dist/index.js"]
