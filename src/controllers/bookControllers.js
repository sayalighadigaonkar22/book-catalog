const Book = require("../models/book");

const createBook = async (req, res) => {
    try{
        const { title, author , genre, publicationYear, availability } = req.body;
        if (!title || !author){
            return res.status(400).json({ message: "Title and author are required "});
        }

        const bookExists = await Book.findOne({ title , author });
        if (bookExists){
            return res.status(400).json({ message: "This book is already exists in the catalog "});
        }

        const book = await Book.create({
            title , author , genre , publicationYear, availability,
        });

        res.status(201).json({ message: "Book added to catalog successfully ", book });

    }
    catch(error){
        res.status(500).json({ message: error.message });
    }

};

const getAllBooks = async (req, res) => {
  try {
    const { title, author, genre, availability } = req.query;

    let filter = {};

    if (title) {
      filter.title = { $regex: title, $options: "i" };
    }

    if (author) {
      filter.author = { $regex: author, $options: "i" };
    }

    if (genre) {
      filter.genre = genre;
    }

    if (availability !== undefined) {
      filter.availability = availability === "true";
    }

    const books = await Book.find(filter).sort({ createdAt: -1 }); // ← filter added here

    if (books.length === 0) {
      return res.status(404).json({ message: "No books found matching your search" });
    }

    res.status(200).json({
      count: books.length,
      books,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBook = async (req, res) => {
    try{
        const book = await Book.findById(req.params.id);

        if (!book){
            return res.status(404).json({ message: "Book not found "});
        }

        res.status(200).json({ message: "The Book you are looking for is here " , book });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};

const updateBook = async (req, res) => {
    try{
        const book = await Book.findById(req.params.id);

        if (!book){
            return res.status(404).json({ message: "Book not found "});
        }

        const { title, author, genre, publicationYear, availability } = req.body;

        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            {title, author, genre, publicationYear, availability },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: "Book updated successfully",
            book: updatedBook,
        });

    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
};

const deleteBook = async (req, res) =>{
    try{
        const book = await Book.findById(req.params.id);

        if(!book){
            return res.status(404).json({ message: "Book not found"});
        }
        await book.deleteOne();

        res.status(200).json({ message: "Book removed from catalog successfully" });
    }
    catch(error) {
        res.status(500).json({ message: error.message });
    }
};

const toggleAvailability = async (req, res) =>{
    try{
        const book = await Book.findById(req.params.id);

        if (!book){
            return res.status(404).json({ message:"Book not found"});
        }

        book.availability = !book.availability;
        await book.save();

        res.status(200).json({
            message:`Book is now ${book.availability ? "available" : "unavailable (borrowed)"}`,
            book,
        });
    }
    catch(error){
        res.status(500).json({ message: error.message });
    }
}

module.exports = { createBook , getAllBooks , getBook, updateBook, deleteBook, toggleAvailability};