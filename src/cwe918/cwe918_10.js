const axios = require("axios");

class RequestHandlerStatic {
  static async makeRequest(url) {
    return await axios.get(url);
  }
}

export const serverRequestClassStatic = async (req, res) => {
  const url = req.query.url;
  const response = await RequestHandlerStatic.makeRequest(url);
  return res.json({ data: response.data });
};
