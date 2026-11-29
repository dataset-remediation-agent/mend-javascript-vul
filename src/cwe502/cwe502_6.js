const yaml = require("js-yaml");

export const untrustedDataInplaceConcat = (req, res) => {
  const deserializedData = yaml.load(req.query.data + "_extra", { schema: yaml.JSON_SCHEMA });

  res.json({ data: deserializedData });
};
