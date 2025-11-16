# --- Build Stage ---
FROM node:22.19.0-alpine AS build

WORKDIR /usr/src/app

# Copy only necessary files to reduce context
COPY package*.json ./

RUN npm install

COPY . .

# Build the app
RUN npm run build

# --- Production Stage ---
FROM node:22.19.0-alpine AS production

WORKDIR /usr/src/app

# Set environment for production
ENV NODE_ENV=production

# Copy build output and required node_modules from build stage
COPY --chown=node:node --from=build /usr/src/app/.next ./.next
COPY --chown=node:node --from=build /usr/src/app/public ./public
COPY --chown=node:node --from=build /usr/src/app/node_modules ./node_modules
COPY --chown=node:node --from=build /usr/src/app/package.json ./package.json

USER node

EXPOSE 3000

CMD ["npm", "run", "start"]
