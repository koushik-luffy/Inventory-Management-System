FROM node:22-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install --production

COPY . .

# Initialize sqlite DB if not mounted
EXPOSE 3000

CMD ["npm", "start"]
