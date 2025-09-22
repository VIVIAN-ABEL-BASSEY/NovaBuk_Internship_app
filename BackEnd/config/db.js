const Mongoose = require("mongoose")
// const connectDB = Mongoose()
 
connectDB = async()=>{
    try{
        await Mongoose.connect(process.env.MONGODB_URL,{
            useNewUrlParser:true,
            useUnifiedTopology:true
        })
        console.log("MongodB sucessfully connected")
    }
    catch(err){console.error(err)}
}

module.exports = connectDB