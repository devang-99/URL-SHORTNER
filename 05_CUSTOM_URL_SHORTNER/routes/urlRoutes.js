import express from "express";
import { createShortUrl, redirectUrl } from "../controllers/urlController.js";

const router = express.Router();

// Create short URL
router.post("/shorten", createShortUrl);

// Redirect
router.get("/:shortId", redirectUrl);

export default router;
