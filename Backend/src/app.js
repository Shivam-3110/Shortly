import express from "express";
import cors from "cors";
import urlRoutes from "./routes/url.routes.js"
import {directedUrl } from "./controllers/url.controller.js";


const app = express();
app.use(cors());
app.use(express.json())

app.use("/api/url",urlRoutes)
app.get("/:code",directedUrl);
export default app;