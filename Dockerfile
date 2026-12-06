
# Use a lightweight Node.js image
FROM node:22-alpine

# Set the working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy the backend
COPY server.js ./

# Copy the frontend
COPY public ./public

# Expose the application port
EXPOSE 3000

# Start the application
CMD ["node", "server.js"]