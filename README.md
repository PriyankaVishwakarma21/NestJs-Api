# NestJS Task Management API  

This is a small **NestJS project** built to demonstrate:  
- REST APIs for managing tasks  
- JWT authentication  
- Role-based access control (RBAC)  
- API documentation with Swagger  

---

## Requirements  

- **Node.js**: `v22.17.1`  
- **NestJS**: `v11.1.10`  

---

## Project Setup  

```bash
# Install dependencies
npm install
 
```
## Run the Project
```
# Development mode
npm run start

# Watch mode (auto-restart on changes)
npm run start:dev

# Build the project
npm run build

# Run the compiled code
node dist/main.js
```

## Environment Variables
Create a .env file in the project root with the following variables:
```
PORT=4000
MONGO_URL=mongodb://<your-db-url>
JWT_SECRET=<your-secret>
JWT_EXPIRES=3600s
```

## Swagger Documentation

After starting the server, access the Swagger UI at:
```
http://localhost:4000/api

```
## To run project with docker
First copy the repo add the environment variable in .env file

- To build docker image
```
docker build -t nestjs-api .

```
- Run with Docker Compose (Recommended)

We use Docker Compose to run NestJS API + MongoDB together.
```
docker-compose up --build
```
This will:

- Start MongoDB on port 27017

- Start NestJS API on port 4000

- Auto-connect API to MongoDB

Change the MONGO_URL in .env file
```
MONGO_URL=mongodb://mongo:27017/<your-db-name>
```
Data is stored in a Docker volume named mongo_data.

## Author
 - Priyanka Vishwakarma [Email](vishwakarmapriyanka84@gmail.com)

