import crypto from "node:crypto";

export const utilisateurs = [];

export function creerUtilisateur(nom, email, motDePasse) {
    const utilisateur = {
        id: crypto.randomUUID(),
        nom,
        email,
        motDePasse
    };

    utilisateurs.push(utilisateur);

    return utilisateur;
}
