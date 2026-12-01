FROM node:20-alpine AS base

WORKDIR /app

COPY backend/package*.json ./

FROM base AS development

RUN npm ci

COPY backend ./

EXPOSE 3000

CMD ["npm", "run", "dev"]

FROM base AS deployment

RUN npm ci --omit=dev

COPY --chown=node:node backend ./

RUN mkdir -p /app/uploads/avatars && chown -R node:node /app/uploads

USER node

EXPOSE 3000

CMD ["npm", "start"]
