const express = require('express');
const app = express();

app.use(express.json());

const mongoose = require('mongoose');
const Books = require('./BookSchema');

const uri = 'mongodb+srv://<username>:<password>@cluster0.xxxxxxx.mongodb.net';

const databaseConnect = async () => {
  try {
    await mongoose.connect(uri);
    console.log('Successful Connection to MongoDB');
  } catch (error) {
    console.log(error);
  }
};

databaseConnect();


app.get("/books", async (req, res) => {
  const books = await Books.find();
  res.send(books);
});


app.get("/books/:id", async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) {
      return res.status(404).send("Book not found");
    }
    res.send(book);
  } catch (error) {
    res.status(400).send("Invalid Book ID");
  }
});


app.post("/books", async (req, res) => {
  if (!req.body || !req.body.title || !req.body.author) {
    return res.status(400).send("Title and author are required");
  }

  const newBook = await Books.create({
    title: req.body.title,
    author: req.body.author,
    year: req.body.year
  });

  res.status(201).send(newBook);
});


app.delete("/books/:id", async (req, res) => {
  try {
    const book = await Books.findById(req.params.id);
    if (!book) {
      return res.status(404).send("Book not found");
    }

    await book.deleteOne();
    res.send("Book deleted");
  } catch (error) {
    res.status(400).send("Invalid Book ID");
  }
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});


