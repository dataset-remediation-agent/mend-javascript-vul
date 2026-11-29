const { exec } = require("child_process");

class CommandExecutorState {
  constructor(action) {
    this.action = action;
  }

  execute() {
    exec(this.action);
  }
}

export const commandControllerClassState = (req, res) => {
  const executor = new CommandExecutorState(req.body.action || "");
  executor.execute();

  res.send("Command executed");
};
