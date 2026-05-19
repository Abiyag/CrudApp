require('dotenv').config()
const express = require('express')
const { MongoClient, ObjectId } = require('mongodb')

const app = express()
const PORT = process.env.PORT || 3000
const CONNECTION_STRING = process.env.MONGODB_URI

// ── Middleware ──────────────────────────────────────────────────────────────
app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// ── Connect to MongoDB, then start server ───────────────────────────────────
MongoClient.connect(CONNECTION_STRING)
  .then(client => {
    console.log('✅ Connected to Database')
    const db = client.db('book-library')
    const booksCollection = db.collection('books')

    // ── READ ────────────────────────────────────────────────────────────────
    app.get('/', (req, res) => {
      booksCollection
        .find()
        .toArray()
        .then(books => {
          res.render('index.ejs', { books })
        })
        .catch(err => console.error(err))
    })

    // ── CREATE ──────────────────────────────────────────────────────────────
    app.post('/books', (req, res) => {
      booksCollection
        .insertOne({
          title: req.body.title,
          author: req.body.author,
          genre: req.body.genre,
          createdAt: new Date(),
        })
        .then(() => res.redirect('/'))
        .catch(err => console.error(err))
    })

    // ── UPDATE ──────────────────────────────────────────────────────────────
    app.put('/books/:id', (req, res) => {
      booksCollection
        .findOneAndUpdate(
          { _id: new ObjectId(req.params.id) },
          {
            $set: {
              title: req.body.title,
              author: req.body.author,
              genre: req.body.genre,
            },
          },
          { returnDocument: 'after' }
        )
        .then(result => res.json({ success: true, book: result }))
        .catch(err => {
          console.error(err)
          res.status(500).json({ success: false, error: err.message })
        })
    })

    // ── DELETE ──────────────────────────────────────────────────────────────
    app.delete('/books/:id', (req, res) => {
      booksCollection
        .deleteOne({ _id: new ObjectId(req.params.id) })
        .then(result => {
          if (result.deletedCount === 0) {
            return res.json({ success: false, message: 'Book not found' })
          }
          res.json({ success: true, message: 'Book deleted' })
        })
        .catch(err => {
          console.error(err)
          res.status(500).json({ success: false, error: err.message })
        })
    })

    // ── Start listening ─────────────────────────────────────────────────────
    app.listen(PORT, () => {
      console.log(`🚀 Server running at http://localhost:${PORT}`)
    })
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB:', err)
    process.exit(1)
  })
