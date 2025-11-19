// src/middlewares/auth.js

export const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }

  return res.status(401).json({
    success: false,
    message: "No has iniciado sesión.",
  });
};

export const isAdmin = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === "admin") {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "No tienes permisos para esta acción.",
  });
};
