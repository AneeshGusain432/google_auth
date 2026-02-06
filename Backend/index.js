import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
const app = express();
const PORT = process.env.PORT || 6000;

import authRoute from "./routes/auth.route.js";
import { connectToDB } from "./config/db.js";

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoute);

connectToDB().then(() => {
  app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
  });
});
