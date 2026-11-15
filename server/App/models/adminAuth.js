
const jwt = require("jsonwebtoken");

const adminAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).send({
        status: false,
        message: "Admin authorization token is required"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.ADMIN_TOKEN_SECRET
    );

    if (decoded.role !== "admin") {
      return res.status(403).send({
        status: false,
        message: "Admin access denied"
      });
    }

    req.admin = decoded;
    next();

  } catch (error) {
    return res.status(401).send({
      status: false,
      message: "Invalid or expired admin token"
    });
  }
};

module.exports = adminAuth;
