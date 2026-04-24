# Stage 1: Build the application
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the application code and build
COPY . .
RUN npm run build

# Stage 2: Serve the application
FROM node:20-alpine

WORKDIR /app

# Install 'serve' globally to serve the static files
# Alternatively, we could have added it to package.json (which we did)
# and use npm start. Using the local 'serve' is safer for version pinning.
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./

# Install only production dependencies
RUN npm install --omit=dev

# Cloud Run uses the PORT environment variable
ENV PORT 8080
EXPOSE 8080

# Start the application using the start script defined in package.json
CMD ["npm", "start"]
