 import express from "express"
 import { toNodeHandler } from "better-auth/node";
 import { auth } from "./lib/auth.js";
 import cors from "cors";
 import { errorHandler } from "./middleware/error-handler.middleware.js";
 import { registerRoutes } from "./routes/index.js";


 const app = express();
 const PORT = process.env.PORT ?? 8080
 const clientUrl = process.env.CLIENT_URL ?? "http://localhost:3000";

 app.use(
  cors({
      origin: clientUrl,
      credentials: true,
  }),
);

 app.all('/api/auth/{*any}', toNodeHandler(auth));
 app.use(express.json());


 app.get("/",(req,res) => {
   res.send("hello World")
 })

 
 app.get("/health",(_req,res) => {
   res.json({status:"ok"})
 })

 registerRoutes(app);

app.use(errorHandler);

 app.listen(PORT,() => {
    console.log(`Seerver is running on port : ${PORT}`);
 })