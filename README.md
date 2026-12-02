# TechNova – Responsive Landing Page

## About the Project
TechNova is a modern and responsive technology company landing page developed using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

## Features
- Responsive website design
- Navigation bar
- Home section
- Services section
- About section
- Contact form
- MySQL contact message storage
- CSS Flexbox and Grid layouts
- Mobile-friendly design

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- MySQL

## Project Structure
```text
Day1-Landing-Page/
├── index.html
├── style.css
├── script.js
├── database.sql
└── backend/
    ├── server.js
    ├── db.js
    ├── package.json
    └── .env.example
```

## How to Run the Project

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder
```bash
cd Day1-Landing-Page/backend
```

### 3. Install dependencies
```bash
npm install
```

### 4. Configure MySQL
- Create the database using `database.sql`.
- Copy `.env.example` to `.env`.
- Add your local MySQL credentials to `.env`.

### 5. Start the backend
```bash
npm start
```

### 6. Open the website
Open `index.html` in your browser using Live Server.

## Database
Database name: `technova_db`

Table name: `contacts`

The contact form stores visitor names, email addresses, and messages in MySQL.

## Author
Developed as a responsive landing page project.
