import crypto from "crypto";

// Generate a short unique ID using crypto (8 chars)
export const generateShortId = () => {
  return crypto.randomBytes(4).toString("hex");
};
