import express from "express";
import { listerCreneaux } from "../controllers/creneauController.js";
import { verifierToken } from "../middlewares/authentMiddleware.js";

const router = express.Router();

router.get("/", verifierToken, listerCreneaux);

export default router;