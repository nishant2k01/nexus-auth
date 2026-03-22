# Deployment Plan: Nexus Auth Project

The application is structurally divided between a Frontend (Vite/React) and a Backend (Node/Express). The optimal deployment strategy for a MERN stack is **decoupled deployment** (hosting the frontend and backend on separate specialized platforms).

## 1. Database (MongoDB Atlas)
**Status:** ✅ Configured
The database is already securely hosted on MongoDB Atlas. You simply need to reuse your existing `MONGO_URI` connection string in the backend production environment.

## 2. Backend Deployment (Recommended: Render or Heroku)
**Steps:**
1. Create a new Web Service on your chosen platform (e.g., [Render.com](https://render.com)).
2. Connect it to your GitHub repository and set the Root Directory to `backend`.
3. Set the Build Command: `npm install`
4. Set the Start Command: `node server.js`
5. **Critically Important:** Inject the following Environment Variables into the deployment dashboard:
   - `MONGO_URI` = your atlas string
   - `JWT_SECRET` = your secure secret key
   - `EMAIL_USER` & `EMAIL_PASS` (If using Nodemailer in production)

*Once deployed, note the live URL (e.g., `https://nexus-auth-api.onrender.com`).*

## 3. Frontend Deployment (Recommended: Vercel or Netlify)
**Preparation Step:**
Before deploying the frontend, you **must** update the API base URL to point to your newly deployed Backend URL instead of `localhost`.
1. In [frontend/src/services/api.js](file:///d:/nexus-auth/frontend/src/services/api.js), change the base URL configuration to point to your production API string.
   *(Alternatively, use `import.meta.env.VITE_API_URL` to toggle between `localhost:5000` and the live URL automatically).*

**Steps:**
1. Create a new project on [Vercel](https://vercel.com) and connect the GitHub repository.
2. Set the Framework Preset to **Vite**.
3. Set the Root Directory to `frontend`.
4. Deploy the application. Vercel will automatically run `npm run build` and output the optimized dashboard assets to the Edge Network.

## 4. Final Security Configuration
Once the frontend is live (e.g., `https://nexus-auth.vercel.app`):
1. **CORS Configuration:** Go back to your Backend code ([server.js](file:///d:/nexus-auth/backend/server.js)) and update the `cors({ origin: 'http://localhost:5173', credentials: true })` middleware to accept your live Vercel URL instead of localhost. Redeploy the backend.
2. Ensure your MongoDB Atlas Network Access rules allow external IP connections (set to `0.0.0.0/0` if deploying on dynamic platforms like Render or Heroku without fixed IPs).
