const yaml = require("js-yaml");

const deserializeData = (data) => {
  return yaml.load(data, { schema: yaml.DEFAULT_SCHEMA });
};

export const untrustedDataCallChain = (req, res) => {
  const data = req.query.data;
  const deserializedData = deserializeData(data);
  res.json({ data: deserializedData });
};
