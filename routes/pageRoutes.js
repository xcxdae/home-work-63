const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", (req, res) => {
  const theme = req.cookies.theme || "light";

  res.render("home", {
    title: "Головна (PUG)",
    theme,
  });
});

router.get("/protected", authMiddleware, (req, res) => {
  const theme = req.cookies.theme || "light";

  res.render("protected", {
    title: "Захищена сторінка",
    theme,
    user: req.user,
  });
});

module.exports = router;
