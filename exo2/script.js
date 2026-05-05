           // --- LE MENUE --- //
 //let choix=prompt('MENUE : \n1-iniTab\n2-saisiTab\n3-AfficheTab\n4-rechercheTab\n5-infoTab\n\nEntrez votre choix : ')
 //switch(choix){
     //case"1":
     //iniTab();
     //break;

     //case"2":
     //case"3":
     //AfficheTab();
     //break;

     //case"4":
     //rechercheTab();
     //break;

     //case"5":
     //infoTab();
     //break;

     //default:alert('votre choix n existe pas')
 //}


//fonction pour les nombres entiers
let tab;

function getInteger() {//je comprend pas a quoi va servir cette fonction...
    return parseInt(prompt('saisissez un nombre entiers '))
} //maintenant je sais en gros ca va servire a ne pas se repeter. au lieu de creer des prompt 
// a tout va, on peut juste appeler notre petite foncion



//fonction tab
function iniTab() {
    let nbPoste = getInteger();
    if (nbPoste > 0) {
        tab = Array(nbPoste);
    }
    
}

//iniTab();

//la fonction pour remplire le tableau 


//saisir les valeur souhaiter 
function saisiTab() {
let valeurTab;

    for (let i = 0; i < tab.length; i++) {
        /*let*/ valeurTab = prompt('saisissez les valeur souhaiter pour votre tableau')
        tab[i] = valeurTab;//ca recupere la valeur saisie dans le prompt pour la mettre dans le tableau.
        
    }

}

//affichage
function AfficheTab(){
    console.log('---contenue du tableau---')
  for (let i = 0; i < tab.length; i++){//ici on reprend notre boucle pour dire a l'aordi de nous 
  // reporter chaque valeur du tableau...
    console.log("poste " + i + " : " + tab[i]);
  }

}


//recherche d'un index
function rechercheTab(){
    alert('quel index voulez vous rechercher ?')
    let contenueP=getInteger();

    if (contenueP >= 0 && contenueP< tab.length)
    {
        let vT =tab[contenueP];
      alert('a l index ' + contenueP + ' la valeur est : ' + vT);
    }
}

//maxi et moyenne


function infoTab(){
  if (tab.length === 0){
    alert('ton tableau est vide ! ')
    return;
  }
  
  let somme = 0;
  let Max = parseFloat(tab[0]);//pasrefloat convertit le texte en nombre, sa specialite c'est les trucs decimal, contrairement a parseInt
  
  for (let i = 0; i<tab.length; i++){
    let worth = parseFloat(tab[i]);
       somme += worth;
     
       if (worth > Max){
        Max = worth; 
      }

  }
  let moyenne =(somme/tab.length).toFixed(2);
alert('le maximum est de : ' + Max + ' et la moyenne de post est de : ' + moyenne)
}

//let choix=prompt('MENUE : \n1-iniTab\n2-saisiTab\n3-AfficheTab\n4-rechercheTab\n5-infoTab\n\nEntrez votre choix : ')
 //switch(choix){
     //case"1":
     //iniTab();
     //break;

     //case"2":
     //saisiTab();
     //break;

     //case"3":
     //AfficheTab();
     //break;

     //case"4":
     //rechercheTab();
     //break;

     //case"5":
     //infoTab();
     //break;

     //default:alert('votre choix n existe pas')
 //}

















//pour tout afficher 
iniTab();
saisiTab();
AfficheTab();
rechercheTab();
infoTab();

console.log(tab);//le console log doit etre tout en bas. si on le met en haut forcement ca ne marchera pas, 
// l'ordi doit appeler les autres fonction avant d'afficher le resultat du tab dans la console si non tab n'a
//  pas de resultat et sera undefinded 



