// import  Express,{Request,Response,NextFunction}  from "express";
// import {logger} from './middleware/logger ';
// import {error} from './middleware/error'



// const app = Express();
// const Port = 3000;

// // Use middleware to parse JSON
// app.use(Express.json());
// app.use('/api',bookRoutes),logger,error;

// app.listen(Port, () => {
// console.log(`your  server is running! http://localhost:${Port}`)
// });



// import express, { Request, Response, NextFunction } from "express";
// import { logger } from "./middleware/logger";
// import { error } from "./middleware/error";
// import bookRoutes from "./routes/bookRoutes";

// const app = express();
// const Port = 3000;

// // Middleware to parse JSON
// app.use(express.json());

// // Custom middlewares (must be used before routes)
// app.use(logger);

// // Routes
// app.use("/api", bookRoutes);

// // Global error handler (must be last)
// app.use(error);

// app.listen(Port, () => {
//   console.log(`🚀 Server running at http://localhost:${Port}`);
// });



import express, { Request, Response, NextFunction } from "express";
import { logger } from "./middleware/logger";
import { error } from "./middleware/error";
import bookRoutes from "./routes/bookRoutes";



const app = express();
const Port = 3000;

app.use(express.json());
app.use(logger);
app.use("/api", bookRoutes);
app.use(error);









app.listen(Port, () => {
  console.log(`🚀 Server running at http://localhost:${Port}`);
});
