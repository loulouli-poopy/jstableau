
let tab = ['julie', 'mary', ' anna', 'marie anene ', 'celine','lola','annita', 'asmina','marissa','amina',
    'marion','marina','lisa','cecilia','annie','rainati','ennissa','anais','rasmina','toula'
];

//on declarer un prompt pour savoir uel prenom supprimer
let pRecherche = prompt("Entrez le prénom à supprimer :");
let index = tab.indexOf(pRecherche); //declarer une autre variable avec indexOf qui permet de chercher et trouver un seul element 
if (index !== -1) { //si le prenom qu'on cherche n'existe pas l'index renvoie -1
    // 4. Décalage des éléments vers la gauche
    // On commence à l'indice trouvé et on remplace par le suivant
    for (let i = index; i < tab.length - 1; i++) {// let i = index veut dire que i va prendre les valeur d'index pour faire son decompte
    // tab.lenght-1 veut dire que le i doit s'arreter juste avant la fin
        tab[i] = tab[i + 1]; //ici on pousse le prenom choisis a gauche
    }
    console.log("Élément supprimé avec succès !");
} else {
    console.log("Le prénom n'a pas été trouvé dans le tableau.");
}

// on va afficher le resultat
console.log(tab);

