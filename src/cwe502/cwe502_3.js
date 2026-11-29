const yaml = require("js-yaml");

export const untrustedDataConcat = (req, res) => {
  const data = req.query.data + " extra_data";

  const deserializedData = yaml.load(data, { schema: yaml.JSON_SCHEMA });
  res.json({ data: deserializedData });
};
