const axios = require("axios");

const makeRequest = async (url) => {
  return await axios.get(url);
};

export const serverRequestCallChain = async (req, res) => {
  const url = req.query.url;
  const response = await makeRequest(url);
  return res.json({ data: response.data });
};
