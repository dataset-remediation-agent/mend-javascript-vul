const { exec } = require("child_process");

class CommandExecutor {
  execute(action) {
    exec(action);
  }
}

export const commandControllerClass = (req, res) => {
  const executor = new CommandExecutor();
  executor.execute(req.body.action || "");

  res.send("Command executed");
};
