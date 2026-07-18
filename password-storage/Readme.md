# Under the Hood #1 — How Passwords Are Actually Stored

> An interactive visualization that slows down the authentication process to show what actually happens after you click **Sign Up**.

Most authentication tutorials focus on writing code.

This project focuses on **understanding** the process.

Instead of treating password hashing as a black box, this application visualizes every important step—from receiving the password to securely storing it in the database.

---

## Demo

> *(Add a GIF or screen recording here)*

---

## What You'll Learn

- Why passwords should never be stored in plain text
- What password hashing is
- Why every user gets a unique salt
- How Argon2 protects passwords
- What information is actually stored in a database
- The backend flow of a typical signup request

---

## Authentication Journey

```text
User enters password
        │
        ▼
Backend receives request
        │
        ▼
Argon2 generates a random salt
        │
        ▼
Password + Salt
        │
        ▼
Argon2 Hash
        │
        ▼
Hash + Salt stored in database
```

The application animates this journey step by step so you can see exactly what's happening behind the scenes.

---

## Features

- Interactive signup flow
- Animated authentication timeline
- Step-by-step explanations
- Database visualization
- Password hash inspection
- Salt visualization
- Built with a clean backend architecture

---

## Tech Stack

### Frontend

- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios

### Backend

- Node.js
- Express
- TypeScript
- SQLite
- Argon2

---

## Project Structure

```text
client/
│
├── components/
├── services/
├── types/
└── App.tsx

server/
│
├── controllers/
├── services/
├── repository/
├── routes/
├── db/
└── index.ts
```

---

## Running the Project

### Clone the repository

```bash
git clone <repository-url>
```

### Install dependencies

#### Frontend

```bash
cd client
npm install
npm run dev
```

#### Backend

```bash
cd server
npm install
npm run dev
```

---

## How It Works

### 1. User submits credentials

The frontend sends the email and password to the backend.

---

### 2. Backend validates the request

The backend checks whether the email already exists.

---

### 3. Argon2 hashes the password

Argon2 automatically:

- Generates a cryptographically secure random salt
- Combines the password and salt
- Produces a secure password hash

---

### 4. Store the credentials

The application stores:

- Email
- Password Hash
- Salt

The original password is **never** stored.

---

### 5. Visualize the process

Instead of completing instantly, the application slows each step down so you can watch the authentication pipeline unfold.

---

## Why This Project Exists

Modern frameworks make authentication incredibly easy.

That's a good thing.

But it also means many developers never stop to ask:

- What is a password hash?
- Why do we use salts?
- Why is Argon2 recommended?
- What actually gets stored in the database?
- How does login work if we never save the password?

This project answers those questions visually.

---

## Future Improvements

- Login flow visualization
- Password verification animation
- Rainbow table demonstration
- Brute-force attack simulation
- Different hashing algorithm comparisons (SHA-256 vs bcrypt vs Argon2)
- Adjustable Argon2 parameters
- Mobile responsive layout
- Dark/Light mode

---

## Part of the Under the Hood Series

This project is the first entry in **Under the Hood**, a series where I build interactive visualizations to explain how real software systems work.

Upcoming projects include:

- Visual JWT Explorer
- Build Your Own URL Shortener
- How Git Actually Works
- DNS Journey Visualizer
- Tiny Redis
- API Rate Limiter Visualizer
- What Happens When You Click Login?
- Browser Rendering Explained
- Event Loop Visualizer

---

## License

MIT

---

If this project helped you understand password storage a little better, consider giving the repository a ⭐.

Happy building! 🚀