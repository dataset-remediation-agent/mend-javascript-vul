const axios = require("axios");

export const serverRequestTernary = async (req, res) => {
  const url =
    req.query.useSecure === "true"
      ? req.query.url + "?secure=true"
      : req.query.url;
  const response = await axios.get(url);
  return res.json({ data: response.data });
};
