const jwt = require("jsonwebtoken");

module.exports = function auth(req, res, next) {
  try {
    const header = req.headers.authorization; // "Bearer TOKEN"
    if (!header) return res.status(401).json({ message: "Token yo'q" });

    const [type, token] = header.split(" ");
    if (type !== "Bearer" || !token)
      return res.status(401).json({ message: "Token formati noto'g'ri" });

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; 
    next();
  } catch (e) {
    return res.status(401).json({ message: "Token yaroqsiz" });
  }
};
