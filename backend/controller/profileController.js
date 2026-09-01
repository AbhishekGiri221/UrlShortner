// import profileServices from '../services/profileServices'
const profileServices  = require("../services/profileServices");

exports.uploadImage = async(req, res)=>{
    try {
        const result = await profileServices.uploadImage(req.file);

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json(error.message);
    }
}