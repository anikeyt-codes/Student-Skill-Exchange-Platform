# Student Skill Exchange Backend

Put this `backend` folder beside the existing `src` folder (not inside `src`).

## Setup
1. Install Node.js LTS and create a MongoDB Atlas database.
2. Copy `.env.example` to a file named `.env`.
3. Put your real MongoDB connection string in `MONGODB_URI`. Set a private `JWT_SECRET` (32+ characters). Keep `CLIENT_URL=http://localhost:5173`.
4. Open terminal in this backend folder and run:
   ```bash
   npm install
   npm run dev
   ```
5. Test `http://localhost:5000/` and `http://localhost:5000/api/health`.
6. Run React separately from the frontend project root with `npm run dev`.

Never upload `.env` to GitHub. Never share the MongoDB password or JWT secret.

## API routes
Protected routes need header `Authorization: Bearer TOKEN`.

- POST `/api/auth/register` body `{ "name":"Aniket", "email":"a@example.com", "password":"password123", "college":"VGU", "course":"BCA", "year":"3rd Year" }`
- POST `/api/auth/login` body `{ "email":"a@example.com", "password":"password123" }`
- GET `/api/auth/me`
- GET `/api/profile`; PATCH `/api/profile` (can update name, college, course, year, teachSkills[], learnSkills[])
- GET `/api/skills?search=react`
- POST `/api/skills` body `{ "skill":"HTML" }`
- PATCH `/api/skills/0` body `{ "skill":"CSS" }`; DELETE `/api/skills/0`
- POST `/api/requests` body `{ "receiverId":"MONGODB_USER_ID", "learnSkill":"Graphic Design", "offerSkill":"HTML" }`
- GET `/api/requests?type=sent|received|all`
- PATCH `/api/requests/REQUEST_ID/status` body `{ "status":"Accepted" }` (also Rejected or Cancelled)

## Frontend note
The current GitHub React pages use local/sample state. Login currently displays an alert; the skills and request buttons update only React state. Therefore the backend does not automatically connect merely by adding this folder. The frontend components must be updated to call these API endpoints and send the JWT token. The repository currently has no registration page/route, so registration UI also needs to be added or tested using an API client.
