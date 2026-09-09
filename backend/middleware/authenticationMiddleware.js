const jwt = require("jsonwebtoken");

exports.authUser = async (req, res, next) => {
    console.log("came in middleware");
    const bearer = req.headers['authorization'];

    console.log(bearer);

    if (!bearer) {
        return res.status(401).json({ message: "token not found" });
    }

    const token = bearer.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log(decoded);
        req.user = decoded;

        return res.status(200).json({ message: "Token is valid", user: decoded });        // next();


    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token", error: error.message });
    }
}