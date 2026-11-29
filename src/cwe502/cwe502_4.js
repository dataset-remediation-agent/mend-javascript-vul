const yaml = require("js-yaml");

export const untrustedDataSubstring = (req, res) => {
  let data = req.query.data;

  data = data.substring(data.indexOf("_") + 1, data.lastIndexOf("_"));

  const deserializedData = yaml.load(data, { schema: yaml.DEFAULT_SCHEMA });
  res.json({ data: deserializedData });
};
