const axios = require("axios");

export const serverRequestBranching = async (req, res) => {
  let url = "";

  if (req.query.useDefault === "true") {
    url = "http://default-url.com";
  } else {
    url = req.query.url;
  }

  const response = await axios.get(url);
  return res.json({ data: response.data });
};
