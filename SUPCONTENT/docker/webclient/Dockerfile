FROM node:26.13.1-alpine3.24 AS base

WORKDIR /app

COPY web-client/package*.json ./
RUN npm ci

COPY web-client/ .

FROM base AS development

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

FROM base AS build

RUN npm run build

FROM nginx:alpine AS deployment

COPY --from=build /app/dist /usr/share/nginx/html
COPY docker/webclient/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
