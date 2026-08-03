# popmarket/server/Dockerfile

FROM node:18-alpine

WORKDIR /usr/src/app

# Install only production dependencies
COPY package.json package-lock.json ./
RUN npm install --production

# Copy the rest of the server code
COPY . .

# Expose the API port
EXPOSE 5000

# Start the server
CMD ["npm", "run", "start"]
