import { Router } from "express"
import * as bruxosController from "./../controllers/bruxosController.js";

const router = Router();

router.get("/", bruxosController.listarTodos);

export default router;