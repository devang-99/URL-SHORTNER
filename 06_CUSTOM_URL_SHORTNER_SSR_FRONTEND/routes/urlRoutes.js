import express from "express";
import { renderHome, createShortUrl, redirectToUrl } from "../controllers/urlController.js";

const router = express.Router();

router.get("/", renderHome);            // render homepage with table
router.post("/shorten", createShortUrl); // form submission
router.get("/:shortId", redirectToUrl);  // redirect

export default router;
