FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
ARG API_URL NEXT_PUBLIC_SITE_URL NEXT_PUBLIC_EMAIL NEXT_PUBLIC_PHONE NEXT_PUBLIC_WHATSAPP NEXT_PUBLIC_ADDRESS NEXT_PUBLIC_LINKEDIN NEXT_PUBLIC_GITHUB NEXT_PUBLIC_INSTAGRAM NEXT_PUBLIC_FACEBOOK NEXT_PUBLIC_YOUTUBE NEXT_PUBLIC_BEHANCE NEXT_PUBLIC_X NEXT_PUBLIC_GA_ID
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
CMD ["node", "server.js"]
