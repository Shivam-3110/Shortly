import express from "express";
import cors from "cors";
import urlRoutes from "./routes/url.routes.js"
import {directedUrl } from "./controllers/url.controller.js";


const app = express();

const allowedOrigins = [
  "https://shortly-victus23.vercel.app/api/url",
  "http://localhost:5173",  
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json())

app.use("/api/url",urlRoutes)
app.get("/:code",directedUrl);
export default app;