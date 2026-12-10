import crypto from "node:crypto";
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


// Conexion utilisateur
export function connectUtilisateur(req, res) {
    const {email, password} =req.body;
    const utilisateur = utilisateurs.find(utilisateur => utilisateur.email === email);

    if (!utilisateur || utilisateur.password !== password) {
        return res.status(401).json({message : "Email ou password incorrect"});
    }
    utilisateur.token = crypto.randomUUID();

    return res.status(200).json({message : "Connexion reussie", token: utilisateur.token});
}