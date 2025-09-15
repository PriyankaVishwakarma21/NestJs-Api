FROM node:22.17.1

# Create app directory
WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .


RUN npm run build


EXPOSE 4000

# Start the app
CMD ["node", "dist/main.js"]