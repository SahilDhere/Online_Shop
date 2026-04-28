const Admin = require('../models/Admin.js');
const validator = require('validator');
const product = require('../models/Products.js')
const jwt = require('jsonwebtoken')
const upload = require('../middleware/upload.js')
const bcrypt = require('bcrypt')

const getAdminProfile = async (req, res) => {
    try {
        // req.user.id comes from your auth middleware
        const admin = await Admin.findById(req.user.id).select('-password');
        if (!admin) {
            return res.status(404).json({ success: false, message: 'Admin not found' });
        }
        res.status(200).json({ success: true, admin });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching profile', error: error.message });
    }
};

// --- NEW: UPDATE ADMIN PROFILE ---
const updateAdminProfile = async (req, res) => {
    try {
        // 1. ADD 'role' HERE
        const { name, phone, address, bio, role } = req.body; 
        
        // 2. ADD 'role' TO THE OBJECT BEING SAVED
        const updateData = { name, phone, address, bio, role };

        // If a new profile image is uploaded via Multer
        if (req.file) {
            updateData.image = req.file.filename;
        }

        const updatedAdmin = await Admin.findByIdAndUpdate(
            req.user.id,
            { $set: updateData },
            { new: true, runValidators: true } // runValidators ensures the role matches your enum if you have one
        ).select('-password');

        res.status(200).json({ 
            success: true, 
            message: 'Profile updated successfully', 
            admin: updatedAdmin 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Update failed', error: error.message });
    }
};

const createAdmin = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            return res.status(400).json({ success: false, message: 'Admin already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newAdmin = new Admin({
            name, // Now included
            email,
            password: hashedPassword,
        });

        await newAdmin.save();

        const token = jwt.sign(
            { email: newAdmin.email, id: newAdmin._id }, 
            // process.env.JWT_SECRET,
             process.env.SECRET_KEY, 
            { expiresIn: '1d' }
        );

        res.status(201).json({ success: true, message: 'Admin created', token });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Creation failed', error: error.message });
    }
};

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

  
    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(400).json({ success: false, message: 'Admin not found' });
    }

  
    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid password' });
    }

    
    // const token = jwt.sign({ email: admin.email, id: admin._id }, process.env.JWT_SECRET);
    const token = jwt.sign({ email: admin.email, id: admin._id }, process.env.SECRET_KEY);


    res.json({ success: true, token, email });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

const getProduct = async(req, res)=>{
    try {

        const getData = await product.find();
        
        if(getData.length == 0){
            return res.status(400).json({success:false, message:'Products is empty'})
        }
        return res.status(200).json({
            message:"Product Details is : ",
            product:getData
        })

        
    } catch (error) {
        return res.status(500).json({message:'Failed To Show Product Details '})
    }
}

const getProductByIdForEdit = async (req, res) => {
    try {
        const id = req.params.id;

        const productData = await product.findById(id);

        if (!productData) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        return res.status(200).json(productData);

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: 'Failed to fetch product details'
        });
    }
};


const addProduct = async(req, res)=>{
    try {

        const {name, description, price, category} = req.body;
        const image = req.file?.filename

        if(!name || !description || !price || !category || !image){
            return res.status(400).json({success:false, message:"Plase fill up all the details of product"})
        }
        
        // const imagePath = `images/${req.file.filename}`;

        const addProduct = new product({
            name, 
            description,
            price,
            category,
            image:image,
            createdBy:req.user.id
        })
        console.log(addProduct)

        const data = await addProduct.save();
        return res.status(200).json({
            message:"Product Details is : ",
            product:data
        })

        
    } catch (error) {
        return res.status(500).json({message:"Failed to Insert Product Details", error:error.message})
    }
}


const EditProduct = async(req, res)=>{
    try {

        const {id} = req.params;

        const {name, description, price, category,image} = req.body;

        const editProduct = await product.findByIdAndUpdate(id, {...req.body}, {new:true});
        console.log(editProduct)
        return res.status(200).json({
            success:true, 
            message:"Edit Product Details Succesfully",
            product:editProduct
        });
        
    } catch (error) {
        return res.status(500).json({message:'Failed to Update Product Details ', error:error.message})
    }
}

const deleteProduct = async(req , res)=>{
    try {

        const {id} = req.params;

        const deleteProduct = await product.findByIdAndDelete(id);

        return res.status(200).json({success:true, message:"Succesfully Delete the Product Details"})
        
    } catch (error) {
        return res.status(500).json({message:'Failed to Delete Product Details ', error:error.message})
    }
}

module.exports = {createAdmin, adminLogin, addProduct, EditProduct, deleteProduct, getProduct, getProductByIdForEdit, getAdminProfile, updateAdminProfile}