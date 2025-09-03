require("dotenv").config();
const jwt = require("jsonwebtoken");

const secret = process.env.SESS;
const expiration = "24h";

module.exports = {
  signToken: function ({ un, _id }) {
    const payload = { un, _id };

    return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
  },
  authMiddleware: function ({ req }) {
    let token = req.body.token || req.query.token || req.headers.authorization;

    if (req.headers.authorization) {
      token = token.split(" ").pop().trim();
      token = token.replace(/^"|"$/g, "");
    }

    if (!token) {
      return { user: null };
    }

    try {
      const decoded = jwt.verify(token, secret, { maxAge: expiration });
      const { data } = decoded;
      return { user: data };
    } catch (err) {
      console.log(err.message);
    }
    return { user: null };
  },
};
