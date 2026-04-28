// const Advertisement = require('../../models/Display_Core/Advertisement');
// const fs = require('fs');
// const path = require('path');

// // Helper function to safely delete files without crashing
// const safeUnlink = (imageName) => {
//     if (!imageName) return;
//     // Update this to point to your 'public' folder
//     const filePath = path.join(__dirname, '../../public/images', imageName); 
    
//     if (fs.existsSync(filePath)) {
//         try {
//             fs.unlinkSync(filePath);
//         } catch (err) {
//             console.error("Error deleting file:", err);
//         }
//     }
// };
// // 1. Create New Ad
// const addAd = async (req, res) => {
//     try {
//         const { brandName, tagline, link, position, endDate } = req.body;
//         const image = req.file ? req.file.filename : null;

//         if (!image) return res.status(400).json({ success: false, message: "Image is required" });

//         const newAd = new Advertisement({ brandName, tagline, link, position, endDate, image });
//         await newAd.save();
//         res.status(201).json({ success: true, message: "Ad Published Successfully", ad: newAd });
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // 2. Update/Edit Ad (NEW)
// const updateAd = async (req, res) => {
//     try {
//         const { brandName, tagline, link, position } = req.body;
//         const ad = await Advertisement.findById(req.params.id);
        
//         if (!ad) return res.status(404).json({ success: false, message: "Ad not found" });

//         let imageName = ad.image;

//         // If a new file is uploaded, delete the old one first
//         if (req.file) {
//             safeUnlink(ad.image); // Safe check added here
//             imageName = req.file.filename;
//         }

//         const updatedAd = await Advertisement.findByIdAndUpdate(
//             req.params.id,
//             { brandName, tagline, link, position, image: imageName },
//             { new: true }
//         );

//         res.status(200).json({ success: true, message: "Ad Updated Successfully", ad: updatedAd });
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // 3. Get All Ads
// const getAds = async (req, res) => {
//     try {
//         const ads = await Advertisement.find().sort({ createdAt: -1 });
//         res.status(200).json({ success: true, ads });
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // 4. Track Click
// const trackClick = async (req, res) => {
//     try {
//         await Advertisement.findByIdAndUpdate(req.params.id, { $inc: { 'stats.clicks': 1 } });
//         res.status(200).json({ success: true });
//     } catch (error) {
//         res.status(500).json({ success: false });
//     }
// };

// // 5. Delete Ad (Fixed for ENOENT)
// const deleteAd = async (req, res) => {
//     try {
//         const ad = await Advertisement.findById(req.params.id);
//         if (ad) {
//             safeUnlink(ad.image); // Uses the safe check helper
//             await Advertisement.findByIdAndDelete(req.params.id);
//             return res.status(200).json({ success: true, message: "Ad Removed" });
//         }
//         res.status(404).json({ success: false, message: "Ad not found" });
//     } catch (error) {
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// module.exports = { addAd, updateAd, trackClick, deleteAd, getAds };

const Advertisement = require('../../models/Display_Core/Advertisement');
const fs = require('fs');
const path = require('path');

// Helper function to safely delete files without crashing
const safeUnlink = (imageName) => {
    if (!imageName) return;
    const filePath = path.join(__dirname, '../../public/images', imageName); 
    
    if (fs.existsSync(filePath)) {
        try {
            fs.unlinkSync(filePath);
        } catch (err) {
            console.error("Error deleting file:", err);
        }
    }
};

// 1. Create New Ad (Updated with Address, Phone, Description)
const addAd = async (req, res) => {
    try {
        const { brandName, tagline, description, address, phone, link, position, endDate } = req.body;
        const image = req.file ? req.file.filename : null;

        if (!image) return res.status(400).json({ success: false, message: "Image is required" });

        const newAd = new Advertisement({ 
            brandName, 
            tagline, 
            description, // New Field
            address,     // New Field
            phone,       // New Field
            link, 
            position, 
            endDate, 
            image 
        });

        await newAd.save();
        res.status(201).json({ success: true, message: "Ad Published Successfully", ad: newAd });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. Update/Edit Ad (Updated with new fields)
const updateAd = async (req, res) => {
    try {
        const { brandName, tagline, description, address, phone, link, position } = req.body;
        const ad = await Advertisement.findById(req.params.id);
        
        if (!ad) return res.status(404).json({ success: false, message: "Ad not found" });

        let imageName = ad.image;

        if (req.file) {
            safeUnlink(ad.image); 
            imageName = req.file.filename;
        }

        const updatedAd = await Advertisement.findByIdAndUpdate(
            req.params.id,
            { 
                brandName, 
                tagline, 
                description, // Update included
                address,     // Update included
                phone,       // Update included
                link, 
                position, 
                image: imageName 
            },
            { new: true }
        );

        res.status(200).json({ success: true, message: "Ad Updated Successfully", ad: updatedAd });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. Get All Ads (Remains mostly the same, includes new fields by default)
const getAds = async (req, res) => {
    try {
        const ads = await Advertisement.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, ads });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 4. Track Click (Existing)
const trackClick = async (req, res) => {
    try {
        await Advertisement.findByIdAndUpdate(req.params.id, { $inc: { 'stats.clicks': 1 } });
        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false });
    }
};

// 5. Track View (New: Call this when the Modal opens or Ad scrolls into view)
const trackView = async (req, res) => {
    try {
        await Advertisement.findByIdAndUpdate(req.params.id, { $inc: { 'stats.views': 1 } });
        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false });
    }
};

// 6. Delete Ad
const deleteAd = async (req, res) => {
    try {
        const ad = await Advertisement.findById(req.params.id);
        if (ad) {
            safeUnlink(ad.image);
            await Advertisement.findByIdAndDelete(req.params.id);
            return res.status(200).json({ success: true, message: "Ad Removed" });
        }
        res.status(404).json({ success: false, message: "Ad not found" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { addAd, updateAd, trackClick, trackView, deleteAd, getAds };