import Url from "../models/Url.js";
import { generateShortId } from "../utils/generateShortId.js";

// Create a new short URL
export const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl) {
      return res.status(400).json({ error: "Original URL is required" });
    }

    const shortId = generateShortId();

    const newUrl = new Url({ originalUrl, shortId });
    await newUrl.save();

    res.status(201).json({
      message: "Short URL created",
      shortUrl: `http://localhost:3000/${shortId}`,
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Redirect to original URL
export const redirectUrl = async (req, res) => {
  try {
    const { shortId } = req.params;
    const urlEntry = await Url.findOne({ shortId });

    if (!urlEntry) return res.status(404).json({ error: "URL not found" });

    res.redirect(urlEntry.originalUrl);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
