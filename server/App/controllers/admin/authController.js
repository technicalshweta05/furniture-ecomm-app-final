
const jwt = require("jsonwebtoken");

const authController = {
  login: (req, res) => {
    try {
      const { email, password } = req.body;

      if (
        !email ||
        !password ||
        email !== process.env.ADMIN_EMAIL ||
        password !== process.env.ADMIN_PASSWORD
      ) {
        return res.status(401).send({
          status: false,
          message: "Invalid email or password"
        });
      }

      const token = jwt.sign(
        { role: "admin" },
        process.env.ADMIN_TOKEN_SECRET,
        { expiresIn: "1d" }
      );

      return res.send({
        status: true,
        message: "Login successful",
        token
      });

    } catch (error) {
      console.error("Admin login error:", error);

      return res.status(500).send({
        status: false,
        message: "Unable to login"
      });
    }
  }
};

module.exports = authController;
