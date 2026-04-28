const express = require("express");
const bookRoutes = require("./routes/bookRoutes");

const app = express();

app.use(express.json());

app.use("/api/books", bookRoutes);

app.get("/server", (req, res) =>{
    res.json({ message: "Book Catalog API is Running" });
})

module.exports = app;