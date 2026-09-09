const router = require("express").Router();
const urlShortenController = require("../controller/urlShortenController");

router.get("/app/links",urlShortenController.getUrl);
router.post("/app/url/shorten",urlShortenController.createUrl);

router.post("/app/findLink", urlShortenController.getOriginalLink);
router.delete("/app/delete/:id", urlShortenController.deleteLink);

module.exports = router;