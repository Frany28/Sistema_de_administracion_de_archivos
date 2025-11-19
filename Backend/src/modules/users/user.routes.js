// src/modules/users/users.routes.js
import { Router } from "express";
import * as usersController from "./users.controller.js";

const router = Router();

// Login
router.post("/login", usersController.login);

// Usuario actual (desde la sesión)
router.get("/me", usersController.getCurrentUser);

// Logout
router.post("/logout", usersController.logout);

export default router;
