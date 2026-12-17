const express = require('express');
const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const routes = express.Router();

async function registerUser(req, res) {
    const  {username, email, password, role = "user" }= req.body;
    
    const isUserAlreadyExists = await userModel.findOne({
        // username : username,
        // email : email

        $or: [
            {username},
            {email}
        ]

    })

    if(isUserAlreadyExists){
        return res.status(409).json({
            message : "user already exists"
        })
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hash,
        role
    });

    const token = jwt.sign({
        id  : user._id,
        role : user.role
    },process.env.JWT_SECRET);

    // res.cookie("token",token);

// In your backend auth controller (login & register):
res.cookie('token', token, {
  httpOnly: true,
  secure: false, // Must be false on http://localhost
  sameSite: 'lax', // Allows cookies across localhost ports
});

    
    res.status(200).json({
        message : "user registered successfully",
        user
    }) 
}

async function loginUser(req, res) {
    const {username,email, password} = req.body;

    const user = await userModel.findOne({ 
        $or : [
            {username},
            {email}
        ]
    })
    if(!user){
        return res.status(401).json({
            message : "invalid creditials"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(401).json({
            message : "invalid creditials"
        })
    }

    const token = jwt.sign({
        id : user._id,
        role : user.role,
    },process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        message : "login successfull",
        user
    })

}

async function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message : "logged out successfully"
    });
}

async function getCurrentUser(req, res) {
    res.status(200).json({
        message : "current user fetched",
        user : req.user
    });
}

module.exports = {registerUser, loginUser, logoutUser, getCurrentUser}
