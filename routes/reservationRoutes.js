import express from "express";
import { reserverCreneau } from "../controllers/reservationController.js";

const router = express.Router();

router.post("/", reserverCreneau);

export default router;