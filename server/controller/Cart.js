const Cart = require('../models/CartSchema')

const addToCart = async (req, res) => {
  try {
    const { userId, productId } = req.body;

    const existCart = await Cart.findOne({ userId, productId });

    if (existCart) {
      return res.status(400).json({ message: "Item already in cart" });
    }

    const newCartItem = new Cart({
      userId,
      productId,
    });

    await newCartItem.save();

    return res.status(200).json({
      message: "Added To Cart",
      cartItem: newCartItem,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to Add to Cart" });
  }
};


const getUserCart = async (req, res) => {
  try {

    const { userId } = req.params;

    const cardItem = await Cart.find({ userId }).populate("productId");
    return res.json(cardItem);

  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: "Server Error" })
  }
}

const removeCart = async (req, res) => {
  try {
    const { cartItemId } = req.params;
    await Cart.findByIdAndDelete(cartItemId);
    return res.json({ message: "Item removed from cart" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Failed to remove item from cart" });
  }
};


module.exports = { addToCart, getUserCart, removeCart }