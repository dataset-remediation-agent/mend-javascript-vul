const axios = require("axios");

export const serverRequestInplaceConcat = async (req, res) => {
  // Hosts this feature calls: list every host the application fetches from
  const ALLOWED_HOSTNAMES = ["example.com", "api.example.com"];
  const rawUrl = String(req.query.url || "");
  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl + "/extra_path");
  } catch (error) {
    return res.status(400).json({ error: "Invalid URL" });
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)
      || !ALLOWED_HOSTNAMES.includes(parsedUrl.hostname)) {
    return res.status(400).json({ error: "Hostname not allowed" });
  }

  const response = await axios.get(parsedUrl.href);

  return res.json({ data: response.data });
};
