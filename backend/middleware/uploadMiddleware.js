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

const fileFilter = (req,file,cb) =>{
    const alloweType = /jpeg|jpg|png|webp/; // it a regext syntax /.../ and | define OR   and expressions have .test() built in method to compare
    const extentionName = alloweType.test(path.extname(file.originalname).toLocaleLowerCase());
    const mimeType = alloweType.test(file.mimeType);

    if(extentionName && mimeType){
        return( cb(null,true))
    }

    cb(new Error("Only image files (JPEG, JPG, PNG, WEBP) are allowed!"));
}

const upload = multer({
    storage : storage,
    fileFilter: fileFilter,
    limits : {filesize: 2 * 1024 * 1024}
    // limits: {
    //fileSize: 2000000, // Multer looks specifically for the key 'fileSize'
    // files: 5,          // Max number of files
    // fields: 10         // Max number of non-file form fields
});

module.exports = upload;