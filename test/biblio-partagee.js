drainMicrotasks();

print("=== départ ===");
print("  " + document.getElementById("n-biblio")._text);

// second club
var sel = document.getElementById("r-club");
sel.value = "__new";
(sel.handlers.change||[]).forEach(function(f){ f({}); });
drainMicrotasks();
var dg = fenetre();
walk(dg).filter(function(n){ return n.tagName === "input"; })[0].value = "Limoges CSP";
btn(dg, "Créer").click(); drainMicrotasks();

print("");
print("=== sur Limoges CSP, club neuf ===");
print("  " + document.getElementById("n-biblio")._text);
print("  message : " + txt(document.getElementById("l-biblio")).slice(0, 72));

print("");
print("=== portée « tous les éléments » ===");
var fp = document.getElementById("b-portee");
fp.value = "tous";
(fp.handlers.change||[]).forEach(function(f){ f({}); });
drainMicrotasks();
print("  " + document.getElementById("n-biblio")._text);
var li = walk(document.getElementById("l-biblio")).filter(function(n){ return n.tagName === "li"; })[0];
var puces = walk(li).filter(function(n){ return n.classList._c.indexOf("catchip") >= 0; });
print("  premier élément : " + puces.map(function(p){ return p._text; }).join("  |  "));
print("  bouton proposé : " + btn(li, "Rattacher ici") ? "Rattacher ici" : "Insérer");

print("");
print("=== on le rattache à Limoges ===");
btn(li, "Rattacher ici").click(); drainMicrotasks();
var li2 = walk(document.getElementById("l-biblio")).filter(function(n){ return n.tagName === "li"; })[0];
print("  clubs : " + walk(li2).filter(function(n){ return n.classList._c.indexOf("catchip") >= 0; })[1]._text);

fp.value = "club";
(fp.handlers.change||[]).forEach(function(f){ f({}); });
drainMicrotasks();
print("  vu depuis Limoges : " + document.getElementById("n-biblio")._text);

print("");
print("=== un élément « tous les clubs » ===");
document.getElementById("b-add").click(); drainMicrotasks();
var d2 = fenetre();
var cases = walk(d2).filter(function(n){ return n.tagName === "input" && n.type === "checkbox"; });
print("  cases proposées : " + cases.length + " (1 « tous » + " + (cases.length-1) + " clubs)");
walk(d2).filter(function(n){ return n.tagName === "input" && n.type === "text"; })[0].value = "HYMNE LNB";
btn(d2, "Enregistrer").click(); drainMicrotasks();
var tous = walk(document.getElementById("l-biblio")).filter(function(n){ return n.tagName === "li"; })
  .filter(function(l){ return txt(l).indexOf("HYMNE LNB") >= 0; })[0];
print("  portée enregistrée : " + walk(tous).filter(function(n){ return n.classList._c.indexOf("catchip") >= 0; })[1]._text);
