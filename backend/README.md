# Nexus Auth - Backend API

Robust RESTful API built with Node.js, Express, and MongoDB for secure web authentication.

## Core Features
- Complete JWT (JSON Web Token) Security layer via HttpOnly Cookies
- Secure Password Hashing with `bcryptjs`
- Email verification and OTP generation via `Nodemailer`
- Forgot/Reset Password flows
- Account Profile and Security management endpoints

## Environment Setup
Create a `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Running the Server
```bash
npm install
npm run dev     # Starts development server via nodemon
node server.js  # Starts production server
```
