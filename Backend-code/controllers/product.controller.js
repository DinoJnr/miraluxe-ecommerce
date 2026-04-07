const Product = require("../models/Product");
const cloudinary = require("../config/db.js");
const streamifier = require('streamifier');
const DeliveredOrder = require("../models/OrderDelivered.model");
const PendingOrder = require("../models/Order.Model");
const RejectedOrder = require("../models/Rejected.model");
const PendingInquiry = require("../models/Inquiry.model");
const SortedInquiry = require("../models/SortedInquiry.model");

const addProduct = async (req, res) => {
  try {
    console.log("--- Manual Upload Started ---");

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, message: "No images provided" });
    }
    const uploadPromises = req.files.map((file) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "miraluxe_products" },
          (error, result) => {
            if (result) resolve(result.secure_url);
            else {
              console.error("Cloudinary Error:", error);
              reject(error);
            }
          }
        );
        streamifier.createReadStream(file.buffer).pipe(stream);
      });
    });

    const imageUrls = await Promise.all(uploadPromises);


    const safeParse = (data) => {
      try { return data ? JSON.parse(data) : []; } 
      catch (e) { return []; }
    };

    const newProduct = new Product({
      name: req.body.name,
      price: Number(req.body.price),
      currency: req.body.currency,
      quantity: Number(req.body.quantity),
      category: req.body.category,
      subCategory: req.body.subCategory,
      description: req.body.description,
      gender: req.body.gender,
      shippingCost: Number(req.body.shippingCost),
      metaTitle: req.body.metaTitle,
      keywords: req.body.keywords,
      images: imageUrls,
      colors: safeParse(req.body.colors),
      sizes: safeParse(req.body.sizes),
      specs: safeParse(req.body.specs)
    });

    await newProduct.save();
    res.status(201).json({ success: true, message: "Masterpiece Published!", product: newProduct });

  } catch (error) {
    console.log("--- FINAL ERROR LOG ---");
    console.error(error); 
    res.status(500).json({ success: false, error: error.message });
  }
};


const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 }); 
    res.status(200).json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    
    if (!id || id === ":id") {
      return res.status(400).json({ success: false, message: "Invalid Product ID provided" });
    }

    let newImageUrls = [];
    if (req.files && req.files.length > 0) {
      const uploadPromises = req.files.map((file) => {
        return new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "miraluxe_products" },
            (error, result) => {
              if (result) resolve(result.secure_url);
              else reject(error);
            }
          );
          streamifier.createReadStream(file.buffer).pipe(stream);
        });
      });
      newImageUrls = await Promise.all(uploadPromises);
    }

  
    const safeParse = (data) => {
      try { return (data && typeof data === 'string') ? JSON.parse(data) : data || []; } 
      catch (e) { return []; }
    };


    const existingImages = safeParse(req.body.existingImages); 
    const finalImages = [...existingImages, ...newImageUrls];

    
    const updateData = {
      name: req.body.name,
      price: Number(req.body.price),
      currency: req.body.currency,
      quantity: Number(req.body.quantity),
      category: req.body.category,
      subCategory: req.body.subCategory,
      description: req.body.description,
      gender: req.body.gender,
      shippingCost: Number(req.body.shippingCost),
      availability: req.body.availability,
      metaTitle: req.body.metaTitle,
      keywords: req.body.keywords,
      images: finalImages, 
      colors: safeParse(req.body.colors),
      sizes: safeParse(req.body.sizes),
      specs: safeParse(req.body.specs)
    };

    
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ 
      success: true, 
      message: "Masterpiece Updated!", 
      product: updatedProduct 
    });

  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

const getDashboardStats = async (req, res) => {
  try {
   
    const deliveredStats = await DeliveredOrder.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$totalAmount" },
          totalQty: { $sum: { $reduce: {
            input: "$items",
            initialValue: 0,
            in: { $add: ["$$value", "$$this.qty"] } 
          }}}
        }
      }
    ]);

    const revenue = deliveredStats.length > 0 ? deliveredStats[0].totalRevenue : 0;
    const qtyCount = deliveredStats.length > 0 ? deliveredStats[0].totalQty : 0;

    const pendingOrdersCount = await PendingOrder.countDocuments();
    const rejectedOrdersCount = await RejectedOrder.countDocuments();
    const pendingInqCount = await PendingInquiry.countDocuments();
    const sortedInqCount = await SortedInquiry.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        totalRevenue: revenue,
        deliveredQty: qtyCount,
        pendingOrders: pendingOrdersCount,
        rejectedOrders: rejectedOrdersCount,
        pendingInquiries: pendingInqCount,
        sortedInquiries: sortedInqCount
      }
    });
  } catch (error) {
    console.error("📊 Analytics Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard metrics."
    });
  }
}

const deleteProduct = async (req, res)=>{
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json({ success: true, message: "Product deleted from Atelier" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

}


const getAdminProfile = async (req, res) => {
  console.log("Fetching profile for ID:", req.params.id); 
  try {
    const admin = await Admin.findOne({ adminId: req.params.id });
    if (!admin) {
      console.log("Admin not found in DB for ID:", req.params.id);
      return res.status(404).json({ message: "Admin not found" });
    }
    res.status(200).json(admin);
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).json({ message: "Server Error", error });
  }
};
const updateAdminProfile = async (req, res) => {
  try {
    const { fullName, location } = req.body;
    let updateData = { fullName, location };

    if (req.file) {
    
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "miraluxe_admin_avatars" },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        stream.end(req.file.buffer);
      });
      updateData.avatar = result.secure_url;
    }

    const updatedAdmin = await Admin.findOneAndUpdate(
      { adminId: req.params.id },
      { $set: updateData },
      { new: true }
    );

    res.status(200).json(updatedAdmin);
  } catch (error) {
    res.status(500).json({ message: "Update failed", error });
  }
};
module.exports = { addProduct,getProducts , getProductById, updateProduct, getDashboardStats, deleteProduct,getAdminProfile, updateAdminProfile};