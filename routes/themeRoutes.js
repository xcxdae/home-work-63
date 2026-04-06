const express = require("express");
const router = express.Router();
const themeController = require("../controllers/themeController");

router.post("/set", themeController.setTheme);

router.get("/get", themeController.getTheme);

module.exports = router;
