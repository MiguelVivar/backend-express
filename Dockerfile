# Etapa 1: Base
FROM node:25-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable
WORKDIR /app

# Etapa 2: Instalar dependencias
FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Etapa 3: Compilar TypeScript
FROM base AS build
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN pnpm build

# Etapa 4: Producción (Imagen ligera)
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

# Solo copiamos el dist compilado y los package.json
COPY --from=build /app/dist ./dist
COPY package.json pnpm-lock.yaml ./
# Instalamos SOLO dependencias de producción para ahorrar peso
RUN pnpm install --prod --frozen-lockfile

EXPOSE 4000
CMD ["pnpm", "start"]