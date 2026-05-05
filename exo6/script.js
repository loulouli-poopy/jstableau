//on va d'abord declarer les deux variable a additionner en tableau 
let temp1 = [1,24,30];//1h 24 minute et 30s
let temp2 = [1,30,45];//1h 30 minute et 45s
let result = [0,0,0]; // on initialise notre resultat a 0 et sous la forme d'un tableau.

//addition des seconde etant donner qu'on commence toujour un calcul par la droite 
result[3]= temp1[3] + temp2[3]