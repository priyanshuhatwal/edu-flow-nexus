import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  // 1️⃣ Check for token in header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      // 2️⃣ Extract token
      token = req.headers.authorization.split(" ")[1];

      // 3️⃣ Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 4️⃣ Find user from DB and attach to req.user (without password)
      req.user = await User.findById(decoded.id).select("-password");

      // 5️⃣ Continue
      next();
    } catch (error) {
      return res.status(401).json({ 
        success: false,
        message: "Not authorized, invalid token",
        error: error.message
      });
    }
  }

  // 6️⃣ No token found
  if (!token) {
    return res.status(401).json({ 
      success: false,
      message: "Not authorized, no token provided"
    });
  }
};

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "User not found in request" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};
