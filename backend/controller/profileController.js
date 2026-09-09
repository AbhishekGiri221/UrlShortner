// import profileServices from '../services/profileServices'
const profileServices  = require("../services/profileServices");
const bcrypt = require("bcrypt");

exports.addUser = async(req,res)=>{
    console.log("came in controller");
    try {

        console.log(`the data i am getting is ${JSON.stringify(req.body)}`);
        const salting = 10;
        const hashPassword = await bcrypt.hash(req.body.password, salting);
        console.log(hashPassword)
        const user = {
            name : req.body.fullName,
            email : req.body.email,
            password: hashPassword,
            profileimage: '/uploads/default/default.avif',
        }

        const result = await profileServices.addUser(user);

        res.status(201).json(result);
    } catch (error) {
        res.status(400).json(error.message);
    }
}

exports.checkUser = async(req,res)=>{
    try {
        const result = await profileServices.checkUser(req.body);

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json(error.message)
    }
}

exports.uploadImage = async(req, res)=>{
    try {
        const result = await profileServices.uploadImage(req.file);

        res.status(200).json(result);
    } catch (error) {
        res.status(400).json(error.message);
    }
}


