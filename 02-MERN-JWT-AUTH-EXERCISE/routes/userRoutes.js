
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

// Protected User Profile Route
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        message: "User profile accessed successfully",
        user: req.user
    });
});

module.exports = router;
