const { exec } = require("child_process");

export const commandControllerConcat = (req, res) => {
  const action = (req.body.action || "") + " --help";

  exec("mycli --help");

  res.send("Command executed");
};
