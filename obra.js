// Portada: la línea de corte mueve la curva de avance y la maqueta.
// p: avance programado, r: avance real y proyectado, en milésimas; f: fecha de cada día (mes y día), de lunes a domingo. Obra ficticia.
const p=[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,48,52,55,59,62,66,69,73,76,80,84,87,91,94,98,100,103,106,108,111,113,119,124,130,135,141,147,152,158,163,168,172,176,180,183,187,190,193,196,199,202,205,208,211,214,217,220,223,226,228,231,234,237,247,256,266,276,286,296,306,315,322,330,337,344,353,363,376,390,409,428,447,466,484,503,522,541,557,573,587,598,610,621,633,644,658,672,684,697,710,722,734,745,754,763,770,777,787,798,809,820,830,841,851,861,872,882,893,902,910,918,926,934,942,949,954,960,965,971,976,980,984,986,989,991,992,993,994,995,996,996,997,998,999,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000];
const r=[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,29,31,33,35,37,39,41,43,44,47,50,53,56,58,61,64,67,70,73,75,78,81,84,87,89,92,95,98,100,103,106,108,111,113,119,124,130,135,141,147,152,158,163,168,172,176,180,183,187,190,192,195,197,200,202,205,207,210,212,214,217,220,223,226,228,231,234,237,246,255,265,274,283,293,302,312,318,325,332,338,347,356,365,378,391,405,423,441,460,478,496,514,533,551,564,572,580,589,597,602,607,612,622,631,641,650,660,669,679,688,696,707,717,727,740,754,768,780,791,803,815,827,840,852,865,877,888,900,911,921,931,940,947,954,961,968,975,980,984,986,989,991,992,993,994,995,996,996,997,998,999,1000];
const f=[302,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330,331,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,722,723,724,725,726,727,728,729,730,731,801,802,803,804,805,806,807,808,809,810,811,812,813,814];
const CORTE=105,CONTRATO=157,FIN=166,CPS=24;
const MES=["","enero","febrero","marzo","abril","mayo","junio","julio","agosto"];
const v=document.getElementById("obra"),sv=document.getElementById("curva"),ra=document.getElementById("fecha"),le=document.getElementById("lectura");
let dia=CORTE,sola=false,lista=false;
const dma=d=>`${f[d]%100} de ${MES[Math.floor(f[d]/100)]}`,pc=x=>Math.round(x/10)+"%";
function dibuja(){
  const W=sv.clientWidth,H=sv.clientHeight,b=H-24,t=8;if(!W)return;
  const x=d=>d/FIN*(W-2)+1,y=q=>b-q/1000*(b-t),li=(s,a,z)=>s.slice(a,z+1).map((q,i)=>`${i?"L":"M"}${x(a+i).toFixed(1)} ${y(q).toFixed(1)}`).join("");
  let g=`<path d="M0 ${b}H${W}" stroke="#7b8692" stroke-width="1"/>`,m=0;
  for(let d=1;d<=FIN;d++){const k=Math.floor(f[d]/100);if(k!=m){m=k;const n=W<620?MES[k].slice(0,3):MES[k];g+=`<path d="M${x(d-1).toFixed(1)} ${b}v6" stroke="#7b8692"/><text x="${(x(d-1)+5).toFixed(1)}" y="${H-4}">${n}</text>`}}
  const ma=(d,h,tx,c)=>`<path d="M${x(d).toFixed(1)} ${b}V${b-h}" stroke="${c}" stroke-width="2"/><text x="${(x(d)-7).toFixed(1)}" y="${b-h+11}" text-anchor="end" class="ro" style="fill:${c}">${tx}</text>`;
  g+=`<path d="${li(p,0,CONTRATO)}" fill="none" stroke="#8f9aa6" stroke-width="3" stroke-linejoin="round"/>`;
  g+=`<path d="${li(r,CORTE,FIN)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><path d="${li(r,0,CORTE)}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
  g+=`<g id="lc"><path d="M0 -6V${b}" stroke="#ff5a3c" stroke-width="3"/><g><circle r="16" fill="#ff5a3c" stroke="#20252b" stroke-width="3"/><path d="M-4 -5 -9 0l5 5M4 -5 9 0l-5 5" fill="none" stroke="#20252b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
  sv.innerHTML=g+ma(CONTRATO,30,"Contrato, 5 ago","#c4ccd4")+ma(FIN,56,"Proyectado, 14 ago","#ffffff");
  sv._=[x,y];pinta(dia)
}
function pinta(d){
  dia=d;if(!sv._)return;const[x,y]=sv._,g=document.getElementById("lc"),fut=d>CORTE;
  g.setAttribute("transform",`translate(${x(d).toFixed(1)} 0)`);g.children[1].setAttribute("transform",`translate(0 ${y(r[d]).toFixed(1)})`);
  le.classList.toggle("fut",fut);le.children[0].textContent=dma(d);le.children[1].textContent=pc(p[d])+" programado";le.children[2].textContent=pc(r[d])+(fut?" proyectado":" ejecutado");
  ra.value=d;ra.setAttribute("aria-valuetext",`${dma(d)}: ${le.children[1].textContent}, ${le.children[2].textContent}`)
}
function va(d){pinta(d);if(v.readyState)v.currentTime=(d-1)/CPS+.01;else v.addEventListener("loadedmetadata",()=>{v.currentTime=(dia-1)/CPS+.01},{once:true})}
// si el servidor no permite saltar dentro del video, se descarga completo y se usa desde la memoria
v.addEventListener("loadedmetadata",()=>{const s=v.seekable;if(!s.length||s.end(s.length-1)<1)fetch(v.currentSrc).then(q=>q.blob()).then(q=>{v.src=URL.createObjectURL(q);sola?v.play().then(sigue):va(dia)}).catch(()=>{})},{once:true});
// al abrir la página, la obra avanza sola hasta la fecha de corte
function sigue(){
  if(!sola)return;const d=Math.min(CORTE,Math.floor(v.currentTime*CPS)+1);pinta(d);
  if(d>=CORTE){sola=false;v.pause();va(CORTE);return}
  v.requestVideoFrameCallback?v.requestVideoFrameCallback(sigue):requestAnimationFrame(sigue)
}
const elige=d=>{lista=true;sola=false;v.pause();va(Math.max(1,Math.min(FIN,d)))};
ra.addEventListener("input",()=>elige(+ra.value));
// con el mouse o el dedo, la línea de corte queda justo donde se toca; al desplazar la página en vertical no cambia
const cu=sv.parentNode,enX=e=>{const q=sv.getBoundingClientRect();elige(Math.round((e.clientX-q.left-1)/(q.width-2)*FIN))};let asa=0,x0,y0; // 0: sin contacto, 1: contacto sin definir, 2: arrastrando la línea
cu.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;asa=1;cu.setPointerCapture(e.pointerId);if(e.pointerType=="mouse"){asa=2;enX(e)}});
cu.addEventListener("pointermove",e=>{const a=Math.abs(e.clientX-x0),b=Math.abs(e.clientY-y0);if(asa==1&&a>5&&a>b)asa=2;if(asa==2)enX(e)});
cu.addEventListener("pointerup",e=>{if(asa==2||asa==1&&Math.hypot(e.clientX-x0,e.clientY-y0)<9)enX(e);asa=0});
cu.addEventListener("pointercancel",()=>{asa=0});
new ResizeObserver(dibuja).observe(sv);dibuja();
if(matchMedia("(prefers-reduced-motion: reduce)").matches)va(CORTE);
else{pinta(1);const ini=()=>{if(lista)return;lista=sola=true;v.play().then(sigue).catch(()=>{sola=false;va(CORTE)})};v.readyState>2?ini():v.addEventListener("canplay",ini,{once:true});setTimeout(ini,1500)}
// las imágenes y los videos no ofrecen el menú de guardar
document.addEventListener("contextmenu",e=>{if(e.target.closest("img,video,picture,.curva"))e.preventDefault()});
document.addEventListener("dragstart",e=>{if(e.target.closest("img,video,picture"))e.preventDefault()});
