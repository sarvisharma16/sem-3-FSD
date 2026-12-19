const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const booksFilePath = path.join(__dirname, "data", "books.json");
const bookData = JSON.parse(fs.readFileSync(booksFilePath, "utf-8"));

app.use(express.json());

app.get("/api/v1/books", (req, res) => {
    try {
        res.status(200).json({
            status: "success",
            data: {
                books: bookData,
            },
        });
    } catch (error) {
        res.status(500).json({
            status: "fail",
            message: "Internal Server Error",
            reason: error.message,
        });
    }
});

app.get("/api/v1/books/:id", (req, res) => {
    try {
        const book = bookData.find((book) => book.id === Number(req.params.id));

        if (!book) {
            return res.status(404).json({
                status: "fail",
                message: `No book found for id ${req.params.id}.`,
            });
        }

        res.status(200).json({
            status: "success",
            data: {
                book,
            },
        });
    } catch (error) {
        res.status(500).json({
            status: "fail",
            message: "Internal Server Error",
            reason: error.message,
        });
    }
});

app.post("/api/v1/books", async (req, res) => {
    try {
        const newBook = req.body;
        bookData.push(newBook);

        await fs.promises.writeFile(
            booksFilePath,
            JSON.stringify(bookData, null, 2)
        );

        res.status(201).json({
            status: "success",
            data: {
                book: newBook,
            },
        });
    } catch (error) {
        res.status(500).json({
            status: "fail",
            message: "Internal Server Error",
            reason: error.message,
        });
    }
});
app.patch("/api/v1/books/:id", async (req, res)) => {
    let id = req.params.id; //object destructuring
    let bookToUpdate = bookData.find((book) => book.id === id)
    const bookINdex = bookDData.indexOf(bookToUpdate);
    letupdateBook = Object.assign(bookToUpdate, req.body);
    bookData[bookINdex] = updateBook;
    await fs.readFIle("./data/books.json", JSON.stringify(bookData ));




app.listen(8000, () => {
    console.log("server is running...");
});
