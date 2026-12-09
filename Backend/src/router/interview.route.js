import express from "express";
import authUser from "../middlewares/auth.middleware.js";
import interviewController from "../controllers/interviewController.controller.js";
import upload from "../middlewares/file.middlewares.js";
const interviewRoute = express.Router();

interviewRoute.post(
  "/",
  authUser,
  upload.single("resume"),
  interviewController,
);

export default interviewRoute;
