const User = require("../models/authModel");

const jwt = require("jsonwebtoken");

const auth = async (req, res,next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            res.status(500).send({message: "No token provided"});
        }
        const decoded = jwt.verify(token, process.env.jWT_SECRET);
        req.user = await User.findById(decoded.id).select("-password");
        next();
    } catch (error) {
        res.status(500).send({message: "Invalid token"});
    }

}


module.exports = auth;