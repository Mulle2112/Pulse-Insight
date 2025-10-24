# Use official Node.js LTS image as base
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if exists)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the project files
COPY . .

# Build the project
RUN npm run build

# Install a lightweight web server to serve the build
RUN npm install -g serve

# Expose port for the app
EXPOSE 4173

# Start the app using serve
CMD ["serve", "-s", "dist", "-l", "4173"]
