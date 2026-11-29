const axios = require("axios");

class RequestHandler {
  async makeRequest(url) {
    return await axios.get(url);
  }
}

export const serverRequestClass = async (req, res) => {
  const url = req.query.url;
  // Hosts this feature calls: list every host the application fetches from
  const ALLOWED_HOSTNAMES = ["example.com", "api.example.com"];
  let parsedUrl;
  try {
    parsedUrl = new URL(String(url));
  } catch (error) {
    return res.status(400).json({ error: "Invalid URL" });
  }
  if (!["http:", "https:"].includes(parsedUrl.protocol)
      || !ALLOWED_HOSTNAMES.includes(parsedUrl.hostname)) {
    return res.status(400).json({ error: "Hostname not allowed" });
  }
  const handler = new RequestHandler();
  const response = await handler.makeRequest(parsedUrl.href);
  return res.json({ data: response.data });
};
