const { execFile } = require("child_process");

class CommandExecutor {
  execute(action) {
    const allowedCommands = ["ls", "pwd", "whoami"];
    if (!allowedCommands.includes(action)) {
      throw new Error("Invalid action");
    }
    execFile(action);
  }
}

export const commandControllerClass = (req, res) => {
  const executor = new CommandExecutor();
  executor.execute(req.body.action || "");

  res.send("Command executed");
};
