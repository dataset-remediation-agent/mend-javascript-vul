const { exec } = require("child_process");

export const commandControllerTernary = (req, res) => {
  const action =
    req.body.useSecure === "true"
      ? req.body.action + " --secure"
      : req.body.action;

  exec(action);

  res.send("Command executed");
};
