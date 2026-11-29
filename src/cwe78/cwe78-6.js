const { exec } = require("child_process");

export const commandControllerInplaceConcat = (req, res) => {
  exec((req.body.action || "") + " -v");

  res.send("Command executed");
};
