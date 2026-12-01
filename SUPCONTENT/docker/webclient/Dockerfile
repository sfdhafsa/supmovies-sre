FROM node:26.13.1-alpine3.24

WORKDIR /app

COPY web-client/package*.json ./
RUN npm install

COPY web-client/ .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]