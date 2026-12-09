import express from "express";
import cors from "cors";
import cookie from "cookie-parser";
const app = express();

app.use(express.json());
app.use(cookie());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// here we import route

import { authRoute } from "./router/auth.route.js";
import interviewRoute from "./router/interview.route.js";
app.use("/api/auth", authRoute);
app.use("/api/interview", interviewRoute);
export default app;
