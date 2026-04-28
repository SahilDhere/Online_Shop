const mongoose = require('mongoose');

const cartSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Products",
        required:true
    }
},{timestamps:true})

const cart = mongoose.model('Cart', cartSchema);

module.exports = cart