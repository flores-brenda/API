import { horaire } from "../models/horaire.js";

export function reserverCreneau(req, res) {
    if (!req.body) {
        return res.status(400).json({ message: "Body manquant" });
    }
    const creneauId = req.body.creneauId;
    if (typeof creneauId !== "number") {
        return res.status(400).json({ message: "creneauId doit être un nombre" });
    }
    const creneau = horaire.find(c => c.id === creneauId);

    if (!creneau) {
        return res.status(404).json({ message: "Créneau introuvable" });
    }
    if (!creneau.disponible) {
        return res.status(409).json({ message: "Créneau déjà réservé" });
    }
    creneau.disponible = false;
    creneau.reservePar = req.utilisateur.id;
    
    res.status(200).json(creneau);
}