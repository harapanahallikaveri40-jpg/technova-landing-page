TECHNOVA DAY 1 LANDING PAGE

PROJECT FILES
- index.html, style.css, script.js: frontend
- backend/server.js: Express API
- backend/db.js: MySQL connection
- database.sql: creates database and contacts table

SETUP
1. Extract this folder.
2. Open the project folder in VS Code.
3. Start MySQL using XAMPP or your MySQL service.
4. Open MySQL Workbench or phpMyAdmin and run database.sql.
5. In a terminal, run:
   cd backend
   npm install
6. Copy backend/.env.example to backend/.env.
7. Edit backend/.env and enter your actual MySQL password if you have one.
8. Start backend:
   npm start
9. Expected output:
   MySQL Database Connected Successfully!
   Server running at http://localhost:5000
10. Open the project root index.html with VS Code Live Server.

TEST
- Visit http://localhost:5000 to test the backend.
- Submit the contact form in the frontend.
- Visit http://localhost:5000/api/contacts to see saved messages.

IMPORTANT
- The contact form stores messages in your local MySQL database.
- The /api/contacts endpoint is for local development/testing. Do not expose it publicly without authentication.
- Keep backend/.env private; do not upload it to GitHub.
