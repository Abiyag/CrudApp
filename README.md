# 📚 Book Library — Full-Stack CRUD App

A simple full-stack CRUD application built with **Node.js**, **Express**, and **MongoDB** for CSCI 39548 Homework 5.

## Features

- **Create** — Add a new book (title, author, genre) via an HTML form (POST)
- **Read** — View all books rendered server-side with EJS (GET)
- **Update** — Edit a book's details inline using a Fetch PUT request
- **Delete** — Remove a book with a Fetch DELETE request; the card fades out without a page reload

## Setup

### 1. Clone and install

```bash
git clone <your-repo-url>
cd crud-app
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env` and fill in your MongoDB Atlas credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?retryWrites=true&w=majority
PORT=3000
```

> ⚠️ Never commit `.env` to GitHub. It's already in `.gitignore`.

### 3. Run the app

```bash
# Development (auto-restarts on save)
npm run dev

# Production
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
crud-app/
├── server.js          # Express server + all CRUD route handlers
├── views/
│   └── index.ejs      # EJS template (renders the book list + form)
├── public/
│   ├── style.css      # Styles
│   └── main.js        # Client-side JS (PUT / DELETE via Fetch API)
├── .env               # Your secrets (not committed)
├── .env.example       # Template for .env
├── .gitignore         # Ignores node_modules and .env
└── package.json
```

## Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Runtime    | Node.js                 |
| Framework  | Express 4               |
| Database   | MongoDB Atlas           |
| Driver     | mongodb (MongoClient)   |
| Templates  | EJS                     |
| Dev tool   | nodemon                 |
