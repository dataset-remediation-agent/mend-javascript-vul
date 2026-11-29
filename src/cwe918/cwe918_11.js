const axios = require("axios");

class RequestHandlerStaticState {
  static url = "";

  static async makeRequest() {
    return await axios.get(this.url);
  }
}

export const serverRequestClassStaticState = async (req, res) => {
  // Hosts this feature calls: list every host the application fetches from
  const ALLOWED_HOSTNAMES = ["example.com", "default-url.com"]; // adjust as needed

  const { url } = (req && req.query) || {};
  let parsedUrl;
  try {
    parsedUrl = new URL(String(url));
  } catch (error) {
    return res.status(400).json({ error: "Invalid URL" });
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol) || !ALLOWED_HOSTNAMES.includes(parsedUrl.hostname)) {
    return res.status(400).json({ error: "Hostname not allowed" });
  }
  RequestHandlerStaticState.url = parsedUrl.href;
  const response = await RequestHandlerStaticState.makeRequest();
  return res.json({ data: response.data });
};
