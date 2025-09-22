const express = require("express")
const router = express.Router()
const bcrypt = require("bcryptjs")
const jwt = require('jsonwebtoken')
const User = require('../models/User')

router.post('/signUp', async(req,res)=>{
   const {name,email,password}= req.body;
   try{
    // to check if user already exit
   let user = await User.findOne({email})
   if (user) return res.status(400).json({"msg":"User already exist"})
    //  to hash password
   const salt = await bcrypt.genSalt(10)
   const hashedPassword = await bcrypt.hash(password,salt)
    // create new user
    user = new User({name, email, password:hashedPassword})
    await user.save()
    // generate jwt
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET, {expiresIn:'7d'})
    res.json({token,user:{id:user._id,name:user.name, email:user.email,password:user.password}
    })
   }catch(err){
    console.error(err.message)
    res.status(500).send("Server error")
   }
})

router.post('/signIn', async(req,res)=>{
    const {name, email, password} = req.body;
    try{
        // check if user exit
        let user = await User.findOne({email})
        if (!user) return res.status(400).json({msg:"Invalid credentials"})
        // compare password
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({msg:"Invalid password"})
        // generating token
        const token = await jwt.sign({id:user._id},process.env.JWT_SECRET, {expiresIn:'7d'})
        res.json({token, user:{name:user.name,email:user.email}})
    }catch(err){
        console.error(err.message)
        res.status(500).send("server error")
    }
})
module.exports= router