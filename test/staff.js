drainMicrotasks();
function selEquipe(){
  var sel = walk(document.getElementById("t-away")).filter(function(n){ return n.tagName === "select"; });
  sel[1].value = "1";
  (sel[1].handlers.change || []).forEach(function(f){ f({target:sel[1]}); });
  drainMicrotasks();
}
function listeStaff(){
  return walk(document.getElementById("t-away"))
    .filter(function(n){ return n.classList._c.indexOf("staff") >= 0; })[0];
}
selEquipe();

print("=== staff affiché ===");
var ul = walk(listeStaff()).filter(function(n){ return n.tagName === "ul"; })[0];
ul.children.forEach(function(li){
  print("  " + li.children.map(function(c){ return c._text || txt(c); }).filter(Boolean).join("  "));
});

print("");
print("=== on corrige le nom et on place en position 2 ===");
ul.children[0].click(); drainMicrotasks();
var dg = fenetre();
print("  fenêtre : " + dg.children[0]._text);
var champs = walk(dg).filter(function(n){ return n.tagName === "input"; });
print("  champs : " + champs.map(function(c){ return c.type; }).join(", "));
champs[0].value = "Francesco";
champs[1].value = "Tabellini-Rossi";
champs[2].value = "Entraîneur principal";
champs[3].value = "ta-bel-LI-ni";
champs[4].value = "2";
btn(dg, "Enregistrer").click(); drainMicrotasks();

var ul2 = walk(listeStaff()).filter(function(n){ return n.tagName === "ul"; })[0];
print("");
print("après correction :");
ul2.children.forEach(function(li){
  print("  " + li.children.map(function(c){ return c._text || txt(c); }).filter(Boolean).join("  "));
});

print("");
print("=== dans le conducteur ===");
walk(document.getElementById("script")).forEach(function(n){
  if(n.classList._c.indexOf("big") >= 0) print("  " + txt(n));
  if(n.classList._c.indexOf("say") >= 0) print("     " + n._text);
});
