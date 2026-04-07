const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const registerAdmin = async (req, res) => {
  try {
    const { adminId, email, password } = req.body;

    
    if (!adminId || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

   
    const existingAdmin = await Admin.findOne({
      $or: [{ email: email }, { adminId: adminId }],
    });

    if (existingAdmin) {
      if (existingAdmin.email === email) {
        return res
          .status(400)
          .json({ message: "This email is already registered." });
      }
      if (existingAdmin.adminId === adminId) {
        return res.status(400).json({
          message:
            "Conflict: This Admin ID already exists. Please refresh and try again.",
        });
      }
    }

    
    const newAdmin = await Admin.create({
      adminId,
      email,
      password,
    });

    res.status(201).json({
      message: "Admin registered successfully!",
      admin: {
        adminId: newAdmin.adminId,
        email: newAdmin.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error during registration." });
  }
};
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

   
    const admin = await Admin.findOne({ email });
    if (!admin) {
     
      return res
        .status(401)
        .json({ message: "Invalid credentials. Access Denied." });
    }

  
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Invalid credentials. Access Denied." });
    }

    
    const token = jwt.sign(
      { id: admin._id, adminId: admin.adminId },
      process.env.JWT_SECRET || "miraluxe_secret_key_2026",
      { expiresIn: "8h" }, 
    );

  
    res.status(200).json({
      message: "Access Granted. Welcome to the Atelier.",
      token,
      admin: {
        email: admin.email,
        adminId: admin.adminId,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error during authentication." });
  }
};

module.exports = { registerAdmin, loginAdmin };
