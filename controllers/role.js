module.exports = function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: "Login qiling" });
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Ruxsat yo'q" });
    }
    next();
  };
};
