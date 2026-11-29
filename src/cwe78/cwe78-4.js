const { exec } = require("child_process");

export const commandControllerSubstring = (req, res) => {
  const action = req.body.action.substring(
    req.body.action.indexOf("_") + 1,
    req.body.action.lastIndexOf("_")
  );

  exec(action);

  res.send("Command executed");
};
