// app.js
import express from "express";
import session from "express-session";
import cors from "cors";
import "dotenv/config";

import filesRoutes from "./src/modules/files/files.routes.js";
import usersRoutes from "./src/modules/users/users.routes.js";

const app = express();

// CORS – permite cookies y peticiones desde el frontend
app.use(
  cors({
    origin: true, // en producción puedes poner: ["https://tu-frontend.com"]
    credentials: true, // necesario para enviar cookies
  })
);

app.use(express.json());

// Si algún día usas proxy/NGINX en producción, esto ayuda con cookies secure
app.set("trust proxy", 1);

// Configuración de sesión
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", // solo HTTPS en prod
      sameSite: "lax",
    },
  })
);

// Rutas principales
app.use("/api/files", filesRoutes);
app.use("/api/users", usersRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
