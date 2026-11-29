const { exec } = require("child_process");

class CommandExecutorStaticState {
  static action = "";

  static execute() {
    const allowedCommands = ["ls", "pwd", "whoami"];
    if (!allowedCommands.includes(this.action)) {
      throw new Error("Invalid action");
    }
    exec(this.action);
  }
}

export const commandControllerClassStaticState = (req, res) => {
  CommandExecutorStaticState.action = req.body.action || "";
  CommandExecutorStaticState.execute();

  res.send("Command executed");
};
