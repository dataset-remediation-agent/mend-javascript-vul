const axios = require("axios");

export const serverRequestConcat = async (req, res) => {
  const url = req.query.url + "/extra";

  const response = await axios.get(url);
  return res.json({ data: response.data });
};
