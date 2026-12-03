const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) {
    console.warn("JWT verification failed: Authorization header missing");
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const token = authHeader.replace("Bearer ", "");
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    console.info("JWT verified for user:", verified.id || verified.__id || "unknown");
    next();
  } catch (err) {
    console.warn("JWT verification failed:", err.message);
    res.status(400).json({ error: "Invalid token" });
  }
};

module.exports = verifyToken;
