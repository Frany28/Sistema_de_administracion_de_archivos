import { Router } from "express";
import * as filesController from "./files.controller.js";

const router = Router();

router.get("/", filesController.listFiles);

export default router;
