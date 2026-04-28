const mongoose = require('mongoose');

const favSchema = mongoose.Schema({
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

const Favourite = mongoose.model('Favourite', favSchema);

module.exports = Favourite;