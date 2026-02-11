const express = require("express");
const router = express.Router();
const { updateLanguage } = require("../controllers/userController");
const auth = require("../middleware/authMiddleware");

router.put("/language", auth, updateLanguage);

module.exports = router;
