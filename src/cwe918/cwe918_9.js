const axios = require("axios");

class RequestHandlerState {
  constructor(url) {
    this.url = url;
  }

  async makeRequest() {
    return await axios.get(this.url);
  }
}

export const serverRequestClassState = async (req, res) => {
  const handler = new RequestHandlerState(req.query.url);
  const response = await handler.makeRequest();
  return res.json({ data: response.data });
};
