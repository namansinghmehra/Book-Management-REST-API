const express = require('express')
const app = express()
app.use(express.json())

let books = []
let nextId = 1

app.get('/books', (req, res) => {
  res.json(books)
})

app.post('/books', (req, res) => {
  const book = { id: nextId++, ...req.body }
  books.push(book)
  res.status(201).json(book)
})

app.put('/books/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = books.findIndex(b => b.id === id)
  if (index === -1) {
    return res.status(404).send()
  }
  books[index] = { id, ...req.body }
  res.json(books[index])
})

app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const index = books.findIndex(b => b.id === id)
  if (index === -1) {
    return res.status(404).send()
  }
  books.splice(index, 1)
  res.status(204).send()
})

app.listen(3000)
