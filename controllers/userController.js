import {utilisateurs, creerUtilisateur} from "../models/user.js";

// Nouvel utilisteurr
export function inscrireUtilisateur(req, res) {
    const{nom, email, password} = req.body;
    if (! nom || !email || !password) {
        return res.status(400).json({message : "Tous les champs sont obligatoires"});
    }
    
    const utilisateurExistant = utilisateurs.find(utilisateur => utilisateur.email === email);
    if (utilisateurExistant) {
        return res.status(409).json({
            message: "Cet email existe déjà"});
    }

    const nouvelUtilisateur = creerUtilisateur(nom, email, password);

    return res.status(201).json(nouvelUtilisateur);
}