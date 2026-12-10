import express from "express";
import { reserverCreneau } from "../controllers/reservationController.js";
import { verifierToken } from "../middlewares/authentMiddleware.js";

const router = express.Router();

router.post("/", verifierToken, reserverCreneau);

export default router;