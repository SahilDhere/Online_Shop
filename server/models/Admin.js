// const mongoose = require('mongoose')

// const adminSchema = mongoose.Schema({
//     email:{
//         type:String,
//         required:true
//     },
//     password:{
//         type:String,
//         required:true
//     },
    
// },{timestamps:true})

// const model = mongoose.model('Admin',adminSchema)

// module.exports = model

const mongoose = require('mongoose');

const adminSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    phone: {
        type: String,
        default: "+91 98765 43210"
    },
    address: {
        type: String,
        default: "Pune, Maharashtra, India"
    },
    bio: {
        type: String,
        default: "System Administrator"
    },
    image: {
        type: String, 
        default: ""
    },
    role: {
        type: String,
        default: "admin"
    }
}, { timestamps: true });

// Using 'Admin' as the model name
const model = mongoose.model('Admin', adminSchema);

module.exports = model;