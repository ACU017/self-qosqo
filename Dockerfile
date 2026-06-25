# Use an official Node.js LTS image
FROM node:22-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json first (for better build caching)
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the project
COPY . .

# Build the Next.js application
RUN npm run build

#Set production
FROM node:22-alpine AS runner
WORKDIR /app

# --- Copy standalone server files FIRST ---
COPY --from=builder /app/.next/standalone ./

# --- Copy static and public files to the CORRECT location ---
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# --- Copy blog content files ---
COPY --from=builder /app/content ./content

# --- Traefik & Coolify labels ---
LABEL traefik.enable=true

# Router for STAGING
LABEL traefik.http.routers.myapp-staging.rule=Host(`staging.qosqoit.com`)
LABEL traefik.http.routers.myapp-staging.entrypoints=websecure
LABEL traefik.http.routers.myapp-staging.tls=true

# # Router for PRODUCTION
LABEL traefik.http.routers.myapp-production.rule=Host(`qosqoit.com`)
LABEL traefik.http.routers.myapp-production.entrypoints=websecure
LABEL traefik.http.routers.myapp-production.tls=true

# --- Labels for Coolify ---
LABEL coolify.deployment="true"
LABEL coolify.name="Qosqo IT"
LABEL coolify.description="Production build of Next.js"
LABEL coolify.type="node"

# Expose the port used by Next.js
EXPOSE 3000

# Start the application in production mode
# Since we copied everything to the root, we run server.js directly
CMD ["node", "server.js"]