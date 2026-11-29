const yaml = require("js-yaml");

export const untrustedData = (req, res) => {
  const data = req.query.data;
  const deserializedData = yaml.load(data, { schema: yaml.DEFAULT_SCHEMA });
  res.json({ data: deserializedData });
};
