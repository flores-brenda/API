import { horaire } from "../models/horaire.js";

export function reserverCreneau(req, res) {
    const creneauId = req.body.creneauId;
    const creneau = horaire.find(c => c.id === creneauId);

    if (!creneau) {
        return res.status(404).json({ message: "Créneau introuvable" });
    }
    if (!creneau.disponible) {
        return res.status(409).json({ message: "Créneau déjà réservé" });
    }
    creneau.disponible = false;
    res.status(200).json(creneau);
}