module.exports = (req, res, next) => {
  const token = req.headers.authorization;
  if (token === "react123") next();
  else res.status(401).json({ error: "No Access" });
};
