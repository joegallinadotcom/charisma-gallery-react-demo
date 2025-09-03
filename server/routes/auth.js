const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { User } = require("../models");

const secret = process.env.SESS;
const expiration = "24h";

router.post("/login", async (req, res) => {
  const { un, pw } = req.body;

  try {
    const user = await User.findOne({ un });

    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const validPw = await bcrypt.compare(pw, user.pw);
    if (!validPw) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign({ data: { _id: user._id, un: user.un } }, secret, {
      expiresIn: expiration,
    });

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
