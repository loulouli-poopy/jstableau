let t = parseInt(prompt('taille tableau'));
let tab;
if(t !== 0){
   /* let*/ tab = Array(t);//on va reprendre la valeur saisie dans le prompt pour indiquer que c'est la taille de notre tableau. 
    // on va enlver le let tab ici si non sa portée sera reduite aux if
    }
for(let i= 0 ; i < t; i++){
let v = prompt('entrez vos valeur');
tab[i] = v; //la on dit a l'ordi de ranger les valeurs comme elle vienne. la premiere aura la place 0 dans le tableau.
} 
console.log('voici votre tableau complet : ' + tab);



