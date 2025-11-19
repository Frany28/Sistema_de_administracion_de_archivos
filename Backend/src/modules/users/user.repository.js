// src/modules/users/users.repository.js

// Simulación de "tabla de usuarios" en memoria.
// Luego se reemplaza con SELECT a MySQL.
const mockUsers = [
  {
    userId: 1,
    fullName: "Admin Sistema",
    email: "admin@empresa.com",
    password: "123456", // SOLO para pruebas
    role: "admin",
    isActive: true,
  },
  {
    userId: 2,
    fullName: "Usuario Operativo",
    email: "user@empresa.com",
    password: "123456",
    role: "user",
    isActive: true,
  },
];

export const findByEmail = async (email) => {
  const user = mockUsers.find((u) => u.email === email);
  return user || null;
};
