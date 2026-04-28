const express = require("express");
const router = express.Router();

const{ createBook, getAllBooks, getBook, updateBook, deleteBook, toggleAvailability } = require("../controllers/bookControllers");

router.post("/createBook", createBook);
router.get("/getAll", getAllBooks);
router.get("/:id/getOne" , getBook);
router.put("/updatedBook/:id", updateBook);
router.delete("/deleteBook/:id", deleteBook);
router.patch("/:id/availability" ,toggleAvailability);

module.exports = router;