// import  {Request,Response}  from "express";
// import { title } from "process";

// const Books =[
//     {id:1,title:"php",author:"mansoor"},
//     {id:2,title:"html",author:"ali"}
// ];

// type booktypes={
// id:number,
// title:string,
// author:string
// }
 
// export function getAllBooks(req:Request, res:Response){
//     const resobj ={
//         message:"data fectched succesfully",
//         data:"Mark"

//     }
//     res.status(200).json(resobj)


// }

// export const getById=(req:Request,res:Response)=>{
//     const bookID:number = Number(req.params.id);
//     if(!bookID){
//         return res.status(400).send({message:"book Id is requied"})
//     }
//     const book =Books.find((book:{id:number,title:string,author:string})=>book.id===bookID);
//     if(!book){
//         return res.status(404).json({
//             message:"Book not found"
//         });
//     }
//     res.status(200).json({message:"Book found",data:book})
// }



import { Request, Response } from "express";


type BookType = {
  id: number;
  title: string;
  author: string;
};


let Books: BookType[] = [
  { id: 1, title: "php", author: "mansoor" },
  { id: 2, title: "html", author: "ali" },
  { id: 3, title: "js", author: "zubair" }
];


export function getAllBooks(req: Request, res: Response) {
  return res.status(200).json({
    message: "Data fetched successfully",
    data: Books,
  });
}


export const getById = (req: Request, res: Response) => {
  const bookID = Number(req.params.id);

  if (!bookID) {
    return res.status(400).json({ message: "Book ID is required" });
  }

  const book = Books.find((b) => b.id === bookID);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  return res.status(200).json({
    message: "Book found",
    data: book,
  });
};



export const createBook = (req: Request, res: Response) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: "Title and Author are required" });
  }

  const newBook: BookType = {
    id: Books.length + 1,
    title,
    author,
  };

  Books.push(newBook);

  return res.status(201).json({
    message: "Book created successfully",
    data: newBook,
  });
};

export const updateBook = (req: Request, res: Response) => {
  const bookID = Number(req.params.id);
  const { title, author } = req.body;

  const bookIndex = Books.findIndex((b) => b.id === bookID);

  if (bookIndex === -1) {
    return res.status(404).json({ message: "Book not found" });
  }

  
  Books[bookIndex] = {
    ...Books[bookIndex],
    title: title ?? Books[bookIndex].title,
    author: author ?? Books[bookIndex].author,
  };

  return res.status(200).json({
    message: "Book updated successfully",
    data: Books[bookIndex],
  });
};

export const deleteBook = (req: Request, res: Response) => {
  const bookID = Number(req.params.id);

  const book = Books.find((b) => b.id === bookID);

  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }

  Books = Books.filter((b) => b.id !== bookID);

  return res.status(200).json({
    message: "Book deleted successfully",
    deletedId: bookID,
  });
};

