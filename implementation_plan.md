# MERN Auth System Implementation Plan

This document outlines the architecture and implementation steps for building a complete Authentication System using the MERN stack (MongoDB, Express, React, Node.js). It includes features like JWT, Email Verification, OTP for password resetting, and protected routes.

## User Review Required
- **Database**: The system will use MongoDB. Make sure you have a MongoDB instance running locally or a MongoDB Atlas URI ready if required. By default, it will attempt to connect to `mongodb://localhost:27017/mern-auth`.
- **Email Service for OTP**: For testing purposes, we typically use **Mailtrap** or **Ethereal Mail** to catch emails without sending real ones. If you have a preferred SMTP service, please let me know.
- **Styling**: I will use standard modern CSS or Tailwind CSS for a premium look on the frontend. Please confirm if you want me to initialize Tailwind CSS as part of the frontend.

## Proposed Changes

### Backend Framework (Node.js & Express)
The backend will serve as a REST API located in `d:\nexus-auth\backend`.
- **Setup**: Initialize Node and install `express`, `mongoose`, `bcryptjs`, `jsonwebtoken`, `nodemailer`, `dotenv`, `cors`.
- **Database Connection**: `backend/config/db.js`
- **Models**:
  - `backend/models/User.js`: Schema storing `name`, `email`, `password` (hashed), `isVerified` (boolean), `verificationOTP` and `resetPasswordOTP` with their respective expiry times.
- **Utilities**:
  - `backend/utils/sendEmail.js`: Nodemailer setup to send OTP and verification links.
  - `backend/utils/generateToken.js`: JWT generator.
- **Controllers** (`backend/controllers/authController.js`):
  - `registerUser`: Creates an unverified user and sends an OTP via email.
  - `verifyEmail`: Validates the verification OTP, marking user as `isVerified: true`.
  - `loginUser`: Verifies credentials and `isVerified` status, returns a generated JWT.
  - `forgotPassword`: Generates a reset OTP and emails it.
  - `resetPassword`: Validates the reset OTP and updates the password.
  - `getUserProfile`: Returns logged-in user details.
- **Routes & Middleware**:
  - `backend/routes/authRoutes.js`: Maps endpoints to controller functions.
  - `backend/middleware/authMiddleware.js`: Protects routes using JWT verification.

### Frontend Framework (React + Vite)
The frontend will handle the UI and API interactions, located in `d:\nexus-auth\frontend`.
- **Setup**: `npx -y create-vite@latest frontend --template react` plus React Router and Axios.
- **State Management**: `frontend/src/context/AuthContext.jsx` to store user state, token, and authentication status.
- **Routing**: `frontend/src/App.jsx` setting up React Router.
- **Components & Pages**:
  - `frontend/src/pages/Register.jsx`: Registration Form.
  - `frontend/src/pages/VerifyEmail.jsx`: OTP Input screen.
  - `frontend/src/pages/Login.jsx`: Login Form.
  - `frontend/src/pages/ForgotPassword.jsx`: Request reset email Form.
  - `frontend/src/pages/ResetPassword.jsx`: OTP and new password Form.
  - `frontend/src/pages/Dashboard.jsx`: Protected landing page showing user details.
  - `frontend/src/components/ProtectedRoute.jsx`: Wrapper restricting access to unauthenticated users.

## Verification Plan
1. **Application Startup**:
   - `npm run dev` for frontend.
   - `npm start` for backend with connection to MongoDB.
2. **Registration Flow Test**:
   - Attempt to register via `/register` UI.
   - Check standard output for the generated Ethereal or Mailtrap OTP.
3. **Email Verification Test**:
   - Attempt to login right after registering (expect validation failure if not verified).
   - Enter OTP at `/verify-email`. Expect success and redirect to login.
4. **Login Flow Test**:
   - Log in with verified credentials.
   - Check `localStorage` for JWT and redirect to Dashboard.
5. **Forgot/Change Password Flow Test**:
   - Request password reset at `/forgot-password`.
   - Take OTP from terminal/email output.
   - Enter OTP and new password at `/reset-password`.
   - Log in with the newly set password.
