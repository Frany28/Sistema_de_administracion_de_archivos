// src/modules/users/users.controller.js
import * as usersService from "./users.service.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await usersService.login(email, password);

    // Guardar datos básicos del usuario en la sesión
    req.session.user = {
      userId: user.userId,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    };

    return res.json({
      success: true,
      data: req.session.user,
      message: "Inicio de sesión exitoso.",
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCurrentUser = (req, res) => {
  if (!req.session || !req.session.user) {
    return res.status(401).json({
      success: false,
      message: "No hay usuario en sesión.",
    });
  }

  return res.json({
    success: true,
    data: req.session.user,
  });
};

export const logout = (req, res) => {
  req.session.destroy(() => {
    return res.json({
      success: true,
      message: "Sesión cerrada correctamente.",
    });
  });
};
