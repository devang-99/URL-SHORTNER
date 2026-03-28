import express from "express";
import { createShortUrl, listUrls, redirectUrl } from "../controllers/urlController.js";
import { isAuthenticated } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", isAuthenticated, listUrls);
router.post("/shorten", isAuthenticated, createShortUrl);
router.get("/:shortId", redirectUrl);

export default router;
