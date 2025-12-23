module.exports = function (req, res, next) {
  if (req.user.role !== "trainer") {
    return res.status(403).json({ msg: "Trainer access only" });
  }
  next();
};
