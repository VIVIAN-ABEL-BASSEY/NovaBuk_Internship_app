require("dotenv").config()
const cors = require("cors")
const express = require("express")
const app = express()
const Port = process.env.Port
const connectDB = require("./config/db")
// middleware
app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}))
app.use(express.json())
connectDB()
console.log("workigg")
// Routes
app.get("/", (req,res)=>{
    res.send("Welcome to NovaBuk")
})
app.use('/api/auth', require('./routes/auth'))
app.use('/api/bookings', require('./routes/booking'))


app.listen(Port, ()=>{
    console.log(`Server running on port ${Port}`)
})