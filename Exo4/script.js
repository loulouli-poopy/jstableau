//tableau a trier 
let tab = [1,3,78,21,46,2,4,6]; //on peut aussi trie des mots, prenom etc
 console.log(tab);

for(let i = 0; i < tab.length; i++){// ca veut dire que notre index ne va deplacer qu'un seul elment a la fois,
//  donc on doit initier une seconde boucle intrne pour notre tri

    for ( let D = 0;D <tab.length -1 -i  ; D++){ //voici la deuxieme boucle. le -1 permet de s'arreter avant la derniere case 
    //donc eviter de chercher un truc en dehors du tableau. comme ici on dooit comparer tab[j] avec son voisin tab[j +1]c'est a 
    // dire le chiffre d'apres, // on va continuer jusqu'a la fin donc si on ne met pas -1 -i l'index va juste sortier du tab
       
    //on va faire la comparaison avec une conditiondans la boucle for 

    if(tab[D]> tab[D + 1]){//si le nombre d'avant/actuel est plus grand que le chiffre apres (a doite)
      let echange = tab[D];//echange est une variable temporaire dans la quelle verser la valeur tab[j]. echange est comme un verre vide 
      // qui se créer sur la droite.on y verse notre tab j c'est a dire notre valeur initial   
    tab[D] = tab[ D + 1];//ensuite on verse le tab[ D +1 ] a la place du tab[D]
    tab[D + 1] = echange;//ensuite on met td[D + 1] dans le verre vide, ce qui va naturelement echanger les valeur.
            
        }
    }
}; 

console.log(tab);

