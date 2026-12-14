import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { genrateToken } from "../utils/genrateToken.js";


//register (Admin Only)
export const userRegister = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        

        const exits = await User.findOne({ email });
        if (exits) return res.status(400).json({ message: "User already exits" });

        const user = await User.create({ name, email, password, role: "admin" });
        res.status(201).json({
            success: true,
            message: "Admin registered successfully",
            user: { id: user._id, name: user.name, email: user.email }
        })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}




// =======================
// LOGIN USER
// =======================
export const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    // 🔥 Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    // 🔥 Normalize email
    email = email.toLowerCase().trim();

    // 🔥 Find user
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 🔥 Compare password (use model method)
    const isMatch = await bcrypt.compare(password, user.password);
    // OR (recommended)
    // const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // 🔥 Generate token
    const token = genrateToken(user);

    // 🔥 Success response
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        email: user.email,
      },
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};




//logout
export const logoutUser = async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: "Logout successful(remove token from client)"
        })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}


//profile
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");
        res.status(200).json({ success: true, user })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}