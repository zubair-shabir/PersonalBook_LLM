 import express from "express"


 const app = express();
 const PORT = process.env.PORT ?? 8080


 app.get("/",(req,res) => {
   res.send("hello World")
 })

 
 app.get("/health",(_req,res) => {
   res.json({status:"ok"})
 })

 app.listen(PORT,() => {
    console.log(`Seerver is running on port : ${PORT}`);
 })