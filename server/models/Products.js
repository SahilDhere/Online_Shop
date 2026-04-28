const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
     name:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Admin'
    }
}, {timestamps:true})

const product = mongoose.model('Products',productSchema)

module.exports = product;