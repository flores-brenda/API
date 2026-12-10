export const utilisateurs = [];

export function creerUtilisateur(nom, email, motDePasse) {
    const utilisateur = {
        id: utilisateurs.length + 1,
        nom,
        email,
        motDePasse
    };

    utilisateurs.push(utilisateur);

    return utilisateur;
}

