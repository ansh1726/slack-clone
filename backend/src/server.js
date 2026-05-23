import express from "express";
import cors from "cors";
import mongoose from "mongoose";  
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";

// Connect to MongoDB   
await connectDB();

const app = express();
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.use(cors());
app.use(express.json());

app.listen(ENV.PORT, () => {
    console.log(`Server is running on port ${ENV.PORT}`);
    connectDB();
});

//twC0EkEa5q3Hqk5e