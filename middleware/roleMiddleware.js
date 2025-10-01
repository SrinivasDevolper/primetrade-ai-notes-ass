const allowedRoles = (...roles) => {
  const allowed = roles.map((r) => String(r).toLowerCase());
  return (req, res, next) => {
    const userRole = req.user?.role && String(req.user.role).toLowerCase();
    console.log(userRole, "userRole");
    if (!userRole || !allowed.includes(userRole)) {
      return res
        .status(403)
        .json({ message: "Access denied: insufficient permissions" });
    }
    next();
  };
};

module.exports = allowedRoles;
