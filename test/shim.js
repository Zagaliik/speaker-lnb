/* DOM minimal pour executer l'application hors navigateur, avec jsc :
     jsc test/shim.js test/<scenario>.js
   Regle d'or : ce simulateur doit etre AUSSI STRICT que le navigateur, jamais plus
   permissif. Un dataset accessible en ecriture ici a laisse passer un bug qui cassait
   tout le conducteur en production. */
function Elem(tag){
  this.tagName=tag; this.children=[]; this.attrs={};
  this.style={_v:{},setProperty:function(k,v){this._v[k]=v}};
  this.classList={_c:[],add:function(c){if(this._c.indexOf(c)<0)this._c.push(c)},
                  remove:function(c){this._c=this._c.filter(function(x){return x!==c})},
                  toggle:function(){},contains:function(c){return this._c.indexOf(c)>=0}};
  this._text=""; this._html=""; this.handlers={}; this.hidden=false; this.value=""; this.disabled=false;
}
Elem.prototype.appendChild=function(c){ this.children.push(c); c.parent=this; return c; };
Elem.prototype.removeChild=function(){}; Elem.prototype.remove=function(){};
Elem.prototype.focus=function(){}; Elem.prototype.blur=function(){}; Elem.prototype.select=function(){};
Elem.prototype.setPointerCapture=function(){}; Elem.prototype.scrollIntoView=function(){};
Elem.prototype.getBoundingClientRect=function(){ return {top:0,bottom:0,height:0}; };
Elem.prototype.addEventListener=function(t,f){ (this.handlers[t]=this.handlers[t]||[]).push(f); };
Elem.prototype.removeEventListener=function(){};
Elem.prototype.setAttribute=function(k,v){ this.attrs[k]=v; };
Elem.prototype.getAttribute=function(k){ return this.attrs[k]; };
Elem.prototype.querySelectorAll=function(){ return []; };
Elem.prototype.click=function(){ var s=this; (this.handlers.click||[]).forEach(function(f){ f.call(s,{}); }); };
Object.defineProperty(Elem.prototype,"textContent",{get:function(){return this._text},set:function(v){this._text=v;this.children=[]}});
Object.defineProperty(Elem.prototype,"innerHTML",{get:function(){return this._html},set:function(v){this._html=v;if(v==="")this.children=[];}});
Object.defineProperty(Elem.prototype,"className",{get:function(){return this.classList._c.join(" ")},
  set:function(v){ this.classList._c=String(v).split(/\s+/).filter(Boolean); }});
/* dataset n'a qu'un getter sur un vrai element : y ecrire leve en mode strict. */
Object.defineProperty(Elem.prototype,"dataset",{get:function(){return this._ds||(this._ds={})}});
Object.defineProperty(Elem.prototype,"childNodes",{get:function(){return this.children}});
Object.defineProperty(Elem.prototype,"firstChild",{get:function(){return this.children[0]}});

var ids={};
["netdot","netlabel","datalabel","synclabel","f-date","t-away","t-home","script",
 "c-stats","c-photos","c-print","c-theme","n-arb","n-tab","a-search","t-search","a-add","t-add",
 "l-arb","l-tab","m-arb","m-tab","n-match-off","b-newteam","b-reset","b-save","toast","lnb-seed",
 "d-saison","d-maj","d-count","d-prep","d-note","d-sync","d-export","d-import","d-version",
 "d-sync-conf","d-sync-etat","l-arch","n-arch",
 "run","runhead","legende","r-actions","r-heure","r-edit","r-modele","r-cats","r-print","r-club",
 "l-biblio","n-biblio","b-search","b-add","b-club","b-cat","b-portee",
 "no-txt","no-add","no-raz","l-notes","n-notes"
].forEach(function(i){ ids[i]=new Elem("div"); });

var DATASET={competitions:[{id:317,division:1,nom:"Betclic ELITE",abrev:"PROA",
  classement:[{rang:4,equipe:1,nom:"Paris",joues:18,v:12,d:6,diff:58,
    cinq:[{texte:"Strasbourg 86 - Paris 92",gagne:true}]}],
  calendrier:[{date:"2099-10-04",utc:"2099-10-04T18:00:00.000Z",statut:"SCHEDULED",journee:"J6",
    dom:{id:1,nom:"Paris",code:"PAB",score:null},ext:{id:3,nom:"Cholet",code:"CHO",score:null}}],
  equipes:[{id:1,nom:"Paris",couleur:"#123456",logo:null,joueurs:[
    {id:11,prenom:"Nadir",nom:"Hifi",numero:"2",poste_court:"1/2",nationalite:"France",code_pays:"fr",
     taille:185,age:24,photo:null,stats:{},stats_precedentes:{points:20.17}},
    {id:12,prenom:"Leopold",nom:"Cavaliere",numero:"4",poste_court:"3",nationalite:"France",code_pays:"fr",
     taille:204,age:30,photo:null,stats:{},stats_precedentes:null}],
   staff:[{id:91,prenom:"Francesco",nom:"Tabellini",role:"Entraineur",role_code:"HEAD_COACH",photo:null}]}]}],
  saison:"2026/2027", annee:2026, genere_le:"2026-10-25T08:00:00+00:00"};
ids["lnb-seed"]._text=JSON.stringify(DATASET);

var document={
  getElementById:function(i){ return ids[i]||null; },
  createElement:function(t){ return new Elem(t); },
  createTextNode:function(t){ var n=new Elem("#text"); n._text=t; return n; },
  querySelectorAll:function(sel){
    if(sel==="nav.tabs button") return [{dataset:{tab:"compo"},setAttribute:function(){},addEventListener:function(){},click:function(){}}];
    return [];
  },
  querySelector:function(){ return null; },
  addEventListener:function(){}, removeEventListener:function(){},
  documentElement:{getAttribute:function(){return null},setAttribute:function(){},style:{setProperty:function(){}}},
  body:new Elem("body"), hidden:false, lastModified:"10/25/2026 09:00:00"
};
var localStorage={_d:{},getItem:function(k){return this._d[k]||null},setItem:function(k,v){this._d[k]=v}};
var window={addEventListener:function(){},print:function(){},
  crypto:{getRandomValues:function(b){for(var i=0;i<b.length;i++)b[i]=(i*37+11)%256;return b;}}};
var navigator={onLine:true};
var indexedDB={open:function(){return {onupgradeneeded:null,onsuccess:null,onerror:null};}};
var location={protocol:"about:"};
function fetch(){ return Promise.reject(new Error("pas de reseau")); }
var TIMERS=[],INTERVALS=[];
function setTimeout(f){ TIMERS.push(f); return TIMERS.length; }
function setInterval(f){ INTERVALS.push(f); return INTERVALS.length; }
function clearTimeout(){} function clearInterval(){}
function tickTimers(){ var t=TIMERS.slice(); TIMERS=[]; t.forEach(function(f){f();}); }
var URL={createObjectURL:function(){return ""},revokeObjectURL:function(){}};

/* --- aides communes aux scenarios --- */
function walk(n,o){o=o||[];o.push(n);(n.children||[]).forEach(function(c){walk(c,o)});return o}
function txt(n){ return walk(n).map(function(x){return x._text}).filter(Boolean).join(" "); }
function btn(root,t){ return walk(root).filter(function(n){return n.tagName==="button"&&n._text===t})[0]; }
function fenetre(){ var b=document.body.children; return b.length?b[b.length-1].children[0]:null; }
