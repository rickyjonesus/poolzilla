# Stage 1: Build the Angular application
FROM node:24.7.0-alpine AS build
RUN npm install -g pnpm

WORKDIR /app
COPY package*.json package*-lock.json ./
RUN pnpm install
COPY . .
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist/*/browser/ /usr/share/nginx/html/

EXPOSE 80