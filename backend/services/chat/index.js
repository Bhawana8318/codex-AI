
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import router from "./routes/chat.routes.js";

dotenv.config();

const port = process.env.PORT
const app = express();

app.use(express.json()); 
app.use("/",router)

app.get("/", (req, res) => {
  res.json({ message: "hello from chat" });
});


const startServer = async () => {
  try {
    console.log("Connecting to database...");

    await connectDb();

    console.log("Database connected successfully");

    app.listen(port, () => {
      console.log(`chat server started at port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
