# Use Node.js 20 LTS as base image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install Angular CLI globally
RUN npm install -g @angular/cli@latest

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Expose port 4200 (default Angular dev server port)
EXPOSE 4200

# Disable analytics and start development server
CMD ["sh", "-c", "ng analytics off && ng serve --host 0.0.0.0 --port 4200 --poll 2000"]