const yaml = require("js-yaml");

class DataProcessor {
  process(data) {
    return yaml.load(data, { schema: yaml.DEFAULT_SCHEMA });
  }
}

export const untrustedDataClass = (req, res) => {
  const data = req.query.data;
  const processor = new DataProcessor();
  const deserializedData = processor.process(data);

  res.json({ data: deserializedData });
};
