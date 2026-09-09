const { generateToken } = require("../token/generateToken");
const pool = require('../config/db');
const bcrypt = require("bcrypt");

exports.addUser = async(data) =>{

    const result = await pool.query(`INSERT INTO users(name,email,password,profileimage)
                                        VALUES(
                                            $1,$2,$3,$4
                                        ) RETURNING id, name, email, profileimage`,[data.name,data.email,data.password,data.profileimage]);
    
    const newUser = result.rows[0];

    const tokenPayload = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
    }
    const token = generateToken(tokenPayload);
    return {
        token,
        user: newUser
    };
}

exports.checkUser = async(data)=>{
    const result = await pool.query(`SELECT * from users where email = $1`,[data.email]);

    const user = result.rows[0]

    const password = user.password;

    const match  = await bcrypt.compare(data.password, password);

    if(match){
        const tokenData = {
            id : user.id,
            email : user.email,
            password : user.password
        }

        const token = generateToken(tokenData)

        return{
            message : "login successfully",
            token
        }
    }

    else{
        throw new Error("Invalid user");
    }

}

exports.uploadImage = async(file)=>{
    console.log("Image uploaded");

    // console.log(file);

    return `/uploads/profile/${file.filename}`;
}