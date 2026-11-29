const { exec } = require("child_process");

class CommandExecutorStatic {
  static execute(action) {
    // Restrict execution to a fixed set of allowed commands to prevent command injection.
    const allowedCommands = {
      list: "ls",
      status: "uptime",
    };

    const cmd = allowedCommands[action];
    if (!cmd) {
      throw new Error("Invalid command");
    }

    exec(cmd);
  }
}

export const commandControllerClassStatic = (req, res) => {
  CommandExecutorStatic.execute(req.body.action || "");

  res.send("Command executed");
};
