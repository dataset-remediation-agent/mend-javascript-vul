const axios = require("axios");

export const serverRequestInplaceConcat = async (req, res) => {
  const response = await axios.get(req.query.url + "/extra_path");

  return res.json({ data: response.data });
};
