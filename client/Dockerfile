# Build stage

FROM node:22.21.1-alpine3.21 AS builder

WORKDIR /home/app

COPY package*.json ./

RUN npm install

# .env is also copied on client side
COPY ./ ./ 

RUN npm run build


# Production stage

FROM node:22.21.1-alpine3.21 AS prod

RUN npm i -g serve

WORKDIR /home/app/client

COPY --from=builder /home/app/dist ./dist

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]