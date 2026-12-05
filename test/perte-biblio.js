/* Reproduit la perte : un etat enregistre contenant biblioG est-il bien repris ? */
localStorage.setItem("speaker-lnb:v1", JSON.stringify({
  clubs:[{id:"c1",nom:"Limoges CSP",modele:[]}],
  clubActif:"c1",
  biblioG:[
    {id:"b1",titre:"WELCOME FAN",action:"WELCOME FAN",cat:"speaker",clubs:["c1"],com:"Le Limoges CSP…"},
    {id:"b2",titre:"JEU PARTENAIRE",action:"JEU PARTENAIRE",cat:"jeu",clubs:["c1"]}
  ]
}));
