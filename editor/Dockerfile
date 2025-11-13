FROM node:18-alpine

WORKDIR /app

# Copy root package files
COPY package*.json ./

# Copy editor package files
COPY editor/package*.json ./editor/

# Install all dependencies
RUN npm install

# Copy shared and editor code
COPY shared ./shared
COPY editor ./editor

# Set working directory to editor
WORKDIR /app/editor

# Build the editor application
RUN npm run build

# Expose the preview port
EXPOSE 4173

# Health check endpoint setup
RUN echo '{"status": "ok"}' > dist/health

# Start Vite preview server
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "4173"]
