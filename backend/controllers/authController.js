import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

// Register user (customer or laundry_person)
export const registerUser = async (req, res) => {
  try {
    console.log("Signup request body:", req.body);
    const { email, password, role, name, shopName, phone, address, openingHours, description, imageUrl } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Build user object
    const userData = { email, password: hashedPassword, role, name };

    // Add extra fields if role is laundry_person
    if (role === "laundry_person") {
      userData.shopName = shopName;
      userData.phone = phone;
      userData.address = address;
      userData.openingHours = openingHours;
      userData.description = description;
      userData.imageUrl = imageUrl;
    }

    // Create new user
    const user = await User.create(userData);

    // Generate token
    const jwtSecret = process.env.JWT_SECRET || "dev_jwt_secret";
    if (!process.env.JWT_SECRET) console.warn("⚠️ JWT_SECRET not set. Using development fallback secret. Do NOT use in production.");

    const token = jwt.sign(
      { id: user._id, role: user.role },
      jwtSecret,
      { expiresIn: "1d" }
    );

    console.log("Generated Token:", token);

    res.status(201).json({
      message: "User registered successfully",
      token,
      role: user.role
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Generate token
    const jwtSecret = process.env.JWT_SECRET || "dev_jwt_secret";
    if (!process.env.JWT_SECRET) console.warn("⚠️ JWT_SECRET not set. Using development fallback secret. Do NOT use in production.");

    const token = jwt.sign(
      { id: user._id, role: user.role , email : user.email},
      jwtSecret,
      { expiresIn: "1d" }
    );
    console.log("Generated Token:", token);
    res.json({
      message: "Login successful",
      token,
      role: user.role,
      email :user.email
    });

    
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
