const express = require("express")
const router = express.Router()
const Booking = require("../models/Booking")
const jwt = require("jsonwebtoken")

function auth(req,res,next){
    const authHeader = req.header("Authorization")
    if (!authHeader) return res.status(401).send("no token, authorization denied")
    const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded.id
        next()
    }catch(err){
    res.status(400).json({msg:"Token invalid"})
}
}

router.post("/",auth, async(req,res)=>{
    const {date, time, notes} = req.body;
    try{
        const newBooking = new Booking({
            user: req.user,
            date,
            time,
            notes
        })
        const booking = await newBooking.save()
        res.json(booking)
    }catch(err){
        console.error(err.message)
        res.status(500).send("server error")
    }
})


router.get("/",auth, async(req,res)=>{
    try{
        const bookings = await Booking.find({user: req.user})
        .populate("user", "name email")
        res.json(bookings)
    }catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
})

module.exports = router