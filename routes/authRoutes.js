const protect = require("../middleware/authMiddleware");
const express = require("express");

const { registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, (req,res)=>{

    res.json({

        message:"You are allowed to see this",
        user:req.user

    });

});

module.exports = router;