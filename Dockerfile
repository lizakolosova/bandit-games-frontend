
FROM node:20.19.6-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
#EXPOSE 3000
#CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]


FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]