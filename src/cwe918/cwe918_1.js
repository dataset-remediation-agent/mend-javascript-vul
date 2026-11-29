const axios = require("axios");

export const serverRequest = async (req, res) => {
  const url = req.query.url;
  const response = await axios.get(url);
  return res.json({ data: response.data });
};
