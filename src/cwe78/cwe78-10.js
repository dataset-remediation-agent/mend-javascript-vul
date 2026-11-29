const { exec } = require("child_process");

class CommandExecutorStatic {
  static execute(action) {
    exec(action);
  }
}

export const commandControllerClassStatic = (req, res) => {
  CommandExecutorStatic.execute(req.body.action || "");

  res.send("Command executed");
};
