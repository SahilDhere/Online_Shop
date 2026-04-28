const Product = require('../models/Products');

const getProductById = async(req , res)=>{
    try {

        const {id} = req.params;

        const product = await Product.findById(id);

        if(!product){
            return res.status(404).json({message:'Product not present'})
        }

        return res.status(200).send(product);
        
    } catch (error) {
        return res.status(500).json({message:'Failed to show product details'})
    }
}

module.exports = {getProductById}