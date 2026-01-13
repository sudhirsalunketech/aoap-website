# --- Build Stage ---
FROM node:22.19.0-alpine AS build

WORKDIR /usr/src/app

RUN apk add --no-cache libc6-compat

# Copy only necessary files to reduce context
COPY package*.json ./

RUN npm install

COPY . .

# Build the app
RUN npm run build

# --- Production Stage ---
FROM node:22.19.0-alpine AS production

WORKDIR /usr/src/app

RUN apk add --no-cache libc6-compat

# Set environment for production
ENV NODE_ENV=production

# Install only production dependencies
COPY --chown=node:node package*.json ./

RUN npm install --omit=dev --ignore-scripts

# Copy build output and required node_modules from build stage
COPY --chown=node:node --from=build /usr/src/app/.next ./.next
COPY --chown=node:node --from=build /usr/src/app/public ./public

USER node

EXPOSE 3000

CMD ["npm", "run", "start"]
