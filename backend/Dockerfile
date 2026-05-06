FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all source files
COPY . .

# Expose port (Render sets PORT dynamically, but this is a good default)
EXPOSE 5000

# Start command
CMD ["npm", "start"]
