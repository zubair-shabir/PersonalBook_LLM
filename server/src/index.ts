 import express from "express"
 import { toNodeHandler } from "better-auth/node";
 import { auth } from "./lib/auth.js";


 const app = express();
 const PORT = process.env.PORT ?? 8080

 app.all('/api/auth/{*any}', toNodeHandler(auth));
 app.use(express.json());


 app.get("/",(req,res) => {
   res.send("hello World")
 })

 
 app.get("/health",(_req,res) => {
   res.json({status:"ok"})
 })

 app.listen(PORT,() => {
    console.log(`Seerver is running on port : ${PORT}`);
 })