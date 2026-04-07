const express = require("express");
const auth = require("../Middleware/authMiddleware")
const verifyAdmin = require("../Middleware/verifyAdmin");
const { addProduct, getAllProducts, getProductById, updateProduct, deleteProduct } = require("../Controllers/productController");
const router = express.Router();


router.post("/addProduct",auth,verifyAdmin, addProduct);
router.get("/getAllProducts", getAllProducts);
router.get("/getProductById/:id", getProductById);
router.put("/updateProduct/:id", updateProduct);
router.delete("/deleteProduct/:id", deleteProduct);

module.exports = router;