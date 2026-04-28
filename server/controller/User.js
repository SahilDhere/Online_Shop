const User = require('../models/User')
const validator = require('validator')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const Product = require('../models/Products')

const signup = async (req, res) => {
    try {

        const { name, email, password } = req.body;
        const image = req.file?.filename;

        if (!name) {
            return res.status(400).json({ message: "Username is required" })
        }
        if (!email) {
            return res.status(400).json({ message: "Email is required" })
        }
        if (!password) {
            return res.status(400).json({ message: "Password are required" })
        }
        const user = await User.findOne({ email });

        if (user) {
            return res.status(401).json({ message: "Email is already present" })
        }

        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Enter a valid email" })
        }

        if (password.length < 8) {
            return res.status(400).json({ success: false, message: "Enter a strong password" })
        }

        const hashpwd = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashpwd,
            image: image || null
        })

        const token = jwt.sign({ name, id: newUser._id }, process.env.SECRET_KEY);
        return res.status(200).json({
            message: "succesfully create an Account",
            success: true,
            token,
            user: newUser
        })

    } catch (error) {
        return res.status(500).json({ message: "Failed to create an account", error: error.message })
    }
}

const login = async (req, res) => {
    try {

        const {  email, password } = req.body;

        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Enter a Correct Email" })
        }

        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" })
        }
        if (password.length < 8) {
            return res.status(400).json({ success: false, message: "At least 8 character is required" })
        }

        if (!password) {
            return res.status(400).json({ success: false, message: "Password is required" })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ success: false, message: "Username are not Found" })
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Enter correct Password" })
        }

        if ( email, password && await bcrypt.compare(password, user.password)) {
            let token = jwt.sign({ email, id: user._id }, process.env.SECRET_KEY);

            return res.status(200).json({
                message: "Successfully Logged in",
                success: true,
                token,
                user
            })
        } else {
            return res.status(400).json({ success: false, message: "Enter correct credentials" });
        }

    } catch (error) {
        return res.status(500).json({ message: "Failed to Login ", error: error.message });
    }
}

// const getUserById = async (req, res) => {
//     try {

//         const { id } = req.params;

//         const user = await User.findById(id, 'name email image');

//         if (!user) {
//             return res.status(404).json({ success: false, message: "User not Found" })
//         }

//         return res.status(200).json({
//             success: true,
//             user
//         })

//     } catch (error) {
//         return res.status(500).json({ success: false, message: "Server Error " });
//     }
// }

const getUserById = async (req, res) => {
    try {
        const { id } = req.params;

        // .select("-password") fetches all fields EXCEPT the password
        const user = await User.findById(id).select("-password");

        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "User not Found" 
            });
        }

        return res.status(200).json({
            success: true,
            user // This now contains name, email, image, phone, address, and bio
        });

    } catch (error) {
        console.error("Get User Error:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Server Error while fetching user details" 
        });
    }
};

// const getAllUsers = async (req, res) => {
//     try {
//         const users = await User.find({}, 'name email image');
//         return res.status(200).json(users);
//     } catch (error) {
//         console.error('Error fetching users:', error);
//         return res.status(500).json({ message: 'Server Error' });
//     }
// };

const getAllUsers = async (req, res) => {
    try {
        // We fetch all fields EXCEPT the password. 
        // This automatically includes name, email, image, phone, address, and bio.
        const users = await User.find({}).select("-password");

        if (!users || users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No registered users found"
            });
        }

        return res.status(200).json({
            success: true,
            count: users.length,
            users // Array of user objects
        });

    } catch (error) {
        console.error("Fetch All Users Error:", error);
        return res.status(500).json({
            success: false,
            message: "Server Error while fetching the user directory"
        });
    }
};

// const editProfile = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { name, email, password } = req.body;
//         const image = req.file?.filename;

//         const updateData = {};
//         if (name) updateData.name = name;
//         if (email) updateData.email = email;
//         if (password) updateData.password = await bcrypt.hash(password, 10);
//         if (image) updateData.image = image;

//         const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true });

//         if (!updatedUser) {
//             return res.status(404).json({ message: "User not found" });
//         }

//         return res.status(200).json({
//             success: true,
//             message: "Profile updated successfully",
//             data: updatedUser
//         });

//     } catch (error) {
//         console.error("Edit Profile Error:", error);
//         return res.status(500).json({ message: "Failed to edit the profile", error: error.message });
//     }
// };

const editProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, password, phone, address, bio } = req.body;
        const image = req.file?.filename;
        const updateData = {};
        
        // Basic Info
        if (name) updateData.name = name;
        if (email) updateData.email = email;
        
        // Security Info
        if (password && password.trim() !== "") {
            updateData.password = await bcrypt.hash(password, 10);
        }

        if (phone !== undefined) updateData.phone = phone;
        if (address !== undefined) updateData.address = address;
        if (bio !== undefined) updateData.bio = bio;
        
        // Image Handling
        if (image) updateData.image = image;

        // Update the user
        const updatedUser = await User.findByIdAndUpdate(
            id, 
            { $set: updateData }, 
            { new: true, runValidators: true } 
        ).select("-password");

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {
        console.error("Edit Profile Error:", error);
        return res.status(500).json({ 
            message: "Failed to edit the profile", 
            error: error.message 
        });
    }
};

module.exports = { signup, login, editProfile, getAllUsers, getUserById }

