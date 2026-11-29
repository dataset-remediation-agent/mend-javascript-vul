const { execFile } = require("child_process");

export const commandController = (req, res) => {
  const action = req.body.action || "";

  const allowedCommands = ["ls", "pwd", "whoami"];
  if (!allowedCommands.includes(action)) {
    return res.status(400).send("Invalid action");
  }

  execFile(action);

  res.send("Command executed");
};
