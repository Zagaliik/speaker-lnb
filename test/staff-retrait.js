drainMicrotasks();
var sel = walk(document.getElementById("t-away")).filter(function(n){ return n.tagName === "select"; });
sel[1].value = "1"; (sel[1].handlers.change||[]).forEach(function(f){ f({target:sel[1]}); });
drainMicrotasks();
function bloc(){ return walk(document.getElementById("t-away")).filter(function(n){ return n.classList._c.indexOf("staff")>=0; })[0]; }
function noms(){
  var ul = walk(bloc()).filter(function(n){ return n.tagName === "ul"; })[0];
  return ul.children.map(function(li){ return walk(li).filter(function(c){return c.classList._c.indexOf("nmx")>=0})[0]._text; }).join(", ");
}
print("staff au départ : " + noms());

var ul = walk(bloc()).filter(function(n){ return n.tagName === "ul"; })[0];
ul.children[0].click(); drainMicrotasks();
var dg = fenetre();
print("boutons de la fiche : " + walk(dg).filter(function(n){return n.tagName==="button"}).map(function(b){return b._text}).join(" | "));
btn(dg, "Retirer de l'annonce").click(); drainMicrotasks();

print("");
print("après retrait  : " + (walk(bloc()).filter(function(n){ return n.tagName === "ul"; })[0] ? noms() : "(plus de staff affiché)"));
var rb = walk(bloc()).filter(function(n){ return n.tagName === "button"; })[0];
print("rappel affiché : " + (rb ? rb._text : "aucun"));
print("conducteur     : " + (walk(document.getElementById("script")).filter(function(n){return n._text==="TABELLINI"}).length ? "encore présent" : "retiré aussi"));

rb.click(); drainMicrotasks();
var d2 = fenetre();
print("");
print("fenêtre : " + d2.children[0]._text);
walk(d2).filter(function(n){ return n.classList._c.indexOf("pn")>=0; }).forEach(function(n){ print("  • " + n._text); });
walk(d2).filter(function(n){ return n.classList._c.indexOf("pn")>=0; })[0].parent.click(); drainMicrotasks();
print("après rétablissement : " + noms());
