import { Router } from "express";
import {
  getAll,
  getOne,
  create,
  update,
  remove,
} from "../controllers/appointment.controller.js";
import { validateId } from "../middlewares/validateId.js";

const router = Router();

router.get("/", getAll);
router.post("/", create);
router.get("/:id", validateId, getOne);
router.put("/:id", validateId, update);
router.delete("/:id", validateId, remove);

export default router;