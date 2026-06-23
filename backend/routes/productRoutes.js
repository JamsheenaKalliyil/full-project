const express=require('express');
const authController = require('../controller/authController');
const userAuth = require('../middlewares/userAuth');
const productController = require('../controller/productController');
const isAdmin = require('../middlewares/isAdmin');
const productRouter=express.Router();

productRouter.post('/add-product',userAuth,isAdmin,productController.addPct)
productRouter.get('/view-product/:id',productController.viewPct)
productRouter.get('/view-all-product',productController.viewAllPct)
productRouter.put('/update-product/:id',userAuth,isAdmin,productController.updatePct)
productRouter.delete('/delete-product/:id',userAuth,isAdmin,productController.deletePct)




module.exports=productRouter