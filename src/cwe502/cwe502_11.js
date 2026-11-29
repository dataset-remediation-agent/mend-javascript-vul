const yaml = require("js-yaml");

class DataProcessorStaticState {
  static data = "";

  static process() {
    return yaml.load(this.data, { schema: yaml.DEFAULT_SCHEMA });
  }
}

export const untrustedDataClassStaticState = (req, res) => {
  DataProcessorStaticState.data = req.query.data;
  const deserializedData = DataProcessorStaticState.process();

  res.json({ data: deserializedData });
};
