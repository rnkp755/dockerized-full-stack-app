FROM node:22.21.1-alpine3.21

WORKDIR /home/app/server

COPY package*.json ./

RUN npm install

COPY ./src ./src

EXPOSE 8000

CMD ["npm", "start"]