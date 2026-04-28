const Favourite = require('../models/Favourites');

const addToFavourite = async (req, res) => {
    try {

        const { userId, productId } = req.body;

        const existFav = await Favourite.findOne({ userId, productId });

        if (existFav) {
            return res.status(400).json({ message: "Already in Favourites" })
        }

        const newFav = new Favourite({
            userId, productId
        })
        await newFav.save();

        return res.status(200).json({
            message: 'Added To Favourite',
            favourite: newFav
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Server Error" })
    }
}

const getUserFavourite = async (req, res) => {
    try {

        const { userId } = req.params;

        const favourite = await Favourite.find({ userId }).populate("productId")

        return res.json(favourite);

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" })
    }
}

const removeFavourite = async (req, res) => {
    try {

        const { cartItemId } = req.params;

        await Favourite.findByIdAndDelete(cartItemId);
        return res.json({ message: "Item removed from Favourite" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" })
    }
}

module.exports = { addToFavourite, getUserFavourite, removeFavourite }