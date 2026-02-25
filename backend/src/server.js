console.log("Zarnain Shaikh")

import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import bookRoutes from "./routes/bookRoutes.js";
import cors from "cors";
dotenv.config()
const app = express();
const PORT = process.env.port || 5000
app.use(cors({
    //origin:"http:/localhost:5173"
}))
// app.get ('/',(req,res)=>{
//     res.status(200).json("Hello")
//     console.log('Hello')
// })
// app.listen(port,() =>{
//     console.log(`http://localhost:${port}`)
// })
app.use(express.json())
app.use("/books", bookRoutes)
connectDB().then(()=>{
    app.listen(PORT, () =>{
        console.log(`http://localhost:${PORT}/books`)
    })
})
