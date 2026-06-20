const jwt = require("jsonwebtoken");
const User = require("../models/User");


const protect = async (req, res, next) => {
console.log("HEADERS:", req.headers);
    let token;


    if (req.headers.authorization) {

        try {

            token = req.headers.authorization.includes(" ")
    ? req.headers.authorization.split(" ")[1]
    : req.headers.authorization;
            console.log("TOKEN:", token);
console.log("SECRET:", process.env.JWT_SECRET);


            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );


            req.user = await User.findById(decoded.id)
                .select("-password");


            next();


        } catch (error) {

            return res.status(401).json({
                message: "Not authorized, invalid token"
            });

        }


    } else {

        return res.status(401).json({
            message: "No token provided"
        });

    }

};


module.exports = protect;