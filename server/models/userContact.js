const mongoose = require('mongoose');

const contactSchema = mongoose.Schema({
    name:{
        type:String,
    },
    email:{
        type:String
    },
    message:{
        type:String
    },
    createdAt: {
        type: Date,
        default: Date.now 
    },
    reply: { type: String, default: "" },
},{timestamps:true})

const userContact = mongoose.model('userContact', contactSchema);

module.exports = userContact;