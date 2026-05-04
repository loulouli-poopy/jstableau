//const map = new Map();//c'est ainsi qu'on initialise une nouvelle map
//map.set('firstname','lola'); //c'est une clé string, c'est a dire en forme de chaine de caractere
//map.set(1, 45); //une clé sous forme numerique, avec une valeur sous forme numerique 
//map.set(true , 'lola aime les bonbon');//une clé sous forme boleene.(true/false)
//console.log(map); // dans la console ca nous affiche le nombre de valeur delarer dans l'objet map et les clé suivi de leurs valeurs.


//const luke = { //donc la on a un objet simple declarer avec des accolade et cet objet simple va etre transformer en objet map
//  firstName: 'Luke', 
//  lastName: 'Skywalker', 
//  occupation: 'Jedi Knight', 
//}  
 //console.log(luke);
//const map = new Map(Object.entries(luke)) //juste avec object.enteries. on a declarer un autre objet, un map cette fois, et entre parenthese on a utiliser 
// object.enteries pour reprendre notre objet simple et le transformer en objet map.

//console.log(map); //donc la dans la console notre objet simple va etre sous fomre de map.


// on peut egalement faire l'inverse en transformant un objet map en un objet simple, 
// en utilisant object.fromEntries

//ici notre objet map
//const map = new Map();
//map.set('firstname','luke');
//map.set('lastname', 'Skywalker');
//map.set('occupation','jedi knight');

//console.log(map);

//ici on va le transformer en objet simple
//const obj = Object.fromEntries(map); //donc la on a dclarer une nouvelle variable avec la quelle o a transformer notre objet map (map)
//en objet simple

//console.log(obj);

//on va transformer notre map en tableau avec array.from(nom de l'objet simple)
//const map = new Map();
//map.set('firstname','luke');
//map.set('lastname', 'Skywalker');
//map.set('occupation','jedi knight');

//console.log(map);

//const tab = Array.from(map);//donc ici on a transfrmer notre objet en map

//console.log(tab);//dans la console ca va m'afficher le length du tableau, en comptant a partir de zero 0 chaque cle declarer suivi de sa valeur 
// donc la concretement on aura 3 valeur dans le tableau.




//utiliser un objet comme clé d'un autre objet.

//const objet1 = {foo:'bar'}; //ici notre objet qu'on va utiliser comme clé

//const objet2 ={
//    [objet1] : 'qu est ce qui va se passer ? '
//};

//console.log(objet2); // ca va simplement nous indinquer qu'on a un objet en clé d'objet
//  mais pas le contenue de l'objet qu'on a mis en clé.

//on va tester avec un objet map

//const objet1 = {foo:'bar'};

//const map = new Map();
//map.set(objet1,'qu est ce qui va se passer ?');

//console.log(map);//ici non seulement ca va nous indiquer qu'on a un objet en cle malis en plus on pourra avoir
// acces au contenue de l'objet.

//on va ajouter deux objet simple ayant la meme valeur (vide) a notre objet map

//const map = new Map();
//map.set({},'qu est ce qui va se passer ?');
//map.set({},'je suppose que rien');
//console.log(map); //donc la on a un objet map a deux entrée.


               //ajout et supression d'element dans un objet map

//voici notre map
 //const map = new Map([ //donc la on a une map avec un premier tableau conteneur, servant a contenir les liste de tableau contenant les element.
 //ils sont utiliser le plus souvent quand on connait deja nos elements.
 //  ['3 x 4', 12]
 //  ['city', 'NY']
 //  ['name','lilou']
 //  ['country','Bulgaria']

 //])

 //la methode has sert a verifier l'existance d'un objet dans une map. has renverra naturellment un booleen. 
 // elle ne cherche que les clée donc le coté gauche.

 const map = new Map([ 
['animal', 'otter'], 
['shape', 'triangle'], 
['city', 'New York'], 
['country', 'Bulgaria'], 
])

console.log(map)

console.log(map.has('animal')); //true  puisque c'est une clee 
console.log(map.has('miaou')); //false je n'ai pas la valeur miaou dans ma map.
console.log(map.has('triangle'));//cet element est bien dans ma map mais n'est pas une clée



