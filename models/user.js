import crypto from "node:crypto";

export const utilisateurs = [];

export function creerUtilisateur(nom, email, password) {
    const utilisateur = {
        id: crypto.randomUUID(),
        nom,
        email,
        password
    };

    utilisateurs.push(utilisateur);

    return utilisateur;
}
