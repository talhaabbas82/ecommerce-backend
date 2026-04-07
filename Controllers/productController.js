const product = require("../models/productModel");

const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    if (!name || !description || !price || !category || !stock) {
      return res.status(400).send({ message: "please fill all the fields" });
    }
      const newProduct = await product.create({
        name,
        description,
        price,
        category,
        stock
      });
     res.status(201).send({
        message: "Product added successfully",
        product: newProduct,
      });
    
  } catch (error) {
    res.send({
        message : "wrong coding for me",
        err: error.message
    })
  }
};

const getAllProducts = async (req,res) => {
    try {
        const products = await product.find();
        res.status(200).send({
            message: "Products fetched successfully",
            products,
        })
    } catch (error) {
        res.status(500).send({
            message: "Failed to fetch products",    
            error: error.message,
        })
    }
}

const getProductById = async (req,res) => {
    try {
        const foundProduct = await product.findById(req.params.id);
        if(!foundProduct){
            return res.status(404).send({message: "Prosuct is not found"});
        }
        res.status(200).send({
            message: "product find successfully",
            foundProduct,
        })
    } catch (error){
       res.status(500).send({
        message: "Faild to find product",
        error : error.message,
       })
    }
};


const updateProduct = async (req,res) => {
    try {
        const updateProduct = await product.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!updateProduct) {
            return res.status(404).send({message : "Product is not found"});
        };
        res.status(200).send({
            message: "Product updated successfully",
            updateProduct,
        })
    } catch (error) {
       res.status(500).send({
        message: "Failed to update product",
        error: error.message,
       })
    }
};

const deleteProduct = async (req,res) => {
    try {
        const deleteProduct = await product.findByIdAndDelete(req.params.id);
        if(!deleteProduct) {
            return res.status(404).send({message : "Product is not found"});
        }
        res.status(200).send({
            message: "product deleted successfully",
            deleteProduct,

        })
    } catch (error) {
        res.status(500).send({
            message: "failed to delete product",
            error: error.message,
        })
    }
}



module.exports = {addProduct,getAllProducts,getProductById,updateProduct,deleteProduct};