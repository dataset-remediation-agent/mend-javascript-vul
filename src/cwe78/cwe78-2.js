const { exec } = require("child_process");

export const commandControllerBranching = (req, res) => {
  let action = "";

  if (req.body.useDefault === "true") {
    action = "ls";
  } else {
    action = req.body.action || "";
  }

  exec(action);

  res.send("Command executed");
};
