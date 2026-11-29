const axios = require("axios");

export const serverRequestSubstring = async (req, res) => {
  const url = req.query.url.substring(
    req.query.url.indexOf("_") + 1,
    req.query.url.lastIndexOf("_")
  );

  const response = await axios.get(url);
  return res.json({ data: response.data });
};
