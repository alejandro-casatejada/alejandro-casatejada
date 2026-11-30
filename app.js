const SESS=[
{n:"Brazos y hombros",d:"Lunes",ex:[
["Flexiones normales",3,"8-12","r","Cuerpo en línea, codos a unos 45° del tronco."],
["Flexiones diamante adaptadas",2,"6-10","r","Manos algo juntas; apoya rodillas si pierdes la técnica."],
["Flexiones pike",3,"6-10","r","Cadera alta, la cabeza baja entre los brazos."],
["Flexiones escapulares",3,"12","r","Brazos rectos; solo mueves los omóplatos."],
["Toques de hombro en plancha",3,"10","l","Cadera quieta mientras tocas cada hombro."],
["Plancha frontal",3,"30","s","Abdomen firme, sin hundir la zona lumbar."]]},
{n:"Abdomen y core",d:"Martes",ex:[
["Dead bug",3,"12","l","Zona lumbar pegada al suelo todo el rato."],
["Crunch abdominal controlado",3,"12","r","Sube despacio, sin tirar del cuello."],
["Elevación alterna de rodillas",3,"12","l","Tumbado; mueve con control, sin balanceo."],
["Plancha frontal",3,"35","s","Respira de forma continua."],
["Plancha lateral",2,"25","sl","Cuerpo recto de cabeza a pies."],
["Bird dog",3,"10","l","Espalda neutra; extiende brazo y pierna contrarios."]]},
{n:"Espalda y postura",d:"Miércoles",ex:[
["Wall angels",3,"12","r","Espalda y brazos en contacto con la pared, sin dolor."],
["Aperturas en T tumbado",3,"12","r","Boca abajo; junta los omóplatos al subir."],
["Elevaciones en Y tumbado",3,"10","r","Pulgares arriba, movimiento corto y limpio."],
["Prone cobra",3,"20","s","Eleva el pecho sin forzar el cuello."],
["Bird dog",3,"12","l","Pausa de un segundo arriba."],
["Retracciones escapulares",3,"12","r","Junta los omóplatos sin encoger los hombros."]]},
{n:"Brazos, hombros y abdomen",d:"Jueves",ex:[
["Flexiones normales",3,"10","r","Baja con control, sube sin bloquear los codos."],
["Flexiones con manos juntas",2,"8","r","Codos cerca del cuerpo."],
["Flexiones pike",3,"8","r","Cadera alta; empuja con los hombros."],
["Plancha con toques de hombro",3,"12","l","Evita balancear la cadera."],
["Dead bug",3,"12","l","Lento y controlado."],
["Plancha lateral",2,"25","sl","Cadera elevada."]]},
{n:"Cuerpo completo y postura",d:"Viernes",ex:[
["Sentadillas",3,"15","r","Rodillas alineadas con los pies, pecho abierto."],
["Flexiones normales",3,"8-10","r","Cuerpo en línea."],
["Bird dog",3,"10","l","Sin rotar la cadera."],
["Puente de glúteos",3,"15","r","Aprieta glúteos arriba, sin arquear la espalda."],
["Wall angels",3,"12","r","Rango cómodo."],
["Prone cobra",3,"20","s","Cuello largo, mirada al suelo."],
["Plancha frontal",2,"30","s","Abdomen firme."]]}];
const K="ft-v1",p=n=>String(n).padStart(2,"0");
const dk=d=>d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());
const DEF={theme:"auto",rs:60,re:90,snd:1,vib:1,hist:[],cyc:[],cn:1,skip:""};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(K)||"{}"))}catch(e){S=Object.assign({},DEF)}
function save(){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){toast("No se pudo guardar en este navegador")}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $=s=>document.querySelector(s);
let tab="home",sub=null,w=null,openH=null;
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
const estSec=s=>{let t=0;const E=SESS[s].ex;E.forEach((e,i)=>{const per=e[3][0]==="s"?+e[2]:e[3]==="l"?50:40;t+=e[1]*per*(e[3]==="sl"?2:1)+(e[1]-1)*restFor(e)+(i?restFor(E[i-1],1):0)});return t};
const est=s=>Math.round(estSec(s)/60);
const WARM=[["Círculos de brazos",2,"15","r","Círculos amplios y lentos, hombros relajados."],["Rotaciones torácicas",2,"10","l","A cuatro apoyos, mano en la nuca: abre el codo hacia el techo."],["Retracción cervical",2,"10","r","Lleva la barbilla hacia atrás sin inclinar la cabeza."]];
SESS.forEach(x=>{x.ex=WARM.map(e=>e.slice()).concat(x.ex);x.ex.forEach(e=>e[5]=e[1])});
/* Cada sesión se ajusta a 60 min: añade series a los ejercicios y cierra con un bloque de estiramientos que completa el tiempo */
function fit(){SESS.forEach((x,si)=>{x.ex=x.ex.filter(e=>!e.cool);x.ex.forEach(e=>e[1]=e[5]);const m=x.ex.slice(3);let i=0;
  while(estSec(si)<3300&&i<60){const e=m[i%m.length];if(e[1]<6)e[1]++;i++}
  const c=Math.max(30,Math.min(900,3600-estSec(si)-S.re-S.rs));const cd=["Estiramiento y respiración",1,String(c),"s","Estira pecho, espalda y hombros con calma y respira hondo."];cd.cool=1;cd[5]=1;x.ex.push(cd)})}
