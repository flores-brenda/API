import { utilisateurs } from "../models/user.js";

export function verifierToken(req, res, next) {
  const token = req.headers["x-token"];

  if (!token) {
    return res.status(401).json({ message: "Jeton manquant" });
  }

  const utilisateur = utilisateurs.find(u => u.token === token);

  if (!utilisateur) {
    return res.status(401).json({ message: "Jeton invalide" });
  }

  req.utilisateur = utilisateur;
  
  next();
}