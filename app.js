const express = require("express");
const ratelimit = require("express-rate-limit");

const app = express();

const limiter = ratelimit({
    windowMs: 1 * 60 * 1000, // 1 minutes
    max: 2, // limit each IP to 2 requests per windowMs
    message: "Too many requests from this IP, please try again after a minute"
})


app.post("/api/auth/register", limiter, (req, res)=>{


    res.status(201).json({
        message: "user registered"
    })
})



app.listen(3000, ()=>{
    console.log("server is running on port 3000")
})