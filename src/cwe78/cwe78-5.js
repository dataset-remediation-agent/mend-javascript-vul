const { exec } = require("child_process");

const executeCommand = (action) => {
  exec(action);
};

export const commandControllerCallChain = (req, res) => {
  const action = req.body.action || "";
  executeCommand(action);

  res.send("Command executed");
};
