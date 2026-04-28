// const Slider = require('../../models/Display_Core/Slider')

// const getSliders = async (req, res) => {
//     try {
//         const sliders = await Slider.find({ isDeleted: false })
//             .sort({ createdAt: -1 }); // Show newest first

//         res.json({ success: true, sliders });
//     } catch (error) {
//         res.json({ success: false, message: error.message });
//     }
// };

// const addSlider = async (req, res) => {
//     try {
//         const { title, link } = req.body;
//         const imageFile = req.file ? req.file.filename : null;

//         if (!imageFile) {
//             return res.json({ success: false, message: "Image is required" });
//         }

//         // FIX: Use req.user (from your authMiddleware) instead of req.body
//         const adminId = req.user.id || req.user._id;

//         const newSlider = new Slider({
//             title,
//             link,
//             image: imageFile,
//             createdBy: adminId, // Correctly assigns the ID from the token
//         });

//         await newSlider.save();
//         res.json({ success: true, message: "Slider added successfully" });
//     } catch (error) {
//         res.json({ success: false, message: error.message });
//     }
// };

// const updateSlider = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const adminId = req.user.id || req.user._id; // Get ID from token

//         const updateData = {
//             ...req.body,
//             updatedBy: adminId // Tracking who edited via token
//         };

//         if (req.file) {
//             updateData.image = req.file.filename;
//         }

//         await Slider.findByIdAndUpdate(id, updateData);
//         res.json({ success: true, message: "Slider updated" });
//     } catch (error) {
//         res.json({ success: false, message: error.message });
//     }
// };

// const deleteSlider = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const adminId = req.user.id || req.user._id; 

//         await Slider.findByIdAndUpdate(id, { 
//             isDeleted: true,
//             updatedBy: adminId 
//         });
//         res.json({ success: true, message: "Slider removed from view" });
//     } catch (error) {
//         res.json({ success: false, message: error.message });
//     }
// };

// module.exports = { addSlider, updateSlider, deleteSlider, getSliders };

const Slider = require('../../models/Display_Core/Slider');
const fs = require('fs');
const path = require('path');

// 1. Get Sliders (Updated to find all, since isDeleted is no longer used)
const getSliders = async (req, res) => {
    try {
        const sliders = await Slider.find().sort({ createdAt: -1 });
        res.json({ success: true, sliders });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// 2. Add Slider (No changes needed here)
const addSlider = async (req, res) => {
    try {
        const { title, link } = req.body;
        const imageFile = req.file ? req.file.filename : null;

        if (!imageFile) {
            return res.json({ success: false, message: "Image is required" });
        }

        const adminId = req.user.id || req.user._id;

        const newSlider = new Slider({
            title,
            link,
            image: imageFile,
            createdBy: adminId,
        });

        await newSlider.save();
        res.json({ success: true, message: "Slider added successfully" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


const updateSlider = async (req, res) => {
    try {
        const { id } = req.params;
        const adminId = req.user.id || req.user._id; // Get ID from token

        const updateData = {
            ...req.body,
            updatedBy: adminId // Tracking who edited via token
        };

        if (req.file) {
            updateData.image = req.file.filename;
        }

        await Slider.findByIdAndUpdate(id, updateData);
        res.json({ success: true, message: "Slider updated" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};


// 3. Delete Slider (Direct/Permanent Delete)
const deleteSlider = async (req, res) => {
    try {
        const { id } = req.params;

        // Find the slider first to get the image filename
        const slider = await Slider.findById(id);

        if (!slider) {
            return res.json({ success: false, message: "Slider not found" });
        }

        // --- OPTIONAL: Delete the actual image file from storage ---
        const imagePath = path.join(__dirname, '../../public/images', slider.image); 
        // Adjust the path above to match your actual uploads folder
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }

        await Slider.findByIdAndDelete(id);

        res.json({ success: true, message: "Slider permanently deleted" });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

module.exports = { addSlider, updateSlider, deleteSlider, getSliders };