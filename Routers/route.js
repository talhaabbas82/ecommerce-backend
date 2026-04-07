const express = require("express");
const { Signup, Login, logout } = require("../Controllers/authConnection");
const auth = require("../Middleware/authMiddleware");
const router = express.Router();

router.post("/Signup", Signup);
router.post("/Login", Login);
router.post("/logout",logout);
router.get("/profile",auth, (req,res) => {
    res.send({message: "User profile", user: req.user});
})

module.exports = router;
