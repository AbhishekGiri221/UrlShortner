

const router = require("express").Router();
const upload = require("../middleware/uploadMiddleware");
const uplaod = require("../middleware/uploadMiddleware");
const multer = require("multer");
const profileController = require("../controller/profileController");

// console.log("---><----");
// console.log("this is multer", multer);
// console.log("this is multer diskstorage", multer.diskStorage());
// console.log("this is uplaod object" , uplaod);

router.post("/app/profile/image",upload.single("image"), profileController.uploadImage);


module.exports = router;