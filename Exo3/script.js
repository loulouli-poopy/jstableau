
let tab = ['julie', 'mary', ' anna', 'marie anene ', 'celine','lola','annita', 'asmina','marissa','amina',
    'marion','marina','lisa','cecilia','annie','rainati','ennissa','anais','rasmina','toula'
];

//on declarer un prompt pour savoir uel prenom supprimer
let prenomRecherche = prompt("Entrez le prénom à supprimer :");
let index = tab.indexOf(prenomRecherche); //declarer une autre variable avec indexOf qui permet de chercher et trouver un seul element 
if (index !== -1) {
    // 4. Décalage des éléments vers la gauche
    // On commence à l'indice trouvé et on remplace par le suivant
    for (let i = index; i < tab.length - 1; i++) {
        tab[i] = tab[i + 1];
    }
    console.log("Élément supprimé avec succès !");
} else {
    console.log("Le prénom n'a pas été trouvé dans le tableau.");
}

// Affichage du résultat
console.log(tab);
