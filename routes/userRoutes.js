import express from "express";

import {inscrireUtilisateur,connectUtilisateur} 
from "../controllers/userController.js";

const router = express.Router();

router.post("/register", inscrireUtilisateur);
router.post("/login", connectUtilisateur);

export default router;