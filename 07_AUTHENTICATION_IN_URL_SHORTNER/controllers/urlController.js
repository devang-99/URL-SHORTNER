import Url from "../models/Url.js";
import { generateShortId } from "../utils/generateShortId.js";

export async function createShortUrl(req, res) {
  const { originalUrl } = req.body;
  if (!originalUrl) return res.redirect("/?error=Original+URL+required");

  const shortId = generateShortId();
  const url = new Url({ originalUrl, shortId, user: req.session.userId });
  await url.save();

  res.redirect("/");
}

export async function listUrls(req, res) {
  const urls = await Url.find({ user: req.session.userId });
  res.render("index", { urls, error: req.query.error || null });
}

export async function redirectUrl(req, res) {
  const { shortId } = req.params;
  const url = await Url.findOne({ shortId });
  if (!url) return res.status(404).send("URL not found");
  res.redirect(url.originalUrl);
}
