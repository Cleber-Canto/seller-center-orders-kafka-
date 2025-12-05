FROM node:20-alpine

WORKDIR /app

# Copia package.json e package-lock.json primeiro para otimizar cache
COPY package*.json ./
RUN npm install

# Copia tsconfig.json e tsconfig.build.json (se existirem)
COPY tsconfig*.json ./

# Copia o restante do código
COPY . .

# Compila o projeto NestJS
RUN npm run build

# Comando de inicialização em produção
CMD ["npm", "run", "start:prod"]
