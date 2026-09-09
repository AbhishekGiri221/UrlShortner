const crypto = require("crypto");

function shortCode(){

    return crypto.randomBytes(5).toString("base64");
}

module.exports = shortCode;