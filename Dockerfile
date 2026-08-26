FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN cd frontend && npm install && npm run build

EXPOSE 8080
CMD ["node", "backend/server.js"]