// const Product = require('../models/Product');

// // --- GET ALL PRODUCTS (For the Shop & Admin List) ---
// const getAllProducts = async (req, res) => {
//   try {
//     const products = await Product.find({});
//     res.status(200).json(products);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching products", error: error.message });
//   }
// };

// // // --- TOGGLE PRODUCT STATUS (The Publish/Unpublish Logic) ---
// // const toggleProductStatus = async (req, res) => {
// //   try {
// //     const { id } = req.params;
// //     const { status } = req.body;

// //     const updatedProduct = await Product.findByIdAndUpdate(
// //       id,
// //       { status: status },
// //       { returnDocument: 'after' } // Keeps Mongoose happy and warning-free
// //     );

// //     if (!updatedProduct) {
// //       return res.status(404).json({ message: "Product not found" });
// //     }

// //     res.status(200).json(updatedProduct);
// //   } catch (error) {
// //     res.status(500).json({ message: "Error updating status", error: error.message });
// //   }
// // };

// module.exports = {
// //   getAllProducts,
// //   toggleProductStatus
// };