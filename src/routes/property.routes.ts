import { Router } from "express";
import * as propertyController from "../controllers/property.controller";

const router = Router();

router.get("/", propertyController.getAllProperties);
router.get("/:slug", propertyController.getPropertyBySlug);
router.post("/", propertyController.createProperty); // if needed

export default router;
