const Product = require("../models/productModel");

const productController={
    addPct:async(req,res)=>{
        try {
            const {name,description,price,image}=req.body;
             if(!name || !description || !price || !image){
                return res.json({
                    message:"incomplete data"
                })
            }
            const product=await Product.create({
                name,
                description,
                price,
                image
            })
           
            return res.status(200).json({
                message:"product added",
                 product
            })

        } catch (error) {
            return res.send(error)
        }
    },
    viewPct:async(req,res)=>{
        try {
            const {id}=req.params;
             
            const product=await Product.findById(id)
           
            return res.status(200).json({
                message:"product viewed",
                 product
            })

        } catch (error) {
            return res.send(error)
        }
    },
     viewAllPct:async(req,res)=>{
        try {
            
             
            const products=await Product.find()
           
            return res.status(200).json({
                message:" All product viewed",
                 products
            })

        } catch (error) {
            return res.send(error)
        }
    },
     deletePct:async(req,res)=>{
        try {
            const {id}=req.params;
             
            const deleteProductData=await Product.findByIdAndDelete(id)
           const products=await Product.find()
            return res.status(200).json({
                message:"product deleted",
                 products
            })

        } catch (error) {
            return res.send(error)
        }
    },
     updatePct:async(req,res)=>{
        try {
            const {id}=req.params;
            const updatedData=req.body;
             
            const product=await Product.findByIdAndUpdate(id,updatedData,{new:true})
           
            return res.status(200).json({
                message:"product updated",
                 product
            })

        } catch (error) {
            return res.send(error)
        }
    },

}


module.exports=productController