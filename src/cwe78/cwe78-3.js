const { exec } = require("child_process");

export const commandControllerConcat = (req, res) => {
  const action = (req.body.action || "") + " --help";

  exec(action);

  res.send("Command executed");
};
