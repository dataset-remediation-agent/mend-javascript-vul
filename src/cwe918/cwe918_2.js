const axios = require("axios");

export const serverRequestBranching = async (req, res) => {
  let url = "";

  if (req.query.useDefault === "true") {
    url = "http://default-url.com";
  } else {
    url = req.query.url;
  }

  // Hosts this feature calls: list every host the application fetches from
  const ALLOWED_HOSTNAMES = ["default-url.com"];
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
