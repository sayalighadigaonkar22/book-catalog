const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
       title:{
        type: String,
        required: [true, "Book title is required"],
        trim: true,
       } ,
       author:{
        type: String,
        required:[true, "Author name is required"],
        trim: true,
       },
       genre:{
        type: String,
        trim: true,
        enum: [
        "Fiction",
        "Non-Fiction",
        "Science",
        "Technology",
        "History",
        "Biography",
        "Fantasy",
        "Mystery",
        "Romance",
        "Horror",
        "Other",],
        default :"Other",
       },
       publicationYear:{
        type: Number,
        min: [1000, "Publication year seems too old"],
        max: [ new Date().getFullYear(), "Publication year cannot be in the future"]
       },
       availability:{
        type: Boolean,
        default: true,
       },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);