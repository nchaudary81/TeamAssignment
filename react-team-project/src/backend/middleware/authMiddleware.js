// const jwt = require("jsonwebtoken");

// Pls leav it like this.
// It doesn't change anything in the code.
// We just need to use ES module syntax because our project uses Vite and "type": "module"
import jwt from "jsonwebtoken";

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "You must log in to access this page.",
    });
  }

  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Your authentication information is incorrectly formatted. Please log in again.",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "No authentication token was provided. Please log in again.",
    });
  }

  if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not configured.");
    return res.status(500).json({
      message: "Authentication is temporarily unavailable. Please try again later.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Your session has expired. Please log in again.",
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Your authentication token is invalid. Please log in again.",
      });
    }

    return res.status(401).json({
      message: "Authentication failed. Please log in again.",
    });
  }
}

export default requireAuth;

// module.exports = requireAuth;
