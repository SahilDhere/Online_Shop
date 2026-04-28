const mongoose = require('mongoose')

const db = async()=>{
    try {
        
        await mongoose.connect(process.env.CONNECTION_STRING)
        console.log('congrats! connect with database')

    } catch (error) {
        console.log("Failed to connect with Database")
    }
}

module.exports = db;