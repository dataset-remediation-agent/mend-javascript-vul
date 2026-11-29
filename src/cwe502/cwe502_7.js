const yaml = require("js-yaml");

export const untrustedDataTernary = (req, res) => {
  const data =
    req.query.use_default === "true"
      ? req.query.data + "_default"
      : req.query.data;

  const deserializedData = yaml.load(data, { schema: yaml.DEFAULT_SCHEMA });
  res.json({ data: deserializedData });
};
