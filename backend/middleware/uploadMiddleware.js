const multer = require("multer");
const crypto = require("crypto");
const path = require("path");

// -->. the bewlo is ES type of import <----
// import crypto from "crypto";
// import path from "path";

const storage = multer.diskStorage({
    destination : (req,file,cb) => {
        cb(null,"uploads/profile");
    },

    filename : (req,file,cb) => {
        const extention = path.extname(file.originalname).toLowerCase();
        const filename = `${crypto.randomUUID()}${extention}`;
        
        
        cb(null,filename);
    }
});

const upload = multer({
    storage : storage
});

module.exports = upload;