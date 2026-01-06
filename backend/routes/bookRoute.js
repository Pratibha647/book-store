import express from 'express';
const bookRouter= express.Router();
import {Book} from "../models/bookModel.js";

// to create a entry in the schema
bookRouter.post("/", async (req, res) => {
    try {
        if (!req.body.title || !req.body.author || !req.body.publishYear) {
            return res.status(400).send({
                message: "Send all required fields: title, author, publishYear",
            });
        }
        const title = req.body.title;
        const author = req.body.author;
        const publishYear = req.body.publishYear;

        const book = await Book.create({
            title: title,
            author: author,
            publishYear: publishYear
        });

        return res.status(201).send(book);
    } catch (err) {
        res.status(400).send({
            message: "caught an error",
            error: err.message
        })
    }
})

// reuest to get all the book 
bookRouter.get("/", async (req, res) => {
    try {
        const books = await Book.find({});
        return res.status(201).json({
            count: books.length,
            data: books
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).send({
            message: error.message
        })
    }
})

// route to get one book from the database by ID
bookRouter.get("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const book = await Book.findById(id);
        return res.status(201).json(book);
    } catch (error) {
        console.log(error.message);
        res.status(500).send({
            message: error.message
        })
    }
})

// Route for Update a book
bookRouter.put("/:id", async (req, res) => {
    try {
        if (!req.body.title || !req.body.author || !req.body.publishYear) {
            return res.status(400).send({
                message: "Send all required fields: title, author, publishYear"
            });
        };

        const { id } = req.params;
        const result = await Book.findByIdAndUpdate(id, req.body);

        if (!result) {
            return res.status(400).json({
                message: "Book not found"
            })
        }

        return res.status(201).send({
            message: "Book Updated Successfully"
        })
    } catch (error) {
        console.log(error.message);
        res.status(500).send({
            message: error.message
        })
    }
})

// Route to delete a book from the database
bookRouter.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Book.findByIdAndDelete(id);
        if (!result) {
            return res.status(404).json({
                message: "Book not found"
            })
        }
        return res.status(201).send({ message: "book deleted successfully" });
    } catch (err) {
        console.log(err.message);
        return res.status(500).send({
            message: err.message
        })
    }
})

export default bookRouter;