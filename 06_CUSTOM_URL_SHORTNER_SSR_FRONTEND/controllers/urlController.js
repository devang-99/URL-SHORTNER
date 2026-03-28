import Url from "../models/Url.js";
import { generateShortId } from "../utils/generateShortId.js";

// Home Page (Show Form + Table)
export async function renderHome(req, res) {
  const urls = await Url.find();
  res.render("index", { urls });
}

// POST - Create short URL
export async function createShortUrl(req, res) {
  const { originalUrl } = req.body;
  if (!originalUrl) return res.redirect("/?error=Original+URL+required");

  const shortId = generateShortId();
  const newUrl = new Url({ originalUrl, shortId });
  await newUrl.save();

  res.redirect("/"); // reload home page
}

// GET - Redirect by shortId
export async function redirectToUrl(req, res) {
  const { shortId } = req.params;
  const urlDoc = await Url.findOne({ shortId });
  if (!urlDoc) return res.status(404).send("URL not found");

  res.redirect(urlDoc.originalUrl);
}
