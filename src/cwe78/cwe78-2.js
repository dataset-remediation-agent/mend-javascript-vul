const { exec } = require("child_process");

export const commandControllerBranching = (req, res) => {
  let action = "";

  if (req.body.useDefault === "true") {
    action = "ls";
  } else {
    action = req.body.action || "";
  }

  if (action !== "ls") {
    return res.status(400).send("Invalid action");
  }

  exec("ls");

  res.send("Command executed");
};
