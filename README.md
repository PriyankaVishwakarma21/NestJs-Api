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

## Author
 - Priyanka Vishwakarma [Email](vishwakarmapriyanka84@gmail.com)

