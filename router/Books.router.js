import router from "express";
import bookStore from "../utils/bookStore.js";      

const Booksrouter = router();

Booksrouter.get("/books", (req, res) => {
  res.json(bookStore.Books);
});     
Booksrouter.get("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const book = bookStore.Books.find((b) => b.id === bookId);    
    if (book) { 
    res.json(book);
    } else {        
    res.status(404).json({ message: "Book not found" });
    }

});

Booksrouter.post("/books", (req, res) => {
  const newBook = req.body;
  bookStore.Books.push(newBook);
  res.status(201).json({ message: "New book created", book: newBook });
});

Booksrouter.put("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const bookIndex = bookStore.Books.findIndex((b) => b.id === bookId);  
    if (bookIndex !== -1) {
    bookStore.Books[bookIndex] = { ...bookStore.Books[bookIndex], ...req.body };
    res.json({ message: "Book updated", book: bookStore.Books[bookIndex] });
  } else {
    res.status(404).json({ message: "Book not found" });
  }     

}); 

Booksrouter.delete("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const bookIndex = bookStore.Books.findIndex((b) => b.id === bookId);      

    if (bookIndex !== -1) {     
    bookStore.Books.splice(bookIndex, 1);
    res.json({ message: "Book deleted" });
  } else {
    res.status(404).json({ message: "Book not found" });
  } 
});
export default Booksrouter;