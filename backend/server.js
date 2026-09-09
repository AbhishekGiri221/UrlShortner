// a fucntion in java script is also the object then can have propertied by doining fucntion.property = value 

const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const path = require("path");

require("dotenv").config;

const profileRoute = require('./routes/profileRoute');
const urlRoute = require('./routes/urlShortenRoute');

const app = express();
app.use(cors());
app.use(express.json());  // ---> here the express.json is the middleware function
app.use(express.text());
app.use(profileRoute);
app.use(urlRoute);


// with the help of express.static we can make file public
app.use("/uploads",express.static(path.join(__dirname,"uploads")));


app.listen(process.env.PORT,()=>{
    console.log("listening on port 3000");
});