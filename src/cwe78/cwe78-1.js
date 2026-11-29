const { exec } = require("child_process");

export const commandController = (req, res) => {
  const action = req.body.action || "";
  exec(action);

  res.send("Command executed");
};
