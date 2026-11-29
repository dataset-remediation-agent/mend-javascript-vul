const yaml = require("js-yaml");

export const untrustedDataBranching = (req, res) => {
  let data;

  if (req.query.use_default === "true") {
    data = "default: value";
  } else {
    data = req.query.data;
  }

  const deserializedData = yaml.load(data, { schema: yaml.DEFAULT_SCHEMA });
  res.json({ data: deserializedData });
};
