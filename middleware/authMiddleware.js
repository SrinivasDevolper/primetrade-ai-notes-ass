// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Expect format: "Bearer <token>"
  const token = authHeader.split(" ")[1];
  console.log(token, "token");
  if (!token) {
    return res
      .status(401)
      .json({ message: "Token missing in Authorization header" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded, "decode");
    req.user = decoded.user; // { id }
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ message: "Token expired, please login again" });
    }
    return res.status(401).json({ message: err.message });
  }
};

module.exports = authMiddleware;
