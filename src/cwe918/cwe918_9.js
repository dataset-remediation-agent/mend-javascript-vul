const axios = require("axios");

class RequestHandlerState {
  constructor(url) {
    this.url = url;
  }

  async makeRequest() {
    return await axios.get(this.url);
  }
}

export const serverRequestClassState = async (req, res) => {
  // Hosts this feature calls: list every host the application fetches from
  const ALLOWED_HOSTNAMES = ["example.com", "api.example.com"];
  let parsedUrl;
  try {
    parsedUrl = new URL(String(req.query.url));
  } catch (error) {
    return res.status(400).json({ error: "Invalid URL" });
  }
  if (!["http:", "https:"].includes(parsedUrl.protocol)
    || !ALLOWED_HOSTNAMES.includes(parsedUrl.hostname)) {
    return res.status(400).json({ error: "Hostname not allowed" });
  }
  const handler = new RequestHandlerState(parsedUrl.href);
  const response = await handler.makeRequest();
  return res.json({ data: response.data });

};
