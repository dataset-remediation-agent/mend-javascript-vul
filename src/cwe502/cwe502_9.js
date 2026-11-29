const yaml = require("js-yaml");

class DataProcessorStateful {
  constructor(data) {
    this.data = data;
  }

  process() {
    return yaml.load(this.data, { schema: yaml.DEFAULT_SCHEMA });
  }
}

export const untrustedDataClassState = (req, res) => {
  const data = req.query.data;
  const processor = new DataProcessorStateful(data);
  const deserializedData = processor.process();

  res.json({ data: deserializedData });
};
