FROM node:20-alpine

LABEL author="Anusha Abbasy"

WORKDIR /app

COPY package.json ./

RUN npm install --omit=dev

COPY app.js ./

EXPOSE 3000

CMD ["node", "app.js"]
