const express=require('express');
const authController = require('../controller/authController');
const userAuth = require('../middlewares/userAuth');
const isAdmin = require('../middlewares/isAdmin');
const authRouter=express.Router();

authRouter.post('/signup',authController.signUp)
authRouter.post('/signin',authController.signIn)
authRouter.get('/profile',userAuth,authController.profile)
authRouter.put('/update',userAuth,authController.updateUser)
authRouter.get('/view-all',userAuth,isAdmin,authController.viewAll)
authRouter.delete('/delete-user',userAuth,authController.deleteUser)



module.exports=authRouter