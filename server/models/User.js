const mongoose = require('mongoose')

// const userSchema = mongoose.Schema({
//     name:{
//         type:String,
//         required:true
//     },
//     email:{
//         type:String,
//         required:true
//     },
//     password:{
//         type:String,
//         required:true
//     },
//     image:{
//         type:String
//     }
    
// },{timestamps:true})

const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true, // Prevents duplicate accounts
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: "" // Provides a fallback if no image is uploaded
    },
    phone: {
        type: String,
        default: ""
    },
    address: {
        type: String,
        default: ""
    },
    bio: {
        type: String,
        default: ""
    },
    // Optional: Useful for professional apps
    isAdmin: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const model = mongoose.model('User',userSchema)

module.exports = model