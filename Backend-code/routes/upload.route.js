const express = require("express");
const router = express.Router();
const uploadController = require("../controllers/upload.controller.js");
const Product = require("../models/Product.js");
const upload = require("../middleware/upload.js");
const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  getDashboardStats,
  deleteProduct,getAdminProfile, updateAdminProfile
} = require("../controllers/product.controller.js");

router.post("/addproduct", upload.array("images", 10), addProduct);
router.get("/allproducts", getProducts);
router.get("/products/:id", getProductById);
router.put("/products/:id", upload.array("images", 10), updateProduct);
router.get("/dashboard-stats", getDashboardStats );
router.delete("/delete/:id", deleteProduct);
router.get("/profile/:id", getAdminProfile);
router.patch("/profile/update/:id", upload.single("avatar"), 
  updateAdminProfile
);
router.patch("/status/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { status: status },
      { returnDocument: "after" }, 
    );

    console.log(`DATABASE UPDATE: Product ${id} is now ${status}`);
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Error", error });
  }
});
module.exports = router;
