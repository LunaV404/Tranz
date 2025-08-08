FROM node:22.11

COPY ./my-project /my-project
RUN rm -rf /my-project/node_modules

WORKDIR /my-project
COPY package*.json ./
COPY . .

RUN npm ci

CMD ["npm", "run", "dev"]