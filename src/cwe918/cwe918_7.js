const axios = require("axios");

export const serverRequestTernary = async (req, res) => {
  const url =
    req.query.useSecure === "true"
      ? req.query.url + "?secure=true"
      : req.query.url;
  const ALLOWED_HOSTNAMES = ["example.com", "api.example.com"];
  let parsedUrl;
  try {
    parsedUrl = new URL(String(url));
  } catch (error) {
    return res.status(400).json({ error: "Invalid URL" });
  }
  if (!["http:", "https:"].includes(parsedUrl.protocol) || !ALLOWED_HOSTNAMES.includes(parsedUrl.hostname)) {
    return res.status(400).json({ error: "Hostname not allowed" });
  }
  const response = await axios.get(parsedUrl.href);
  return res.json({ data: response.data });
};
