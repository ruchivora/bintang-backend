# Use official Node image
FROM node:18

RUN npm install -g pnpm

# Set working directory inside container
WORKDIR /usr/src/app

# Copy package files and install dependencies (including dev ones)
COPY package.json ./
COPY pnpm-lock.yaml ./
RUN pnpm install

# Copy app source
COPY . .

# Expose the port
EXPOSE 5000

# Start the app in dev mode using nodemon
CMD ["npm", "run", "dev"]