fit();
const POSE={
push:["78,30 70,34 42,43 28,47 14,51 28,47 14,51 70,43 70,52 70,43 70,52","78,45 70,46 42,49 28,50 14,51 28,50 14,51 60,47 70,52 60,47 70,52"],
pike:["74,42 66,38 42,14 31,33 20,52 31,33 20,52 71,45 76,52 71,45 76,52","76,48 67,44 42,16 31,34 20,52 31,34 20,52 62,50 76,52 62,50 76,52"],
scap:["78,30 70,34 42,43 28,47 14,51 28,47 14,51 70,43 70,52 70,43 70,52","78,35 70,39 42,45 28,48 14,51 28,48 14,51 70,46 70,52 70,46 70,52"],
plank:["72,38 64,40 40,46 27,49 14,51 27,49 14,51 64,52 78,52 64,52 78,52","72,37 64,39 40,43 27,48 14,51 27,48 14,51 64,52 78,52 64,52 78,52"],
tap:["78,30 70,34 42,43 28,47 14,51 28,47 14,51 70,43 70,52 70,43 70,52","78,30 70,34 42,43 28,47 14,51 28,47 14,51 78,42 68,36 70,43 70,52"],
dead:["15,50 22,50 50,50 50,32 64,32 50,32 64,32 22,38 22,26 22,38 22,26","15,50 22,50 50,50 64,42 78,50 50,32 64,32 22,38 22,26 12,50 4,50"],
crunch:["15,50 22,50 50,50 60,36 70,50 60,36 70,50 24,44 20,48 24,44 20,48","24,36 30,40 50,50 60,36 70,50 60,36 70,50 32,34 26,36 32,34 26,36"],
knees:["15,50 22,50 50,50 56,34 66,44 64,50 78,50 32,50 42,51 32,50 42,51","15,50 22,50 50,50 64,50 78,50 56,34 66,44 32,50 42,51 32,50 42,51"],
side:["74,32 66,36 42,46 28,49 14,51 28,49 14,51 64,52 78,52 66,28 66,20","74,28 66,32 42,38 28,45 14,51 28,45 14,51 64,52 78,52 66,28 66,20"],
bird:["76,32 68,34 36,34 36,52 22,52 36,52 22,52 68,43 68,52 68,43 68,52","76,32 68,34 36,34 36,52 22,52 24,36 10,36 82,36 94,34 68,43 68,52"],
angel:["50,10 50,16 50,32 50,43 50,52 50,43 50,52 44,24 44,32 44,24 44,32","50,10 50,16 50,32 50,43 50,52 50,43 50,52 44,10 44,2 44,10 44,2"],
T:["16,50 25,50 55,50 68,50 80,50 68,50 80,50 40,50 50,50 40,50 50,50","17,44 25,46 55,50 68,50 80,50 68,50 80,50 38,40 48,44 38,40 48,44"],
Y:["16,50 25,50 55,50 68,50 80,50 68,50 80,50 12,52 4,52 12,52 4,52","16,44 25,46 55,50 68,50 80,50 68,50 80,50 12,42 4,36 12,42 4,36"],
cobra:["16,50 25,50 55,50 68,50 80,50 68,50 80,50 33,50 27,52 33,50 27,52","20,34 28,40 55,50 68,50 80,50 68,50 80,50 36,46 27,52 36,46 27,52"],
retract:["50,10 50,16 50,32 50,43 50,52 50,43 50,52 56,24 64,22 56,24 64,22","47,10 50,16 50,32 50,43 50,52 50,43 50,52 40,24 50,20 40,24 50,20"],
squat:["50,10 50,16 50,32 50,43 50,52 50,43 50,52 56,24 64,24 56,24 64,24","42,24 44,30 32,44 52,42 50,52 52,42 50,52 54,34 62,34 54,34 62,34"],
bridge:["15,50 22,50 48,50 60,36 70,50 60,36 70,50 32,50 42,51 32,50 42,51","15,50 22,50 46,36 60,34 70,50 60,34 70,50 32,50 42,51 32,50 42,51"],
rot:["76,32 68,34 36,34 36,52 22,52 36,52 22,52 68,43 68,52 72,42 76,34","76,32 68,34 36,34 36,52 22,52 36,52 22,52 68,43 68,52 76,24 72,30"]};
const DK=[[/Flexiones escap/,"scap"],[/pike/,"pike"],[/Flexiones/,"push"],[/Plancha lateral/,"side"],[/toques/i,"tap"],[/Plancha/,"plank"],[/Dead/,"dead"],[/Crunch/,"crunch"],[/Elevación alterna/,"knees"],[/Bird/,"bird"],[/Wall|Círculos|Estiramiento/,"angel"],[/T tumbado/,"T"],[/Y tumbado/,"Y"],[/cobra/,"cobra"],[/Retracci/,"retract"],[/Sentadilla/,"squat"],[/Puente/,"bridge"],[/Rotaciones/,"rot"]];
const demoKey=n=>(DK.find(d=>d[0].test(n))||[0,"plank"])[1];
let raf=0;
function demoHTML(){return `<div class="card" style="padding:8px;margin-top:10px"><svg id="demo" viewBox="0 0 100 60" style="width:100%;max-height:170px" role="img" aria-label="Ejemplo animado del ejercicio"><line x1="0" y1="54" x2="100" y2="54" stroke="var(--bd)" stroke-width="1"/>${[0,1,2,3,4].map(i=>`<polyline id="dl${i}" fill="none" stroke="var(--ac)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}<circle id="dh" r="5" fill="var(--ac)"/></svg><p class="mu" style="text-align:center;font-size:13px">Así se hace el movimiento</p></div>`}
function runDemo(k){cancelAnimationFrame(raf);const D=POSE[k];if(!D||!$("#demo"))return;
  const pa=s=>s.split(" ").map(q=>q.split(",").map(Number)),A=pa(D[0]),B=pa(D[1]),SEG=[[1,2],[2,3,4],[2,5,6],[1,7,8],[1,9,10]],t0=performance.now();
  (function f(t){if(!$("#demo"))return;const u=(1-Math.cos((t-t0)/1200*Math.PI))/2,P=A.map((a,i)=>[a[0]+(B[i][0]-a[0])*u,a[1]+(B[i][1]-a[1])*u]);
    SEG.forEach((s,i)=>$("#dl"+i).setAttribute("points",s.map(j=>P[j].join(",")).join(" ")));$("#dh").setAttribute("cx",P[0][0]);$("#dh").setAttribute("cy",P[0][1]);raf=requestAnimationFrame(f)})(t0)}
const pending=()=>[0,1,2,3,4].filter(i=>!S.cyc.includes(i));
const nextS=()=>pending()[0];
const today=()=>dk(new Date());
const doneToday=()=>S.hist.some(h=>h.d===today());
function schedule(max){
  let rem=pending();if(!rem.length)rem=[0,1,2,3,4];
  const d=new Date();if(doneToday()||S.skip===today())d.setDate(d.getDate()+1);
  let wd=0;const c=new Date(d);while(c.getDay()!==6&&c.getDay()!==0){wd++;c.setDate(c.getDate()+1)}
  const weekend=rem.length>wd,out=[];
  for(let g=0;g<30&&out.length<Math.min(max,rem.length);g++){
    const dow=d.getDay(),we=dow===0||dow===6;
    if(!we||weekend)out.push({d:new Date(d),s:rem[out.length]});
    d.setDate(d.getDate()+1)}
  return out}
const DN=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const fmt=d=>DN[d.getDay()].slice(0,3)+" "+d.getDate()+"/"+(d.getMonth()+1);
function streak(){let n=0;const d=new Date(),days=new Set(S.hist.map(h=>h.d));
  for(let i=0;i<400;i++){const k=dk(d),we=d.getDay()===0||d.getDay()===6;
    if(days.has(k))n++;else if(i>0&&!we)break;d.setDate(d.getDate()-1)}return n}
function weekStart(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x}
function inWeek(h,ws){const t=new Date(h.d+"T00:00:00");return t>=ws&&t<new Date(+ws+7*864e5)}
function finish(s,min,sets,manual,rpe,note,exs){
  S.hist.unshift({d:today(),s,min,sets,manual:!!manual,rpe,note:note||"",ex:exs||[],ts:Date.now()});
  S.cyc.push(s);if(S.cyc.length>=5){S.cyc=[];S.cn++}S.skip="";save()}
function snd(){if(S.snd){try{const a=new(window.AudioContext||window.webkitAudioContext)();[0,.25,.5].forEach(t=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.value=.25;o.connect(g);g.connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+.15)})}catch(e){}}
  if(S.vib&&navigator.vibrate)navigator.vibrate([200,100,200]);
  document.body.classList.add("flash");setTimeout(()=>document.body.classList.remove("flash"),650)}
