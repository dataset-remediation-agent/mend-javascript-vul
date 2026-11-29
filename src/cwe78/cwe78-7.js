const { exec } = require("child_process");

export const commandControllerTernary = (req, res) => {
  const action =
    req.body.useSecure === "true"
      ? req.body.action + " --secure"
      : req.body.action;

  const allowedCommands = ["ls", "pwd", "whoami"];
  if (!allowedCommands.includes(req.body.action)) {
    return res.status(400).send("Invalid action");
  }

  execFile(action);

  res.send("Command executed");
};
