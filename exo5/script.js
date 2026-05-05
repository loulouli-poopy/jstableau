let tab = [666,1,7,69,33,13];
let j = 1;
let n = tab.length;

while(j !== n){ // tant que j est inferieur a n 
    let i = j- 1; // index = j - 1 c'est a dire la valeur avant j. j+ 1 etant la valeur apres 
    let temp=tab[j] //la valeur j ser averser dans la variable vide temp

    while(i > -1 && tab[i] > temp){ // tant que index est superieur a -1 et que tab idex est superieur a la valeur contenue
    //  dans la variable temp. -1 pour lui faire comprendre qu'il doit commencer par un
        tab[i + 1] = tab[i];// alors la valeur index + 1 = tab i. c'est a dire la valuer de base.
        i= i-1; //index = la valeur d'avant. c'est a dire que la valeur de base prend la plavec de la valeur d'avant
        }
    tab[i + 1 ] = temp; // la valeur i+1 dans le tableau prendra place dans la variable temp;
    j = j+1; // et j prendra la place de j+1, c'est a dire la valeur apres elle 
}

console.log(tab);