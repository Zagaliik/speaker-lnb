drainMicrotasks();
var sel = walk(document.getElementById("t-away")).filter(function(n){ return n.tagName === "select"; });
sel[1].value = "1"; (sel[1].handlers.change||[]).forEach(function(f){ f({target:sel[1]}); });
drainMicrotasks();

// deux membres ajoutes a la main, pour avoir trois noms a ordonner
function ajouterStaff(prenom, nom, role){
  var zone = walk(document.getElementById("t-away")).filter(function(n){ return n.classList._c.indexOf("addzone")>=0; })[0];
  btn(zone, "＋ Ajouter un membre du staff").click();
  var f = walk(document.getElementById("t-away")).filter(function(n){ return n.classList._c.indexOf("addform")>=0; })[1];
  var inp = walk(f).filter(function(n){ return n.tagName === "input"; });
  inp[0].value = prenom; inp[1].value = nom;
  var s = walk(f).filter(function(n){ return n.tagName === "select"; })[0];
  s.value = role;
  btn(f, "Ajouter au staff").click(); drainMicrotasks();
}
ajouterStaff("Bienvenu", "Kindoki", "Entraineur adjoint");
ajouterStaff("Pierric", "Poupet", "Entraineur adjoint");

function noms(){
  var ul = walk(document.getElementById("t-away")).filter(function(n){ return n.tagName === "ul" && n.parent && n.parent.classList._c.indexOf("staff")>=0; })[0];
  return ul.children.map(function(li){
    return li.children[0]._text + "·" + walk(li).filter(function(c){return c.classList._c.indexOf("nmx")>=0})[0]._text;
  }).join("   ");
}
print("ordre d'origine : " + noms());

// on place Poupet en 1 et Tabellini en 3
function editer(indexAffiche, pos){
  var ul = walk(document.getElementById("t-away")).filter(function(n){ return n.tagName === "ul" && n.parent && n.parent.classList._c.indexOf("staff")>=0; })[0];
  ul.children[indexAffiche].click(); drainMicrotasks();
  var dg = fenetre();
  walk(dg).filter(function(n){ return n.tagName === "input"; })[4].value = String(pos);
  btn(dg, "Enregistrer").click(); drainMicrotasks();
}
editer(2, 1);   // Poupet en 1
editer(2, 3);   // Tabellini (remonté en 3e position d'affichage) en 3
print("après placement  : " + noms());

print("");
print("ordre dans le conducteur :");
walk(document.getElementById("script")).forEach(function(n){
  if(n.classList._c.indexOf("big") >= 0) print("  " + txt(n));
});