const ICON={home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',plan:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',train:'<path d="M6 8v8M3 10v4M18 8v8M21 10v4M6 12h12"/>',prog:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'};
const NAMES={home:"Inicio",plan:"Rutina",train:"Entrenar",prog:"Progreso",more:"Más"};
function go(t){tab=t;sub=null;render();scrollTo(0,0)}
function renderNav(){$("#nav").innerHTML=Object.keys(NAMES).map(k=>`<button class="${tab===k?"on":""}" onclick="go('${k}')" aria-label="${NAMES[k]}"><svg viewBox="0 0 24 24">${ICON[k]}</svg>${NAMES[k]}</button>`).join("")}
function applyTheme(){const r=document.documentElement;if(S.theme==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",S.theme)}
function sessCard(s,btns){const x=SESS[s];return `<div class="card"><span class="pill">${x.d}</span><h1 style="margin-top:8px">${x.n}</h1><p class="mu">${x.ex.length} ejercicios · aprox. ${est(s)} min</p>${btns||""}</div>`}
function home(){
  const n=new Date(),s=nextS(),h=n.getHours(),g=h<6?"Buenas noches":h<13?"Buenos días":h<21?"Buenas tardes":"Buenas noches";
  const ws=weekStart(n),wk=S.hist.filter(x=>inWeek(x,ws)).length,mo=S.hist.filter(x=>x.d.slice(0,7)===today().slice(0,7)).length;
  const pc=Math.round(S.cyc.length/5*100),up=schedule(4),late=S.skip===today();
  let h1=`<p class="mu">${DN[n.getDay()]} ${n.getDate()}/${n.getMonth()+1}/${n.getFullYear()}</p><h1>${g}</h1><div style="height:14px"></div>`;
  if(doneToday())h1+=`<div class="card"><span class="pill">Hecho hoy</span><h1 style="margin-top:8px">Sesión completada</h1><p class="mu">Descansa. Tu próxima sesión es ${up[0]?fmt(up[0].d)+" · "+SESS[up[0].s].n:"la siguiente del ciclo"}.</p></div>`;
  else h1+=sessCard(s,`<div style="height:12px"></div><button class="btn" onclick="startW()">Comenzar entrenamiento</button><div class="row" style="margin-top:8px"><button class="btn s" onclick="markDone()">Marcar completada</button><button class="btn g" onclick="postpone()">Posponer</button></div>${late?'<p class="mu" style="margin-top:8px">Pospuesta hoy: sigue pendiente para mañana.</p>':""}`);
  h1+=`<div class="card"><div class="row sp"><b>Progreso del ciclo ${S.cn}</b><span class="mu">${S.cyc.length}/5 · ${pc}%</span></div><div class="bar" style="margin-top:8px"><i style="width:${pc}%"></i></div></div>
  <div class="grid"><div class="card stat"><b>${wk}</b><span class="mu">esta semana</span></div><div class="card stat"><b>${mo}</b><span class="mu">este mes</span></div><div class="card stat"><b>${streak()}</b><span class="mu">días de actividad seguidos</span></div><div class="card stat"><b>${Math.round(S.hist.reduce((a,x)=>a+x.min,0))}</b><span class="mu">min entrenados</span></div></div>
  <h2>Próximos entrenamientos</h2>`+up.map(u=>`<div class="card row sp"><div><b>${SESS[u.s].n}</b><div class="mu">${fmt(u.d)}</div></div><span class="pill w">${est(u.s)} min</span></div>`).join("");
  h1+=`<h2>Actividad reciente</h2>`+(S.hist.length?S.hist.slice(0,3).map(histRow).join(""):`<div class="card mu">Aún no hay sesiones. Cuando completes la primera, aparecerá aquí.</div>`);
  return h1}
function histRow(h,i){const x=SESS[h.s];return `<div class="card"><div class="row sp"><b>${x.n}</b><span class="mu">${h.d}</span></div><div class="mu">${h.manual?"Marcada como completada":h.min+" min · "+h.sets+" series"}${h.rpe?" · dificultad "+h.rpe+"/5":""}</div></div>`}
function markDone(){if(confirm("¿Marcar «"+SESS[nextS()].n+"» como completada sin cronometrar?")){finish(nextS(),0,0,true);toast("Sesión completada");render()}}
function postpone(){S.skip=today();save();toast("Pospuesta. Sigue pendiente para mañana");render()}
function plan(){
  return `<h1>Rutina</h1><p class="mu">Ciclo ${S.cyc.length>0?"en curso":"nuevo"}. Las sesiones pendientes se desplazan solas; los fines de semana solo se usan para recuperar.</p><div style="height:12px"></div>`+SESS.map((x,i)=>{const d=S.cyc.includes(i);return `<details class="card"><summary>${x.d} · ${x.n} <span class="pill ${d?"":"w"}">${d?"completada":"pendiente"}</span></summary><div style="margin-top:10px">${x.ex.map(e=>`<p style="margin:6px 0"><b>${e[0]}</b><br><span class="mu">${e[1]} × ${e[2]}${e[3][0]==="s"?" s":""}${e[3].endsWith("l")?" por lado":""}</span></p>`).join("")}</div></details>`}).join("")}
// ---- entrenamiento
function startW(){const s=nextS();w={s,ei:0,set:1,ph:"work",start:Date.now(),done:0,exs:{},paused:false};tab="train";render()}
function exD(){return SESS[w.s].ex[w.ei]}
function tmStart(sec,ph){w.ph=ph;w.end=Date.now()+sec*1000;w.paused=false;w.tot=sec;render()}
function setDone(){const e=exD();w.done++;w.exs[e[0]]=(w.exs[e[0]]||0)+1;
  if(w.set<e[1]){w.set++;tmStart(restFor(e),"rest")}
  else if(w.ei<SESS[w.s].ex.length-1){w.ei++;w.set=1;tmStart(restFor(e,1),"rest")}
  else{w.ph="end";render()}}
function adj(sec){if(w.paused)w.left=Math.max(1000,w.left+sec*1000);else w.end+=sec*1000;tick()}
function pauseT(){if(w.paused){w.end=Date.now()+w.left;w.paused=false}else{w.left=w.end-Date.now();w.paused=true}render()}
function skipRest(){w.ph="work";render()}
function endTimer(){snd();if(w.ph==="rest"){w.ph="work";render()}else{w.ph="work";setDone()}}
function tick(){if(!w||!(w.ph==="rest"||w.ph==="timing"))return;
  const ms=w.paused?w.left:w.end-Date.now();const el=$("#tm");
  if(el)el.textContent=Math.max(0,Math.ceil(ms/1000));
  if(!w.paused&&ms<=0)endTimer()}
setInterval(tick,250);document.addEventListener("visibilitychange",tick);
function quitW(){if(confirm("¿Salir del entrenamiento? Se perderá este avance.")){w=null;render()}}
function saveEnd(){const min=Math.max(1,Math.round((Date.now()-w.start)/60000));
  finish(w.s,min,w.done,false,w.rpe||0,$("#nt").value.trim(),Object.entries(w.exs));w=null;toast("Entrenamiento guardado");go("home")}
function train(){
  if(!w){const s=nextS();return `<h1>Entrenar</h1><div style="height:12px"></div>`+sessCard(s,`<div style="height:12px"></div><button class="btn" onclick="startW()">Comenzar entrenamiento</button>`)+`<p class="mu">Descanso entre series: ${S.rs} s · entre ejercicios: ${S.re} s. Puedes cambiarlos en Más → Ajustes.</p>`}
  if(w.ph==="end")return `<h1>¡Sesión terminada!</h1><p class="mu">${w.done} series en ${Math.max(1,Math.round((Date.now()-w.start)/60000))} min.</p><h2>¿Qué tal ha ido?</h2><div class="row rpe">${[1,2,3,4,5].map(n=>`<button class="${w.rpe===n?"on":""}" onclick="w.rpe=${n};render()">${n}</button>`).join("")}</div><p class="mu" style="margin-top:6px">1 muy fácil · 5 muy difícil</p><label for="nt">Notas</label><textarea id="nt" rows="3" placeholder="Cómo te has encontrado hoy"></textarea><div style="height:14px"></div><button class="btn" onclick="saveEnd()">Guardar sesión</button>`;
  const e=exD(),tot=SESS[w.s].ex.length,timed=e[3][0]==="s",side=e[3].endsWith("l")?" por lado":"";
  const head=`<div class="row sp"><span class="pill">Ejercicio ${w.ei+1} de ${tot}</span><button class="btn g sm" onclick="quitW()">Salir</button></div><div class="bar" style="margin:12px 0"><i style="width:${Math.round(w.done/SESS[w.s].ex.reduce((a,x)=>a+x[1],0)*100)}%"></i></div>${demoHTML()}`;
  const left=w.paused?w.left:(w.end||0)-Date.now();
  if(w.ph==="rest")return head+`<p style="text-align:center"><span class="pill">✓ Serie completada</span></p><p class="mu" style="text-align:center">Descanso de ${w.tot} s · siguiente: ${e[0]}, serie ${w.set}/${e[1]}</p><div class="tm" id="tm">${Math.max(0,Math.ceil(left/1000))}</div><div class="row"><button class="btn g" onclick="pauseT()">${w.paused?"Reanudar":"Pausar"}</button><button class="btn" onclick="skipRest()">Saltar</button></div>`;
  let h=head+`<h1>${e[0]}</h1><p class="mu">Serie ${w.set} de ${e[1]} · objetivo ${e[2]}${timed?" s":" repeticiones"}${side}</p>`;
  if(w.ph==="timing")h+=`<div class="tm" id="tm">${Math.max(0,Math.ceil(left/1000))}</div><div class="row"><button class="btn g" onclick="pauseT()">${w.paused?"Reanudar":"Pausar"}</button></div>`;
  h+=`<div class="card" style="margin-top:12px"><b>Técnica</b><p class="mu">${e[4]}</p></div>`;
  if(timed&&w.ph==="work")h+=`<button class="btn" onclick="tmStart(${e[2]},'timing')">Iniciar ${e[2]} s${e[3]==="sl"?" (cada lado)":""}</button><div style="height:8px"></div><button class="btn g" onclick="setDone()">Serie hecha sin cronómetro</button>`;
  else if(!timed)h+=`<button class="btn" onclick="setDone()">Serie completada</button>`;
  else h+=`<button class="btn g" onclick="w.ph='work';setDone()">Terminar serie ya</button>`;
  return h}
// ---- progreso
function prog(){
  const ws=weekStart(new Date()),bars=[];
  for(let i=5;i>=0;i--){const a=new Date(+ws-i*7*864e5);bars.push({l:a.getDate()+"/"+(a.getMonth()+1),v:S.hist.filter(x=>inWeek(x,a)).length,m:S.hist.filter(x=>inWeek(x,a)).reduce((t,x)=>t+x.min,0)})}
  const mx=Math.max(5,...bars.map(b=>b.v));
  const svg=`<svg viewBox="0 0 300 130" width="100%" role="img" aria-label="Sesiones por semana">${bars.map((b,i)=>{const h=b.v/mx*90;return `<rect x="${i*50+10}" y="${100-h}" width="30" height="${h}" rx="8" fill="var(--ac)"/><text x="${i*50+25}" y="${94-h}" text-anchor="middle" font-size="12" fill="var(--tx)">${b.v}</text><text x="${i*50+25}" y="120" text-anchor="middle" font-size="11" fill="var(--mu)">${b.l}</text>`}).join("")}</svg>`;
  const tot=S.hist.reduce((a,x)=>a+x.sets,0);
  let pm={};S.hist.forEach(h=>h.ex.forEach(e=>pm[e[0]]=(pm[e[0]]||0)+e[1]));
  return `<h1>Mi progreso</h1><h2>Sesiones por semana</h2><div class="card">${svg}</div>
  <div class="grid"><div class="card stat"><b>${S.hist.length}</b><span class="mu">sesiones</span></div><div class="card stat"><b>${tot}</b><span class="mu">series completadas</span></div><div class="card stat"><b>${S.hist.filter(h=>h.manual).length}</b><span class="mu">marcadas sin cronometrar</span></div><div class="card stat"><b>${Object.keys(pm).length}</b><span class="mu">ejercicios distintos</span></div></div>
  <h2>Historial</h2>`+(S.hist.length?S.hist.map((h,i)=>`<details class="card"><summary>${SESS[h.s].n} · ${h.d}</summary><div class="mu" style="margin-top:8px">${h.manual?"Marcada como completada, sin detalle.":h.min+" min · "+h.sets+" series"}${h.rpe?" · dificultad "+h.rpe+"/5":""}<br>${h.ex.map(e=>esc(e[0])+": "+e[1]+" series").join("<br>")}${h.note?`<p style="margin-top:8px;color:var(--tx)">${esc(h.note)}</p>`:""}</div></details>`).join(""):`<div class="card mu">Sin sesiones todavía. Completa un entrenamiento y verás aquí tu gráfico y tu historial.</div>`)}
// ---- más
function more(){
  if(sub==="set")return `<button class="btn g sm" onclick="sub=null;render()">Volver</button><h1 style="margin-top:12px">Ajustes</h1>
  <label for="th">Tema</label><select id="th" onchange="S.theme=this.value;save();applyTheme()"><option value="auto" ${S.theme==="auto"?"selected":""}>Automático</option><option value="light" ${S.theme==="light"?"selected":""}>Claro</option><option value="dark" ${S.theme==="dark"?"selected":""}>Oscuro</option></select>
  <label for="rs">Descanso base entre series (s) · solo si desactivas el automático</label><input id="rs" type="number" min="10" max="600" value="${S.rs}" onchange="setN('rs',this)">
  <label for="re">Descanso base entre ejercicios (s)</label><input id="re" type="number" min="10" max="900" value="${S.re}" onchange="setN('re',this)">
  <label class="row"><input type="checkbox" style="width:auto" ${S.snd?"checked":""} onchange="S.snd=this.checked?1:0;save()"> Sonido al terminar</label>
  <label class="row"><input type="checkbox" style="width:auto" ${S.vib?"checked":""} onchange="S.vib=this.checked?1:0;save()"> Vibración (si el dispositivo lo permite)</label>
  <h2>Copia de seguridad</h2><textarea id="bk" rows="4" placeholder="Pega aquí una copia para importarla"></textarea><div class="row" style="margin-top:8px"><button class="btn s" onclick="exp()">Generar copia</button><button class="btn s" onclick="imp()">Importar</button></div>
  <h2>Reiniciar</h2><button class="btn g" style="color:var(--bad)" onclick="reset()">Borrar todo el seguimiento</button>`;
  if(sub==="cal"){const up=schedule(10);return `<button class="btn g sm" onclick="sub=null;render()">Volver</button><h1 style="margin-top:12px">Calendario</h1><p class="mu">Previsión según lo que te queda pendiente. Nunca hay dos sesiones el mismo día.</p><div style="height:10px"></div>`+up.map(u=>`<div class="card row sp"><div><b>${fmt(u.d)}</b><div class="mu">${SESS[u.s].n}</div></div>${u.d.getDay()%6===0?'<span class="pill">recuperación</span>':""}</div>`).join("")}
  return `<h1>Más</h1><div style="height:12px"></div><button class="card btn g" style="text-align:left" onclick="sub='cal';render()">Calendario</button><button class="card btn g" style="text-align:left" onclick="sub='set';render()">Ajustes</button><p class="mu">Biblioteca, Mi material, Postura y movilidad y recordatorios llegan en la siguiente fase.</p>`}
function setN(k,el){const v=Math.round(+el.value);if(!(v>=10)){toast("Introduce un número de segundos válido");el.value=S[k];return}S[k]=v;if(!w)fit();save();toast("Guardado")}
function exp(){$("#bk").value=JSON.stringify(S);$("#bk").select();toast("Copia generada: cópiala y guárdala")}
function imp(){try{const o=JSON.parse($("#bk").value);if(!Array.isArray(o.hist))throw 0;S=Object.assign({},DEF,o);save();applyTheme();toast("Copia importada");render()}catch(e){toast("La copia no es válida")}}
function reset(){if(confirm("Se borrarán sesiones e historial. ¿Continuar?")){S=Object.assign({},DEF,{theme:S.theme,rs:S.rs,re:S.re});save();w=null;toast("Seguimiento reiniciado");render()}}
function render(){renderNav();$("#app").innerHTML={home,plan,train,prog,more}[tab]();if(tab==="train"&&w&&w.ph!=="end")runDemo(demoKey(exD()[0]));else cancelAnimationFrame(raf)}
/* ===== Fase 2 ===== */
function ensure(){["mat","mob","sug"].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});if(!S.cust)S.cust={};if(!S.rem)S.rem={on:0,t:"18:00"}}
ensure();
const ORIG=SESS.slice(0,5).map(x=>x.ex.slice(3).filter(e=>!e.cool).map(e=>{const c=e.slice(0,5);c[1]=e[5];return c}));
const MOB={n:"Postura y movilidad",d:"Opcional",ex:[["Retracción cervical",2,"10","r","Lleva la barbilla hacia atrás sin inclinar la cabeza."],["Estiramiento de pecho",2,"20","s","Manos detrás, abre el pecho sin arquear la espalda."],["Rotaciones torácicas",2,"10","l","A cuatro apoyos: abre el codo hacia el techo."],["Wall angels",2,"10","r","Rango cómodo, sin dolor."]]};
MOB.ex.forEach(e=>e[5]=e[1]);
Object.assign(POSE,{
curl:["50,10 50,16 50,32 50,43 50,52 50,43 50,52 52,24 52,32 52,24 52,32","50,10 50,16 50,32 50,43 50,52 50,43 50,52 52,26 60,18 52,26 60,18"],
press:["50,10 50,16 50,32 50,43 50,52 50,43 50,52 57,22 54,13 57,22 54,13","50,10 50,16 50,32 50,43 50,52 50,43 50,52 54,8 54,1 54,8 54,1"],
pullup:["50,16 50,20 50,36 50,46 50,54 50,46 50,54 47,12 47,3 47,12 47,3","50,9 50,13 50,29 50,39 50,47 50,39 50,47 42,10 47,3 42,10 47,3"]});
DK.unshift([/Curl/,"curl"],[/Press de hombros/,"press"],[/Remo|Face/,"retract"],[/Dominada/,"pullup"],[/pecho/,"retract"]);
const MTS=["Flexiones normales:Brazos,Tríceps,Hombros,Core|Intermedio|Con rodillas apoyadas|Con pausa abajo|Caderas caídas o codos muy abiertos",
"Flexiones diamante adaptadas:Tríceps,Brazos,Hombros|Intermedio|Manos algo separadas|Diamante completo|Abrir los codos",
"Flexiones pike:Hombros,Tríceps,Brazos|Intermedio|Con manos elevadas|Con pies elevados|Bajar la cabeza hacia delante",
"Flexiones escapulares:Hombros,Espalda,Postura|Básico|Apoyo en rodillas|Con pausa de 2 s|Doblar los codos",
"Toques de hombro en plancha:Core,Hombros|Intermedio|Con rodillas apoyadas|Con pies juntos|Balancear la cadera",
"Plancha frontal:Core,Abdomen,Hombros|Básico|Con rodillas apoyadas|Elevando un pie|Hundir la zona lumbar",
"Dead bug:Abdomen,Core|Básico|Mover solo las piernas|Con pausa de 2 s|Despegar la lumbar del suelo",
"Crunch abdominal controlado:Abdomen|Básico|Rango corto|Con pausa arriba|Tirar del cuello",
"Elevación alterna de rodillas:Abdomen,Core|Básico|Con pies apoyados|Con piernas más estiradas|Balancear la cadera",
"Plancha lateral:Core,Abdomen,Hombros|Intermedio|Con rodilla apoyada|Con elevación de cadera|Cadera hacia atrás",
"Bird dog:Core,Espalda,Postura|Básico|Solo brazo o solo pierna|Con pausa de 3 s|Rotar la cadera",
"Wall angels:Postura,Movilidad,Espalda,Hombros|Básico|Menor recorrido|Pies más lejos de la pared|Arquear la espalda",
"Aperturas en T tumbado:Espalda,Postura,Hombros|Básico|Sin elevar el pecho|Con pausa de 2 s|Encoger los hombros",
"Elevaciones en Y tumbado:Espalda,Postura,Hombros|Intermedio|Brazos más bajos|Con pausa de 2 s|Levantar el cuello",
"Prone cobra:Espalda,Postura|Básico|Elevar menos el pecho|Más tiempo|Forzar el cuello",
"Retracciones escapulares:Espalda,Postura|Básico|Menor recorrido|Con pausa de 3 s|Encoger los hombros",
"Flexiones con manos juntas:Tríceps,Brazos,Hombros|Intermedio|Manos algo separadas|Flexiones diamante|Abrir los codos",
"Plancha con toques de hombro:Core,Hombros|Intermedio|Con rodillas apoyadas|Con pies juntos|Balancear la cadera",
"Sentadillas:Piernas|Básico|Apoyándote en una silla|Con pausa abajo|Rodillas hacia dentro",
"Puente de glúteos:Piernas,Core|Básico|Menor recorrido|A una pierna|Arquear la zona lumbar",
"Círculos de brazos:Hombros,Movilidad|Básico|Círculos pequeños|Círculos más amplios|Encoger los hombros",
"Rotaciones torácicas:Movilidad,Espalda,Postura|Básico|Menor recorrido|Más lento con pausa|Rotar la zona lumbar",
"Retracción cervical:Movilidad,Postura|Básico|Menor recorrido|Con pausa de 3 s|Inclinar la cabeza",
"Estiramiento de pecho:Movilidad,Postura|Básico|Brazos más bajos|Mantener más tiempo|Arquear la espalda"];
const MT={};MTS.forEach(s=>{const i=s.indexOf(":");MT[s.slice(0,i)]=s.slice(i+1)});
const EXT=["Curl de bíceps con mancuernas|Mancuernas|Bíceps,Brazos|curl|12|r|Codos pegados al cuerpo; sube sin balancear.|Con menos peso|Bajada lenta de 4 s|Balancear el tronco",
"Press de hombros con mancuernas|Mancuernas|Hombros,Tríceps,Brazos|press|10|r|Empuja hacia arriba sin arquear la espalda.|Con menos peso|Pausa arriba de 2 s|Arquear la zona lumbar",
"Remo con banda|Bandas elásticas|Espalda,Postura,Bíceps|retract|12|r|Tira hacia atrás juntando los omóplatos.|Banda más suave|Pausa de 2 s atrás|Encoger los hombros",
"Face pull con banda|Bandas elásticas|Hombros,Espalda,Postura|retract|15|r|Tira hacia la cara con los codos altos.|Banda más suave|Pausa de 2 s|Echar el cuerpo hacia atrás",
"Dominadas|Barra de dominadas|Espalda,Bíceps,Brazos|pullup|5|r|Sube con el pecho hacia la barra, sin balanceo.|Descenso lento|Con pausa arriba|Balancear las piernas",
"Sentadilla goblet|Kettlebell|Piernas,Core|squat|12|r|Sostén la pesa junto al pecho y baja con la espalda recta.|Con menos peso|Con pausa abajo|Redondear la espalda"];
const LIB=[];
function addLib(n,g,lv,easy,hard,err,eq,tip,val,ty){LIB.push({n,g:g.split(","),lv,easy,hard,err,eq,tip,val,ty})}
const seen={};SESS.slice(0,5).concat([{ex:WARM},MOB]).forEach(x=>x.ex.forEach(e=>{if(seen[e[0]]||!MT[e[0]])return;seen[e[0]]=1;const m=MT[e[0]].split("|");addLib(e[0],m[0],m[1],m[2],m[3],m[4],"Ninguno",e[4],e[2],e[3])}));
EXT.forEach(s=>{const m=s.split("|");addLib(m[0],m[2],"Intermedio",m[7],m[8],m[9],m[1],m[6],m[4],m[5])});
/* edición de rutinas */
function mut(si,fn){const main=SESS[si].ex.filter((e,i)=>i>=3&&!e.cool).map(e=>{const c=e.slice(0,5);c[1]=e[5];return c});fn(main);S.cust[si]=main;save();applyCust()}
function applyCust(){Object.keys(S.cust).forEach(si=>{const x=SESS[si];if(!x)return;x.ex=WARM.map(e=>{const c=e.slice();c[5]=c[1];return c}).concat(S.cust[si].map(e=>{const c=e.slice(0,5);c[5]=c[1];return c}))});fit()}
function addEx(si,n){const x=LIB.find(l=>l.n===n);if(SESS[si].ex.some(e=>e[0]===n)){toast("Ya está en esa sesión");return}
  if(!confirm("¿Añadir «"+n+"» a "+SESS[si].d+"?"))return;mut(si,m=>m.push([n,3,x.val,x.ty,x.tip]));toast("Ejercicio añadido")}
function delEx(si,j){const x=SESS[si];if(x.ex.length<=6){toast("La sesión necesita al menos 2 ejercicios");return}if(!confirm("¿Quitar «"+x.ex[j][0]+"» de esta sesión?"))return;mut(si,m=>m.splice(j-3,1));render()}
function resetR(){if(!confirm("¿Restaurar la rutina original?"))return;S.cust={};SESS.slice(0,5).forEach((x,i)=>S.cust[i]=ORIG[i].map(e=>e.slice()));save();applyCust();toast("Rutina restaurada");render()}
function plan(){return `<h1>Rutina</h1><p class="mu">Cada sesión se ajusta a 60 min. Puedes quitar ejercicios o añadirlos desde la biblioteca.</p><div style="height:12px"></div>`+SESS.slice(0,5).map((x,i)=>{const d=S.cyc.includes(i);return `<details class="card"><summary>${x.d} · ${x.n} <span class="pill ${d?"":"w"}">${d?"completada":"pendiente"}</span></summary><div style="margin-top:10px">${x.ex.map((e,j)=>`<div class="row sp" style="margin:6px 0"><div><b>${e[0]}</b><br><span class="mu">${e[1]} × ${e[2]}${e[3][0]==="s"?" s":""}${e[3].endsWith("l")?" por lado":""}</span></div>${j>=3&&!e.cool?`<button class="btn g sm" onclick="delEx(${i},${j})">Quitar</button>`:""}</div>`).join("")}</div></details>`}).join("")+`<button class="btn g" onclick="resetR()">Restaurar rutina original</button>`}
/* sugerencias de progresión */
const bump=(v,d)=>v.replace(/(\d+)(?!.*\d)/,m=>String(Math.max(1,+m+d)));
function sugHTML(){return S.sug.length?`<h2>Sugerencias</h2>`+S.sug.map(x=>`<div class="card"><p>${x.k==="up"?`Has completado «${SESS[x.si].n}» con dificultad baja dos veces seguidas. ¿Subimos un poco una repetición, o 5 s en las planchas?`:`«${SESS[x.si].n}» te ha resultado muy dura. ¿Quitamos una repetición para mejorar la técnica?`}</p><div class="row" style="margin-top:10px"><button class="btn sm" onclick="sugA(${x.id},1)">Aceptar</button><button class="btn g sm" onclick="sugA(${x.id},0)">Rechazar</button></div></div>`).join(""):""}
function sugA(id,ok){const x=S.sug.find(a=>a.id===id);S.sug=S.sug.filter(a=>a.id!==id);if(ok&&x){mut(x.si,m=>{const e=m[(S.upn=(S.upn||0)+1)%m.length],t=e[3][0]==="s";e[2]=bump(e[2],x.k==="up"?(t?5:1):(t?-5:-1))});toast("Rutina actualizada")}save();render()}
function saveEnd(){const s=w.s,r=w.rpe||0,min=Math.max(1,Math.round((Date.now()-w.start)/60000));
  if(s===5){S.mob.push(today());save();w=null;toast("Movilidad registrada");go("more");sub="mov";render();return}
  finish(s,min,w.done,false,r,$("#nt").value.trim(),Object.entries(w.exs));
  const pr=S.hist.filter(h=>h.s===s&&!h.manual&&h.rpe);
  if(!S.sug.some(x=>x.si===s)){if(r&&r<=2&&pr[1]&&pr[1].rpe<=2)S.sug.push({id:Date.now(),si:s,k:"up"});else if(r===5)S.sug.push({id:Date.now(),si:s,k:"down"})}
  save();if(S.rem.on)note("Sesión completada. ¡Buen trabajo!");w=null;toast("Entrenamiento guardado");go("home")}
/* animaciones mejoradas */
function demoHTML(){const L=[[2,1],[4,1],[0,0],[1,0],[3,0]];return `<div class="card" style="padding:10px;margin-top:10px"><svg id="demo" viewBox="0 0 100 60" style="width:100%;max-height:180px" role="img" aria-label="Ejemplo animado del ejercicio"><ellipse cx="50" cy="55" rx="46" ry="2.5" fill="var(--ac2)"/><g id="gh" stroke="var(--mu)" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".35"></g>${L.map(([i,f])=>`<polyline id="dl${i}" fill="none" stroke="var(--ac)" stroke-width="${i===0?6.5:4.5}" stroke-linecap="round" stroke-linejoin="round" opacity="${f?0.5:1}"/>`).join("")}${[4,6,8,10].map(i=>`<circle id="dd${i}" r="2" fill="var(--card)" stroke="var(--ac)" stroke-width="1.4"/>`).join("")}<circle id="dh" r="6" fill="var(--ac)"/></svg><p class="mu" style="text-align:center;font-size:13px">Así se hace · la figura tenue marca el final del movimiento</p></div>`}
function runDemo(k){cancelAnimationFrame(raf);const D=POSE[k];if(!D||!$("#demo"))return;
  const pa=s=>s.split(" ").map(q=>q.split(",").map(Number)),A=pa(D[0]),B=pa(D[1]),SEG=[[1,2],[2,3,4],[2,5,6],[1,7,8],[1,9,10]],pl=(P,s)=>s.map(j=>P[j].join(",")).join(" ");
  $("#gh").innerHTML=SEG.map(s=>`<polyline points="${pl(B,s)}"/>`).join("")+`<circle cx="${B[0][0]}" cy="${B[0][1]}" r="5"/>`;
  const t0=performance.now();(function f(t){if(!$("#demo"))return;const ph=((t-t0)/3000)%1,q=ph<.4?ph/.4:ph<.5?1:ph<.9?1-(ph-.5)/.4:0,u=q*q*(3-2*q),P=A.map((a,i)=>[a[0]+(B[i][0]-a[0])*u,a[1]+(B[i][1]-a[1])*u]);
    SEG.forEach((s,i)=>$("#dl"+i).setAttribute("points",pl(P,s)));[4,6,8,10].forEach(i=>{$("#dd"+i).setAttribute("cx",P[i][0]);$("#dd"+i).setAttribute("cy",P[i][1])});$("#dh").setAttribute("cx",P[0][0]);$("#dh").setAttribute("cy",P[0][1]);raf=requestAnimationFrame(f)})(t0)}
/* biblioteca */
let lf="",cur="";
const back=()=>`<button class="btn g sm" onclick="sub=null;render()">Volver</button>`;
function lib(){const F=["Todos","Brazos","Bíceps","Tríceps","Hombros","Espalda","Abdomen","Core","Piernas","Movilidad","Postura"];
  return `<button class="btn g sm" onclick="sub=null;render()">Volver</button><h1 style="margin-top:10px">Biblioteca</h1><div class="row wrap" style="margin:10px 0">${F.map(f=>`<button class="pill ${(lf||"Todos")===f?"":"w"}" style="cursor:pointer;font-size:14px" onclick="lf='${f==="Todos"?"":f}';render()">${f}</button>`).join("")}</div>`+LIB.filter(x=>!lf||x.g.includes(lf)).map(x=>`<div class="card" onclick="cur='${x.n}';sub='ex';render()" style="cursor:pointer"><b>${x.n}</b><div class="mu">${x.g.join(" · ")} · ${x.lv}${x.eq!=="Ninguno"?" · "+x.eq:""}</div></div>`).join("")}
function exDet(){const x=LIB.find(l=>l.n===cur),own=x.eq==="Ninguno"||S.mat.some(m=>m.n.toLowerCase()===x.eq.toLowerCase());
  return `<button class="btn g sm" onclick="sub='lib';render()">Volver</button><h1 style="margin-top:10px">${x.n}</h1><p class="mu">Principal: ${x.g[0]}${x.g.length>1?" · Secundarios: "+x.g.slice(1).join(", "):""}<br>${x.lv} · Material: ${x.eq}${own?"":" (aún no lo tienes)"}</p>${demoHTML()}<div class="card"><b>Cómo hacerlo</b><p class="mu">${x.tip}</p><b>Recomendado</b><p class="mu">${x.val}${x.ty[0]==="s"?" s":" repeticiones"}${x.ty.endsWith("l")?" por lado":""}</p><b>Error habitual</b><p class="mu">${x.err}</p><b>Variante más fácil</b><p class="mu">${x.easy}</p><b>Variante más difícil</b><p class="mu">${x.hard}</p></div><label for="as">Añadir a una sesión</label><div class="row"><select id="as">${SESS.slice(0,5).map((s,i)=>`<option value="${i}">${s.d} · ${s.n}</option>`).join("")}</select><button class="btn sm" onclick="addEx(+$('#as').value,'${x.n}')">Añadir</button></div>`}
/* material */
function matV(){return back()+`<h1 style="margin-top:10px">Mi material</h1>`+(S.mat.length?"":`<div class="card mu">Aún no tienes material. Añade lo que consigas y te mostraré los ejercicios nuevos que puedes hacer.</div>`)+S.mat.map((m,i)=>{const ex=LIB.filter(x=>x.eq.toLowerCase()===m.n.toLowerCase());return `<div class="card"><div class="row sp"><b>${esc(m.n)}</b><span class="row"><button class="btn g sm" onclick="editMat(${i})">Editar</button><button class="btn g sm" onclick="delMat(${i})">Eliminar</button></span></div>${m.note?`<p class="mu">${esc(m.note)}</p>`:""}${ex.length?`<p class="mu" style="margin:8px 0 4px">Ya puedes hacer:</p>`+ex.map(x=>`<button class="pill" style="border:0;margin:3px;cursor:pointer;font-size:14px" onclick="cur='${x.n}';sub='ex';render()">${x.n}</button>`).join(""):`<p class="mu">Aún no tengo ejercicios guardados para este material.</p>`}</div>`}).join("")+`<h2>Añadir material</h2><label for="mn">Nombre</label><input id="mn" list="ml" placeholder="Mancuernas, bandas elásticas…"><datalist id="ml">${["Mancuernas","Bandas elásticas","Esterilla","Barra de dominadas","Kettlebell","Banco de entrenamiento","Rueda abdominal"].map(x=>`<option value="${x}">`).join("")}</datalist><label for="mo">Nota (peso, resistencia…)</label><input id="mo"><div style="height:12px"></div><button class="btn" onclick="addMat()">Añadir</button><p class="mu" style="margin-top:10px">Tu rutina no cambia sola: desde cada ejercicio nuevo eliges tú dónde añadirlo.</p>`}
function addMat(){const n=$("#mn").value.trim();if(!n){toast("Escribe el nombre del material");return}if(S.mat.some(m=>m.n.toLowerCase()===n.toLowerCase())){toast("Ya lo tienes");return}S.mat.push({n,note:$("#mo").value.trim()});save();toast("Material añadido");render()}
function editMat(i){const n=prompt("Nombre",S.mat[i].n);if(!n||!n.trim())return;const o=prompt("Nota",S.mat[i].note||"");S.mat[i]={n:n.trim(),note:(o||"").trim()};save();render()}
function delMat(i){if(confirm("¿Eliminar «"+S.mat[i].n+"»?")){S.mat.splice(i,1);save();render()}}
/* postura y movilidad */
function startMob(){SESS[5]=MOB;w={s:5,ei:0,set:1,ph:"work",start:Date.now(),done:0,exs:{},paused:false};tab="train";sub=null;render()}
function movV(){const n=S.mob.filter(d=>d>=dk(weekStart(new Date()))).length;
  return back()+`<h1 style="margin-top:10px">Postura y movilidad</h1><div class="card"><b>Rutina corta · unos 6 min</b>${MOB.ex.map(e=>`<p class="mu" style="margin:4px 0">${e[0]}: ${e[1]} × ${e[2]}${e[3][0]==="s"?" s":""}${e[3].endsWith("l")?" por lado":""}</p>`).join("")}<p class="mu" style="margin:8px 0">Opcional y diaria. Esta semana: ${n} ${n===1?"día":"días"}${S.mob.includes(today())?" (hoy ya hecha)":""}.</p><button class="btn" onclick="startMob()">Empezar movilidad</button></div>
  <h2>Pausas y ergonomía</h2><div class="card mu"><p>• Pantalla a la altura de los ojos y pies apoyados en el suelo.</p><p>• Cada 45–60 min, levántate 1–2 minutos y haz 5 retracciones cervicales.</p><p>• Relaja los hombros lejos de las orejas y cambia de postura a menudo.</p></div><div class="card mu">Son ejercicios generales y no corrigen deformidades estructurales de la columna. Si notas dolor o crees que tu postura tiene una alteración importante, consulta con un fisioterapeuta o médico.</div>`}
/* cronómetro libre */
let cr={m:"down",tot:60000,acc:0,t0:0,run:0};
const crE=()=>cr.acc+(cr.run?Date.now()-cr.t0:0),mmss=ms=>{const s=Math.floor(ms/1000);return p(Math.floor(s/60))+":"+p(s%60)};
const crShow=()=>mmss(cr.m==="up"?crE():Math.ceil(Math.max(0,cr.tot-crE())/1000)*1000);
function crTog(){if(cr.run){cr.acc=crE();cr.run=0}else{if(cr.m==="down"&&crE()>=cr.tot)cr.acc=0;cr.t0=Date.now();cr.run=1}render()}
function crReset(){cr.acc=0;cr.run=0;render()}
function crMode(m){cr.m=m;cr.acc=0;cr.run=0;render()}
function crAdd(s){cr.tot=Math.max(5000,cr.tot+s*1000);render()}
function crSet(v){v=Math.round(+v);if(!(v>=5)){toast("Introduce al menos 5 segundos");return}cr.tot=v*1000;cr.acc=0;cr.run=0;render()}
setInterval(()=>{if(!cr.run)return;if(cr.m==="down"&&crE()>=cr.tot){cr.acc=cr.tot;cr.run=0;snd();render()}else{const el=$("#crt");if(el)el.textContent=crShow()}},250);
function crV(){return back()+`<h1 style="margin-top:10px">Cronómetro</h1><div class="row" style="margin:10px 0"><button class="btn ${cr.m==="down"?"":"s"}" onclick="crMode('down')">Cuenta atrás</button><button class="btn ${cr.m==="up"?"":"s"}" onclick="crMode('up')">Cronómetro</button></div><div class="tm" id="crt">${crShow()}</div>${cr.m==="down"?`<div class="row"><button class="btn s" onclick="crAdd(-10)">−10 s</button><button class="btn s" onclick="crAdd(10)">+10 s</button></div><label for="cs">Segundos de cuenta atrás</label><input id="cs" type="number" min="5" value="${cr.tot/1000}" onchange="crSet(this.value)">`:""}<div class="row" style="margin-top:12px"><button class="btn" onclick="crTog()">${cr.run?"Pausar":cr.acc?"Reanudar":"Iniciar"}</button><button class="btn g" onclick="crReset()">Reiniciar</button></div>`}
/* recordatorios */
function remV(){const r=S.rem;return `<h2>Recordatorios</h2><label class="row"><input type="checkbox" style="width:auto" ${r.on?"checked":""} onchange="remOn(this.checked)"> Aviso diario de entrenamiento y de sesión completada</label><label for="rt">Hora del entrenamiento</label><input id="rt" type="time" value="${r.t}" onchange="S.rem.t=this.value;save()"><label class="row"><input type="checkbox" style="width:auto" ${r.m?"checked":""} onchange="S.rem.m=this.checked?1:0;save()"> Recordar movilidad (opcional)</label><label for="rm">Hora de movilidad</label><input id="rm" type="time" value="${r.mt||"09:00"}" onchange="S.rem.mt=this.value;save()"><p class="mu">Los avisos solo suenan con la app abierta (limitación de las apps web).</p>`}
async function remOn(v){S.rem.on=v?1:0;if(v){try{const r=await Notification.requestPermission();if(r!=="granted")toast("Permiso de notificaciones denegado")}catch(e){toast("Este navegador no admite notificaciones")}}save()}
function note(t){try{if(Notification.permission==="granted")new Notification("Fitness Tracker",{body:t});else toast(t)}catch(e){toast(t)}}
setInterval(()=>{const n=new Date(),hm=p(n.getHours())+":"+p(n.getMinutes()),k=today();
  if(S.rem.on&&hm===S.rem.t&&S.rem.dk!==k&&!doneToday()){S.rem.dk=k;save();note(S.skip===k?"Sesión pendiente: sigue esperándote":"Hoy toca: "+SESS[nextS()].n)}
  if(S.rem.m&&hm===(S.rem.mt||"09:00")&&S.rem.mk!==k){S.rem.mk=k;save();note("Es hora de tu rutina de movilidad")}},20000);
/* menú Más y render */
function more2(){
  if(sub==="lib")return lib();if(sub==="ex")return exDet();if(sub==="mat")return matV();if(sub==="mov")return movV();if(sub==="cr")return crV();
  if(sub==="set")return more()+remV();if(sub==="cal")return more();
  const B=[["lib","Biblioteca de ejercicios"],["mat","Mi material"],["mov","Postura y movilidad"],["cal","Calendario"],["cr","Cronómetro"],["set","Ajustes"]];
  return `<h1>Más</h1><div style="height:12px"></div>`+B.map(b=>`<button class="card btn g" style="text-align:left" onclick="sub='${b[0]}';render()">${b[1]}</button>`).join("")}
function render(){ensure();if(!w)SESS.length=5;renderNav();let h=({home,plan,train,prog,more:more2}[tab])();if(tab==="home"||tab==="prog")h+=sugHTML();$("#app").innerHTML=h;
  if(tab==="train"&&w&&w.ph!=="end")runDemo(demoKey(exD()[0]));else if(tab==="more"&&sub==="ex")runDemo(demoKey(cur));else cancelAnimationFrame(raf)}
if(Object.keys(S.cust).length)applyCust();
/* ===== Fase 3 ===== */
function restFor(e,between){if(e.cool||S.auto===0)return between?S.re:S.rs;const n=e[0],t=e[3][0]==="s";
  const s=/Flexiones|Dominadas|Sentadilla|Press|Curl|Remo/.test(n)?75:/Círculos|Rotaciones|Retracci|Estiramiento|Wall/.test(n)?25:t?45:50;return between?s+30:s}
function fit(){SESS.slice(0,5).forEach((x,si)=>{x.ex=x.ex.filter(e=>!e.cool);x.ex.forEach(e=>e[1]=e[5]);const m=x.ex.slice(3);let i=0;
  while(estSec(si)<3300&&i<60){const e=m[i%m.length];if(e[1]<6)e[1]++;i++}
  const last=x.ex[x.ex.length-1],c=Math.max(30,Math.min(900,3600-estSec(si)-restFor(last,1)));
  const cd=["Estiramiento y respiración",1,String(c),"s","Estira pecho, espalda y hombros con calma y respira hondo."];cd.cool=1;cd[5]=1;x.ex.push(cd)})}
fit();
/* animaciones con pasos */
Object.assign(POSE,{
neck:["56,10 51,16 50,32 50,43 50,52 50,43 50,52 50,24 50,32 50,24 50,32","49,10 49,16 50,32 50,43 50,52 50,43 50,52 50,24 50,32 50,24 50,32"],
chest:["50,10 50,16 50,32 50,43 50,52 50,43 50,52 46,24 44,32 46,24 44,32","52,10 51,16 50,32 50,43 50,52 50,43 50,52 42,24 34,22 42,24 34,22"],
circ:["50,10 50,16 50,32 50,43 50,52 50,43 50,52 54,8 54,0 54,8 54,0","50,10 50,16 50,32 50,43 50,52 50,43 50,52 46,28 44,38 46,28 44,38"]});
DK.unshift([/cervical/,"neck"],[/Estiramiento de pecho/,"chest"],[/Círculos/,"circ"]);
const CUE={push:["Empuja el suelo hasta estirar los brazos","Baja el pecho con los codos a 45°"],pike:["Empuja y sube la cadera","Baja la cabeza entre los brazos"],scap:["Aleja el suelo: espalda alta redondeada","Junta los omóplatos sin doblar los codos"],plank:["Respira y mantén el abdomen firme","Cuerpo recto, sin hundir la cadera"],tap:["Apoya la mano y vuelve a la plancha","Toca el hombro sin mover la cadera"],dead:["Vuelve a la posición inicial","Extiende brazo y pierna contrarios sin despegar la lumbar"],crunch:["Baja despacio","Sube el pecho contrayendo el abdomen"],knees:["Cambia de pierna","Sube una rodilla, la otra estirada"],side:["Baja la cadera con control","Eleva la cadera: cuerpo en línea"],bird:["Vuelve a cuatro apoyos","Extiende brazo y pierna contrarios"],angel:["Baja los brazos pegados a la pared","Sube los brazos pegados a la pared"],T:["Baja los brazos con control","Eleva los brazos a los lados juntando omóplatos"],Y:["Baja los brazos","Eleva los brazos en Y, pulgares arriba"],cobra:["Baja el pecho despacio","Eleva el pecho, cuello largo"],retract:["Vuelve a la posición inicial","Junta los omóplatos llevando los codos atrás"],squat:["Sube empujando con los talones","Baja con la espalda recta y rodillas alineadas"],bridge:["Baja la cadera despacio","Sube la cadera apretando glúteos"],rot:["Vuelve a cuatro apoyos","Abre el codo hacia el techo"],curl:["Baja lento","Sube la mancuerna sin balancear"],press:["Baja a los hombros","Empuja hacia arriba"],pullup:["Baja con control","Sube el pecho hacia la barra"],neck:["Relaja","Barbilla atrás, como si hicieras papada"],chest:["Relaja","Abre el pecho llevando las manos atrás"],circ:["Sigue el círculo","Círculo amplio hacia atrás"]};
function demoHTML(){const L=[[2,1],[4,1],[0,0],[1,0],[3,0]];return `<div class="card" style="padding:10px;margin-top:10px"><svg id="demo" viewBox="0 0 100 60" style="width:100%;max-height:180px" role="img" aria-label="Ejemplo animado del ejercicio"><ellipse cx="50" cy="55" rx="46" ry="2.5" fill="var(--ac2)"/><g id="gh" stroke="var(--mu)" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".35"></g>${L.map(([i,f])=>`<polyline id="dl${i}" fill="none" stroke="var(--ac)" stroke-width="${i===0?6.5:4.5}" stroke-linecap="round" stroke-linejoin="round" opacity="${f?0.5:1}"/>`).join("")}${[4,6,8,10].map(i=>`<circle id="dd${i}" r="2" fill="var(--card)" stroke="var(--ac)" stroke-width="1.4"/>`).join("")}<circle id="dh" r="6" fill="var(--ac)"/></svg><p id="dc" style="text-align:center;font-weight:600;min-height:24px;margin-top:4px"></p><p class="mu" style="text-align:center;font-size:12px">Vista lateral · la figura tenue marca el final del movimiento</p></div>`}
function runDemo(k){cancelAnimationFrame(raf);const D=POSE[k];if(!D||!$("#demo"))return;
  const pa=s=>s.split(" ").map(q=>q.split(",").map(Number)),A=pa(D[0]),B=pa(D[1]),SEG=[[1,2],[2,3,4],[2,5,6],[1,7,8],[1,9,10]],pl=(P,s)=>s.map(j=>P[j].join(",")).join(" "),C=CUE[k]||["",""];
  $("#gh").innerHTML=(k==="angel"?'<line x1="43" y1="2" x2="43" y2="54" stroke-width="2.5"/>':"")+SEG.map(s=>`<polyline points="${pl(B,s)}"/>`).join("")+`<circle cx="${B[0][0]}" cy="${B[0][1]}" r="5"/>`;
  let last=-1;const t0=performance.now();(function f(t){if(!$("#demo"))return;const ph=((t-t0)/3200)%1,q=ph<.4?ph/.4:ph<.5?1:ph<.9?1-(ph-.5)/.4:0,u=q*q*(3-2*q),P=A.map((a,i)=>[a[0]+(B[i][0]-a[0])*u,a[1]+(B[i][1]-a[1])*u]),st=ph<.5?1:0;
    if(st!==last){last=st;$("#dc").textContent=(st?"① ":"② ")+C[st]}
    SEG.forEach((s,i)=>$("#dl"+i).setAttribute("points",pl(P,s)));[4,6,8,10].forEach(i=>{$("#dd"+i).setAttribute("cx",P[i][0]);$("#dd"+i).setAttribute("cy",P[i][1])});$("#dh").setAttribute("cx",P[0][0]);$("#dh").setAttribute("cy",P[0][1]);raf=requestAnimationFrame(f)})(t0)}
/* entrenador IA */
let chat=[];
const DAYG={"Bíceps":0,"Brazos":0,"Hombros":0,"Tríceps":3,"Espalda":2,"Postura":2,"Piernas":4,"Core":1,"Abdomen":1},DNS=["lunes","martes","miércoles","jueves","viernes"];
const brief=()=>SESS.slice(0,5).map((x,i)=>({day:i,name:x.d,ex:x.ex.filter((e,j)=>j>=3&&!e.cool).map(e=>({ex:e[0],sets:e[5],val:e[2],type:e[3]}))}));
const mainEx=d=>SESS[d].ex.filter((e,j)=>j>=3&&!e.cool);
function localCoach(msg){const t=msg.toLowerCase(),ch=[];let r="";
  const dd=DNS.map((d,i)=>t.includes(d)?i:-1).filter(i=>i>=0),D=dd.length?dd:[0,1,2,3,4];
  const MM=[["mancuerna","Mancuernas"],["banda","Bandas elásticas"],["dominada","Barra de dominadas"],["barra","Barra de dominadas"],["kettlebell","Kettlebell"],["pesa rusa","Kettlebell"],["banco","Banco de entrenamiento"],["esterilla","Esterilla"],["rueda","Rueda abdominal"]];
  const nm=[...new Set(MM.filter(m=>t.includes(m[0])).map(m=>m[1]))],pick=d=>mainEx(d).filter((e,k)=>k%2===(S.upn||0)%2).slice(0,3);
  if(/dolor|lesi|molest|mareo/.test(t))return{reply:"Si notas dolor no subo la carga. Descansa, baja la intensidad y, si persiste, consulta con un fisioterapeuta o médico.",ch:[]};
  if(nm.length){nm.forEach(n=>{ch.push({op:"mat",name:n});LIB.filter(x=>x.eq===n).forEach(x=>ch.push({op:"add",day:DAYG[x.g[0]]??0,ex:x.n}))});r="Anoto tu material nuevo y te propongo ejercicios para ampliar tu rutina."}
  else if(/subir|aument|más difícil|mas dificil|buen|bien|fácil|facil|cómod|comod|sobra/.test(t)&&!/muy dif|demasiado|me cuesta/.test(t)){D.forEach(d=>pick(d).forEach(e=>ch.push({op:"set",day:d,ex:e[0],val:bump(e[2],e[3][0]==="s"?5:1)})));r="Buen trabajo. Subo poco a poco: +1 repetición o +5 s en ejercicios principales."}
  else if(/difícil|dificil|cuesta|demasiado|cansad|agotad|bajar|reducir/.test(t)){D.forEach(d=>pick(d).forEach(e=>ch.push({op:"set",day:d,ex:e[0],val:bump(e[2],e[3][0]==="s"?-5:-1)})));r="Entendido. Bajo un poco la carga para que ganes técnica y recuperación."}
  else r="Cuéntame cómo te ha ido (por ejemplo «voy bien y quiero subir la dificultad») o qué material has conseguido.";
  return{reply:r,ch}}
function cleanCh(a){const out=[];(Array.isArray(a)?a:[]).slice(0,12).forEach(c=>{if(!c||typeof c!=="object")return;
  if(c.op==="mat"&&typeof c.name==="string"&&c.name.trim()){out.push({op:"mat",name:c.name.trim().slice(0,40)});return}
  if(!["set","add","remove"].includes(c.op)||!Number.isInteger(c.day)||c.day<0||c.day>4)return;const main=mainEx(c.day).map(e=>e[0]);
  if(c.op==="add"&&LIB.some(x=>x.n===c.ex)&&!main.includes(c.ex))out.push({op:"add",day:c.day,ex:c.ex});
  if(c.op==="remove"&&main.includes(c.ex)&&main.length>2)out.push({op:"remove",day:c.day,ex:c.ex});
  if(c.op==="set"&&main.includes(c.ex)){const o={op:"set",day:c.day,ex:c.ex};if(Number.isInteger(c.sets)&&c.sets>=1&&c.sets<=6)o.sets=c.sets;if(typeof c.val==="string"&&/^\d{1,3}(-\d{1,3})?$/.test(c.val))o.val=c.val;if(o.sets||o.val)out.push(o)}});return out}
async function askCoach(msg){try{const sm=window.claude&&await claude.use("sample");if(sm){
  const P=`Eres el entrenador de una app de entrenamiento en casa. Rutina actual (JSON): ${JSON.stringify(brief())}. Material del usuario: ${S.mat.map(m=>m.n).join(", ")||"ninguno"}. Ejercicios de la biblioteca [material]: ${LIB.map(x=>x.n+" ["+x.eq+"]").join("; ")}.
El usuario te cuenta cómo va o qué material tiene. Responde SOLO con JSON: {"reply":"texto breve en español","changes":[{"op":"set","day":0-4,"ex":"nombre exacto","sets":n,"val":"8-12"},{"op":"add","day":0-4,"ex":"nombre exacto de la biblioteca"},{"op":"remove","day":0-4,"ex":"nombre"},{"op":"mat","name":"material"}]}.
Reglas: progresión gradual (máx. +2 repeticiones o +5 s por ejercicio y máx. 4 ejercicios modificados); la app ajusta cada sesión a 1 hora, no hables de duración; prioriza recuperación y equilibrio muscular; si hay dolor, no subas carga y recomienda un profesional; no uses métricas de peso corporal ni estética; solo ejercicios de la biblioteca, usando el material que el usuario dice tener; si dice que tiene material nuevo, incluye op "mat" y propón como máximo 1 ejercicio nuevo por día. Si solo conversa, changes=[].
Mensaje del usuario: ${msg}`;
  const j=await sm.json([{role:"user",content:P}],{cache:false});return{reply:String(j.reply||"").slice(0,600),ch:cleanCh(j.changes)}}}catch(e){}
  return localCoach(msg)}
async function sendCoach(){const m=$("#cm").value.trim();if(!m){toast("Escribe un mensaje");return}chat.push({r:"u",t:m},{r:"c",t:"Pensando…"});render();const i=chat.length-1,a=await askCoach(m);chat[i]={r:"c",t:a.reply||"No he entendido el mensaje.",ch:a.ch||[]};render()}
const chTxt=c=>c.op==="mat"?"Añadir material: "+c.name:c.op==="add"?DNS[c.day]+": añadir "+c.ex:c.op==="remove"?DNS[c.day]+": quitar "+c.ex:DNS[c.day]+" · "+c.ex+": "+(c.sets?c.sets+" series ":"")+(c.val?"× "+c.val:"");
function applyCh(i){const m=chat[i];m.ch.forEach(c=>{if(c.op==="mat"){if(!S.mat.some(x=>x.n.toLowerCase()===c.name.toLowerCase()))S.mat.push({n:c.name,note:""});return}
  mut(c.day,main=>{const k=main.findIndex(e=>e[0]===c.ex);if(c.op==="set"&&k>=0){if(c.sets)main[k][1]=c.sets;if(c.val)main[k][2]=c.val}else if(c.op==="add"&&k<0){const x=LIB.find(l=>l.n===c.ex);main.push([x.n,3,x.val,x.ty,x.tip])}else if(c.op==="remove"&&k>=0&&main.length>2)main.splice(k,1)})});
  S.upn=(S.upn||0)+1;m.done=1;save();toast("Rutina actualizada");render()}
function coachV(){return back()+`<h1 style="margin-top:10px">Entrenador IA</h1><p class="mu">Cuéntame cómo te va o qué material tienes y te propongo cambios en series, repeticiones, tiempos y ejercicios. Nada cambia hasta que lo aceptes.</p><div style="height:8px"></div>`+chat.map((m,i)=>`<div class="card" style="${m.r==="u"?"background:var(--ac2);margin-left:28px":"margin-right:20px"}"><p>${esc(m.t)}</p>${m.ch&&m.ch.length?`<ul style="padding-left:18px;margin:8px 0">${m.ch.map(c=>`<li class="mu">${esc(chTxt(c))}</li>`).join("")}</ul>${m.done?`<span class="pill">Aplicado</span>`:`<div class="row"><button class="btn sm" onclick="applyCh(${i})">Aplicar cambios</button><button class="btn g sm" onclick="chat[${i}].ch=[];render()">Descartar</button></div>`}`:""}</div>`).join("")+`<label for="cm">Tu mensaje</label><textarea id="cm" rows="3" placeholder="Ej.: voy muy bien y quiero subir la dificultad · He conseguido unas bandas elásticas"></textarea><div style="height:10px"></div><button class="btn" onclick="sendCoach()">Enviar</button>`}
const autoV=()=>`<label class="row" style="margin-top:16px"><input type="checkbox" style="width:auto" ${S.auto===0?"":"checked"} onchange="S.auto=this.checked?1:0;save();if(!w)fit()"> Descansos automáticos por ejercicio (recomendado)</label>`;
function more2(){
  if(sub==="lib")return lib();if(sub==="ex")return exDet();if(sub==="mat")return matV();if(sub==="mov")return movV();if(sub==="cr")return crV();if(sub==="coach")return coachV();
  if(sub==="set")return more()+autoV()+remV();if(sub==="cal")return more();
  const B=[["coach","Entrenador IA"],["lib","Biblioteca de ejercicios"],["mat","Mi material"],["mov","Postura y movilidad"],["cal","Calendario"],["cr","Cronómetro"],["set","Ajustes"]];
  return `<h1>Más</h1><div style="height:12px"></div>`+B.map(b=>`<button class="card btn g" style="text-align:left" onclick="sub='${b[0]}';render()">${b[1]}</button>`).join("")}
function render(){ensure();if(!w)SESS.length=5;renderNav();let h=({home,plan,train,prog,more:more2}[tab])();if(tab==="home"){h+=sugHTML()+`<button class="card btn s" style="margin-top:12px" onclick="tab='more';sub='coach';render()">Hablar con el entrenador IA</button>`}else if(tab==="prog")h+=sugHTML();$("#app").innerHTML=h;
  if(tab==="train"&&w&&w.ph!=="end")runDemo(demoKey(exD()[0]));else if(tab==="more"&&sub==="ex")runDemo(demoKey(cur));else cancelAnimationFrame(raf)}
applyTheme();render();
