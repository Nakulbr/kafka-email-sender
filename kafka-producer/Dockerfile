FROM oven/bun:1

WORKDIR /usr/src/app

COPY package.json bun.lock ./

RUN bun install --frozen-lockfile --production

ENV NODE_ENV=production

COPY src ./src

USER bun

EXPOSE 8080

ENTRYPOINT [ "bun", "start" ]