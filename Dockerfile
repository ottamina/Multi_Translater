FROM node:24-bookworm-slim

LABEL org.opencontainers.image.source="https://github.com/ottamina/Multi_Translater"

WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY server.js index.html app.js config.js favicon.ico icon.png icon.svg LICENSE.txt ./

USER node
EXPOSE 5000
CMD ["node", "server.js"]