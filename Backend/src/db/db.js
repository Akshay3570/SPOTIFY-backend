const mongoose = require('mongoose')

async function connectDb() {
    try{
        await mongoose.connect(process.env.MONGO_URI,{
            dbName:"spotify"
        })
        console.log("db connected successfully")
    }catch(err){
        console.log("db connection failed")
    }
}

module.exports = connectDb