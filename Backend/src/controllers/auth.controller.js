const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const tokenBlacklistModel = require('../models/blacklist.model')



/**
 * @name registerUserController
 * @description register a new user, exports username, email and password
 * @route POST /api/auth/register
 * @access Public
 */
async function registerUserController(req,res) {
    const { username, email, password } = req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            message: "Please provide username , email, password."
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        $or: [ {username}, {email} ]   // check multiple conditions using $or operator and if any condition is true
    })

    if(isUserAlreadyExists){
        if(isUserAlreadyExists.username === username){
            return res.status(400).json({
                message: "Username already exists."
            })
        } else {
            return res.status(400).json({
                message: "Email already exists."
            })
        }
    }

    const hash = await bcrypt.hash(password, 10);

    // create a new user in the database after checking all the conditions
    const user = await userModel.create({
        username,
        email,
        password: hash
    })

    // generate a JWT token for the user
    const token = jwt.sign(
        {id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d"}
    )

    // set the token in the cookie
    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully.",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req,res){
    const {email, password} = req.body;

    const user = await userModel.findOne({email});

    if(!user){
        return res.status(400).json({
            message: "Invalid email or password."
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid email or password."
        })
    }

    const token = jwt.sign(
        {id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    // set the token in the cookie
    res.cookie("token", token);

    res.status(200).json({
        message: "User Logged in Successfully.",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access Public
 */
async function logoutUserController(req, res){
    // getting the cookie from body
    const token = req.cookies.token

    //if token exists
    if(token){
        await tokenBlacklistModel.create({token})
    }

    res.clearCookie("token");

    res.status(200).json({
        message: "User logged out successfully."
    })
}


/**
 * @name getMeController
 * @description get the current logged in user details.
 * @access private
 */
async function getMeController(req, res){
    /* req.user.id --> comming from middleware that is decoded value set in authmiddleware */
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User details fetched successfully.",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

module.exports = { registerUserController, loginUserController, logoutUserController, getMeController }