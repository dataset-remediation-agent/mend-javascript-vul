const axios = require("axios");

class RequestHandlerStaticState {
  static url = "";

  static async makeRequest() {
    return await axios.get(this.url);
  }
}

export const serverRequestClassStaticState = async (req, res) => {
  RequestHandlerStaticState.url = req.query.url;
  const response = await RequestHandlerStaticState.makeRequest();
  return res.json({ data: response.data });
};
