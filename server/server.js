const express = require('express')
const app = express();

const dotenv = require('dotenv')
dotenv.config()

const port = process.env.PORT || 3000;

const cors = require('cors');

// Database connection
const db = require('./config/dbConnection.js')
db()

// Models
const User = require('./models/User.js')
User()

const Admin = require('./models/Admin.js')
Admin()

const product = require('./models/Products.js')
product()

const userContact = require('./models/userContact.js')
userContact()

const cart = require('./models/CartSchema.js')
cart()

const Favourite = require('./models/Favourites.js')
Favourite()

// Middlewares
app.use(express.json());
app.use(cors())
app.use(express.static('public'));                          // For files and images
app.use('/userAuth',require('./routes/User.js'))            // For users
app.use('/admin', require('./routes/Admin.js'))             // for Admin
app.use('/usercontact', require('./routes/userContact.js')) // for User contact
app.use('/product', require('./routes/Product.js'))         // For Products
app.use('/api/cart', require('./routes/Cart.js'))           // For cart
app.use('/api/fav', require('./routes/Favourite.js'))
app.use('/api/admin/slider', require('./routes/Display_Core/sliderRoute.js')) 
app.use('/api/admin/ads', require('./routes/Display_Core/adRoute.js')) 

app.use('/api/user/payment', require('./routes/Orders/orderRoutes.js'))


app.listen(port, ()=>{
    console.log(`server is running on port ${port}`)
})