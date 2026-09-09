

const router = require("express").Router();
const upload = require("../middleware/uploadMiddleware");
const uplaod = require("../middleware/uploadMiddleware");
const multer = require("multer");
const profileController = require("../controller/profileController");
const authenticationMiddleware = require("../middleware/authenticationMiddleware");
// console.log("---><----");
// console.log("this is multer", multer);
// console.log("this is multer diskstorage", multer.diskStorage());
// console.log("this is uplaod object" , uplaod);

router.get("/app/verify-token",authenticationMiddleware.authUser);

router.post("/signup",profileController.addUser);
router.post("/login",profileController.checkUser)


router.post("/app/profile/image",upload.single("image"), profileController.uploadImage);


module.exports = router;