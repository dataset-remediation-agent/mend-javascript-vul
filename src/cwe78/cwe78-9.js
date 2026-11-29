const { execFile } = require("child_process");

class CommandExecutorState {
  constructor(action) {
    this.action = action;
  }

  execute() {
    // The commands this feature offers; anything else is refused
    const allowedCommands = ["ls", "pwd", "whoami"];
    if (!allowedCommands.includes(this.action)) {
      throw new Error("Invalid action");
    }
    execFile(this.action);
  }
}

export const commandControllerClassState = (req, res) => {
  const executor = new CommandExecutorState(req.body.action || "");
  executor.execute();

  res.send("Command executed");
};
