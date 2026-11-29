const axios = require("axios");

class RequestHandler {
  async makeRequest(url) {
    return await axios.get(url);
  }
}

export const serverRequestClass = async (req, res) => {
  const url = req.query.url;
  const handler = new RequestHandler();
  const response = await handler.makeRequest(url);
  return res.json({ data: response.data });
};
