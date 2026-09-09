const urlShortenServices = require("../services/urlShortenServices");


exports.createUrl = async (req, res) => {
    console.log("came here");
    try {
        console.log("came here2");
        const result = await urlShortenServices.createUrl(req.body);

        console.log("result in controller is ",JSON.stringify(result));
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json(error.message);
    }
}

exports.getUrl = async (req, res) => {
    try {
        const result = await urlShortenServices.getUrl();

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json(error.message);
    }
}

exports.getOriginalLink = async (req, res) => {
    try {
        // console.log(`req.body si ${JSON.stringify(req.body)}`)
        const result = await urlShortenServices.getOriginalLink(req.body.shortCode);

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json(error.message);
    }
}

exports.deleteLink = async (req, res) => {
    try {
        const result = await urlShortenServices.deleteLink(req.params.id);

        res.status(200).json(result);

    } catch (error) {
        if(error.message == "Link not found"){
            res.status(404).json(error.message);
        }

        else{
            res.status(400).json(error.message);

        }
    }
}