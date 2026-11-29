const yaml = require("js-yaml");

class DataProcessorStatic {
  static process(data) {
    return yaml.load(data, { schema: yaml.JSON_SCHEMA });
  }
}

export const untrustedDataClassStatic = (req, res) => {
  const deserializedData = DataProcessorStatic.process(req.query.data);

  res.json({ data: deserializedData });
};
