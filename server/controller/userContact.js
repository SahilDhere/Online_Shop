// const user = require('../models/userContact');
// const jwt = require('jsonwebtoken');
// const validator = require('validator');

// const addMessage = async(req , res)=>{
//     try {

//         const {name, email, message} = req.body;

//         if(!name){
//             return res.status(400).json({success:false, message:"Username are required"});
//         }
//         if(!email){
//             return res.status(400).json({success:false, message:"Email are required"});
//         }
//         if(!message){
//             return res.status(400).json({success:false, message:"Enter a message "});
//         }

//         if(!validator.isEmail(email)){
//             return res.status(400).json({success:false, message:"Enter a valid email"});
//         }
//        const newUser = await user.create({
//             name, email , message
//         })

//         const token = jwt.sign({email, id:newUser._id}, process.env.SECRET_KEY);

//         console.log(token, newUser)
//         return res.status(200).json({
//             message:"Thank you for contacting us. Our team will get back to you shortly.",
//             token,
//             newUser
//         })


//     } catch (error) {
//         return res.status(500).json({message:"Failed to Post Data", error:error.message})
//     }
// }

// const getUsersMessages = async(req, res)=>{
//     try {
        
//         const getUserMessageList = await user.find();
//         return res.status(200).json({
//             message:"Users Messages List is : ",
//             data:getUserMessageList
//         })

//     } catch (error) {
//         return res.status(500).json({message:'Failed to get User Data', error:error.message});
//     }
// }

// module.exports = {addMessage, getUsersMessages}

const user = require('../models/userContact'); // Ensure path is correct
const validator = require('validator');
const jwt = require('jsonwebtoken');

const addMessage = async (req, res) => {
    try {
        // 1. Extract the createdAt sent from the frontend
        const { name, email, message, createdAt } = req.body;

        // 2. Validation
        if (!name) {
            return res.status(400).json({ success: false, message: "Username is required" });
        }
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" });
        }
        if (!message) {
            return res.status(400).json({ success: false, message: "Enter a message" });
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ success: false, message: "Enter a valid email" });
        }

        const newUser = await user.create({
            name, 
            email, 
            message,
            createdAt: createdAt || new Date() // Fallback to current time if frontend fails
        });

        const token = jwt.sign(
            { email, id: newUser._id }, 
            process.env.SECRET_KEY, 
            { expiresIn: '1d' }
        );

        console.log("New Message Received:", newUser);

        return res.status(200).json({
            success: true,
            message: "Thank you for contacting us. Our team will get back to you shortly.",
            token,
            newUser
        });

    } catch (error) {
        return res.status(500).json({ success: false, message: "Failed to Post Data", error: error.message });
    }
}

const getUsersMessages = async (req, res) => {
    try {
        // Sort by createdAt in descending order (-1) to show newest messages first
        const getUserMessageList = await user.find().sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Users Messages List retrieved successfully",
            count: getUserMessageList.length,
            data: getUserMessageList
        });

    } catch (error) {
        return res.status(500).json({ success: false, message: 'Failed to get User Data', error: error.message });
    }
}

const deleteMessage = async (req, res) => {
    try {
        // CHANGE userContact to user
        const deleted = await user.findByIdAndDelete(req.params.id);
        
        if (!deleted) {
            return res.status(404).json({ success: false, message: "Message not found" });
        }

        res.status(200).json({ success: true, message: "Message deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ADD REPLY (Feedback)
const addReply = async (req, res) => {
    try {
        const { reply } = req.body;
        const updatedMessage = await user.findByIdAndUpdate(
            req.params.id, 
            { reply }, 
            { new: true }
        );
        res.status(200).json({ success: true, data: updatedMessage });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};


const editResponse = async (req, res) => {
    try {
        const { reply } = req.body;
        
        if (!reply) {
            return res.status(400).json({ success: false, message: "Response text cannot be empty" });
        }

        const updatedMessage = await user.findByIdAndUpdate(
            req.params.id, 
            { reply: reply }, 
            { new: true } 
        );

        if (!updatedMessage) {
            return res.status(404).json({ success: false, message: "Message not found" });
        }

        res.status(200).json({ 
            success: true, 
            message: "Response updated successfully", 
            data: updatedMessage 
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { addMessage, getUsersMessages, deleteMessage, addReply, editResponse };