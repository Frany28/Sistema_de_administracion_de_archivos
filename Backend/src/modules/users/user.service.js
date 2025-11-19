// src/modules/users/users.service.js
import * as usersRepository from "./users.repository.js";

export const login = async (email, password) => {
  const user = await usersRepository.findByEmail(email);

  if (!user) {
    throw new Error("Usuario no encontrado.");
  }

  // Aquí todavía no usamos hash, es solo para pruebas de flujo
  if (user.password !== password) {
    throw new Error("Credenciales inválidas.");
  }

  if (!user.isActive) {
    throw new Error("El usuario está inactivo.");
  }

  return user;
};
