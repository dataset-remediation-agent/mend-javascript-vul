const yaml = require("js-yaml");

export const untrustedDataInplaceConcat = (req, res) => {
  const deserializedData = yaml.load(req.query.data + "_extra", { schema: yaml.DEFAULT_SCHEMA });

  res.json({ data: deserializedData });
};
