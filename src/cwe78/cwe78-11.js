const { exec } = require("child_process");

class CommandExecutorStaticState {
  static action = "";

  static execute() {
    exec(this.action);
  }
}

export const commandControllerClassStaticState = (req, res) => {
  CommandExecutorStaticState.action = req.body.action || "";
  CommandExecutorStaticState.execute();

  res.send("Command executed");
};
