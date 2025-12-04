



// import { Router } from "express";

// import { getAllBooks,getById } from "../controller/book_contoller";



// const route = Router();


// route.get('/books',getAllBooks);
// route.get('/book/id:',getById)

// export default  route;

// http://localhost:3000/api/Book   post create code
// http://localhost:3000/api/Books  get all code
// http://localhost:3000/api/Book/1   update by id
// http://localhost:3000/api/Book/1 delete by id

import { Router } from "express";
import {
  getAllBooks,
  getById,
  createBook,
  updateBook,
  deleteBook
} from "../controller/book_contoller";

const route = Router();

route.get("/books", getAllBooks);
route.get("/book/:id", getById);
route.post("/book", createBook);
route.put("/book/:id", updateBook);
route.delete("/book/:id", deleteBook);

export default route;

