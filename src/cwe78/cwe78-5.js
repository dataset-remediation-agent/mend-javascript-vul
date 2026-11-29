const { execFile } = require("child_process");

const executeCommand = (action) => {
  const allowedCommands = ["ls", "pwd", "whoami"];
  if (!allowedCommands.includes(action)) {
    throw new Error("Invalid action");
  }
  execFile(action);
};

export const commandControllerCallChain = (req, res) => {
  const action = req.body.action || "";
  executeCommand(action);

  res.send("Command executed");
};
