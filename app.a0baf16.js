{
const $$=(s,r=document)=>[...r.querySelectorAll(s)], $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* Idioma: arranca en inglés; pasa a español con la bandera o con ?lang=es en el link */
let ingles=new URLSearchParams(location.search).get('lang')!=='es';
const T=s=>ingles?EN[s]||s:s;
const ES=Object.fromEntries(Object.entries(EN).map(([a,b])=>[b,a]));
const traducir=()=>{
 const de=ingles?EN:ES, w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(w.nextNode()){
  const n=w.currentNode, t=n.data.trim();
  if(t&&Object.hasOwn(de,t)&&!n.parentElement.closest('.prompt,script'))n.data=n.data.replace(t,()=>de[t]);
 }
 $$('[aria-label],[alt],[title]').forEach(e=>['aria-label','alt','title'].forEach(a=>{
  const t=e.getAttribute(a); if(!t)return;
  if(Object.hasOwn(de,t))e.setAttribute(a,de[t]);
 }));
 $$('.tira').forEach(t=>t.setAttribute('aria-label',T('Piezas de')+' '+$('h2',t.closest('.panel')).textContent));
 $$('.par').forEach(p=>{const t=$('.prompt',p), n=$('figcaption span',p);if(t&&n)t.setAttribute('aria-label','Prompt: '+n.textContent)});
 document.documentElement.lang=ingles?'en':'es-AR'; document.title=T('Uriel Nosovisky, imagen y video con IA');
 $$('#idioma button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.l==='en')===ingles));
};

const I={
 pausa:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="currentColor" d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>',
 play:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="currentColor" d="M4 1.5 16.5 9 4 16.5z"/></svg>',
 mudo:'<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="currentColor" d="M2 8h4l5-4.5v15L6 14H2z"/><path stroke="currentColor" stroke-width="2" d="m14 8 6 6m0-6-6 6"/></svg>',
 sonido:'<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="currentColor" d="M2 8h4l5-4.5v15L6 14H2z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M14 7.5a5 5 0 0 1 0 7M16.5 5a8.5 8.5 0 0 1 0 12"/></svg>',
 der:'<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.5" d="M3 11h15M12 4.5 18.500 11 12 17.500"/></svg>',
 izq:'<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.5" d="M19 11H4M10 4.500 3.500 11 10 17.500"/></svg>'};
const MUDOS=['oli-adelanto'];

/* Los bloques sin título siguen en el paso anterior */
const pasos=p=>p.bloques.reduce((r,b)=>{
 if(!b.titulo&&r.length)r.at(-1).piezas.push(...b.piezas); else r.push({...b,piezas:[...b.piezas]});
 return r;
},[]);
const pieza=(o,abierto)=>{
 const media=o.video
  ?`<video data-src="assets/${o.video}.mp4" poster="assets/${o.video}.jpg" width="${o.w}" height="${o.h}" muted loop playsinline aria-label="${esc(o.alt)}"></video><div class="botones">${MUDOS.includes(o.video)?'':`<button type="button" class="redondo vidrio voz" aria-label="Activar el sonido">${I.mudo}</button>`}<button type="button" class="redondo vidrio marcha" aria-label="Reproducir el video">${I.play}</button></div>`
  :`<img src="assets/${o.foto}.jpg" width="${o.w}" height="${o.h}" loading="lazy" draggable="false" alt="${esc(o.alt)}">`;
 const cap=o.nombre||o.prompt?`<figcaption>${o.nombre?`<span class="vidrio">${esc(o.nombre)}</span>`:''}${o.prompt?`<button type="button" class="ver vidrio" aria-expanded="${abierto}">${abierto?'Cerrar prompt':'Ver prompt'}</button>`:''}</figcaption>`:'';
 return `<div class="par${o.prompt&&o.w>o.h?' ancha':''}" style="--r:${(o.w/o.h).toFixed(4)};--fondo:url(assets/${o.video||o.foto}.jpg)"><figure class="pieza${o.w/o.h>2?' larga':''}"><div class="medio">${media}${cap}</div></figure>`+
  (o.prompt?`<div class="guion"${abierto?'':' hidden'}><div class="tapa"><p>Prompt</p><button type="button" class="redondo cruz" aria-label="Cerrar prompt"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path stroke="currentColor" stroke-width="2.5" d="m2.5 2.500 13 13m0-13-13 13"/></svg></button></div>${o.refs?`<p class="nota">${esc(o.refs)}</p>`:''}<div class="prompt" lang="en" tabindex="0" role="region" aria-label="Prompt: ${esc(o.nombre)}">${esc(o.prompt)}</div><button type="button" class="copiar">Copiar prompt</button></div>`:'')+'</div>';
};
const paso=(b,sola)=>`<section class="paso${b.titulo?"":" sin"}" data-titulo="${esc(b.titulo||'')}"><header>${b.titulo?`<h3>${esc(b.titulo)}</h3>`:''}${b.texto||b.credito?`<p>${[b.texto,b.credito].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join(' ')}</p>`:''}</header><div class="piezas">${b.piezas.map(o=>pieza(o,sola)).join('')}</div></section>`;

$('#tabs').innerHTML=PROYECTOS.map(p=>`<button type="button" role="tab" id="tab-${p.id}" aria-controls="${p.id}-panel" data-id="${p.id}">${esc(p.tab)}</button>`).join('');
$('#paneles').innerHTML=PROYECTOS.map(p=>{
 const ps=pasos(p), sola=ps.length===1&&ps[0].piezas.length===1;
 return `<section class="panel" role="tabpanel" id="${p.id}-panel" aria-labelledby="tab-${p.id}" hidden>
<div class="texto"><h2>${esc(p.titulo)}</h2>${p.texto.map(t=>`<p>${esc(t)}</p>`).join('')}<dl><dt>Motor</dt><dd>${esc(p.motor)}</dd></dl></div>
<div class="recorrido"><div class="tira" tabindex="0" role="region" aria-label="Piezas de ${esc(p.titulo)}">${ps.map(b=>paso(b,sola)).join('')}</div>
<div class="mandos"><button type="button" class="atras"><i>${I.izq}</i><span></span></button><button type="button" class="adelante"><span></span><i>${I.der}</i></button></div></div></section>`}).join('');

/* Videos: se bajan recién cuando se ven, y se pausan al salir de pantalla */
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cargar=v=>v.carga??=(async()=>{
 const ruta=v.dataset.src;
 try{const r=await fetch(ruta);if(!r.ok)throw 0;v.src=URL.createObjectURL(await r.blob())}catch{v.src=ruta}
})();
const verVideos=new IntersectionObserver(es=>es.forEach(async({target,isIntersecting})=>{
 const v=target.video||target;
 v.visible=isIntersecting;
 if(!isIntersecting)return v.pause();
 await cargar(v);
 if(v.visible&&!quieto&&!v.parado)v.play().catch(()=>{});
}),{threshold:.25});
$$('main video, .metodo video').forEach(v=>{
 const caja=v.closest('.medio, .hace'); verVideos.observe(v.id==='par'?caja:v); if(v.id==='par')caja.video=v;
 const m=$('.marcha',caja), s=$('.voz',caja);
 const ver=()=>{m.innerHTML=v.paused?I.play:I.pausa;m.setAttribute('aria-label',T(v.paused?'Reproducir el video':'Pausar el video'))};
 v.addEventListener('play',ver); v.addEventListener('pause',ver); ver();
 m.onclick=async()=>{if(v.paused){v.parado=false;await cargar(v);v.play().catch(()=>{})}else{v.parado=true;v.pause()}};
 if(s){
  s.onclick=()=>{v.muted=!v.muted};
  v.addEventListener('volumechange',()=>{
   s.innerHTML=v.muted?I.mudo:I.sonido; s.setAttribute('aria-label',T(v.muted?'Activar el sonido':'Silenciar'));
   if(!v.muted)$$('main video').forEach(o=>{if(o!==v)o.muted=true});
  });
 }
});

/* Portada */
{
 const v=$('.cine video'), b=$('#pausa'); let parado=quieto;
 if(quieto)v.poster='assets/portada-todo.jpg';
 const ver=()=>{b.innerHTML=v.paused?I.play:I.pausa;b.setAttribute('aria-label',T(v.paused?'Reproducir el video':'Pausar el video'))};
 v.addEventListener('play',ver); v.addEventListener('pause',ver); ver();
 b.onclick=async()=>{if(v.paused){parado=false;await cargar(v);v.play().catch(()=>{})}else{parado=true;v.pause()}};
 new IntersectionObserver(async([e])=>{
  v.visible=e.isIntersecting;
  if(!v.visible)return v.pause();
  if(parado)return; await cargar(v); if(v.visible&&!parado)v.play().catch(()=>{});
 },{threshold:.2}).observe(v);
}

/* La frase, en pantalla completa: entra la primera parte y se pinta "por"; con más scroll cambia por la segunda y se pinta "para" */
const postura=$('.postura'); if(!quieto)postura.classList.add('viva');
const resaltar=()=>{
 if(quieto)return;
 const r=postura.getBoundingClientRect(), t=-r.top/(r.height-innerHeight);
 postura.dataset.fase=t<-.3?0:t<.46?1:2;
 $$('h2',postura).forEach(h=>$$('em',h).forEach((e,i)=>e.style.setProperty('--p',Math.min(1,Math.max(0,(t-(i?.58:.08))/.24)).toFixed(3))));
};
addEventListener('scroll',resaltar,{passive:true}); addEventListener('resize',resaltar); resaltar();

/* Tiras: avanzar por pasos, arrastrar con el mouse, abrir prompts */
const suave=quieto?'auto':'smooth';
const ir=id=>{history.replaceState(null,'','#'+id);abrir(id);scrollTo({top:$('main').getBoundingClientRect().top+scrollY,behavior:suave});$('#tab-'+id).focus({preventScroll:true})};
/* Celular: anterior y siguiente, debajo de la caja del proyecto */
const saltos=$('.saltos');
saltos.innerHTML=`<button type="button"><i>${I.izq}</i><b></b></button><button type="button"><b></b><i>${I.der}</i></button>`;
const verSaltos=()=>{
 const n=PROYECTOS.findIndex(p=>!$(`#${p.id}-panel`).hidden);
 [[n-1,'Anterior'],[(n+1)%PROYECTOS.length,'Siguiente']].forEach(([q,t],i)=>{
  const o=PROYECTOS.at(q), b=saltos.children[i];
  $('b',b).textContent=T(t); b.setAttribute('aria-label',T(t)+': '+T(o.tab)); b.onclick=()=>ir(o.id);
 });
};
const revisar=PROYECTOS.map((p,n)=>{
 const panel=$(`#${p.id}-panel`), tira=$('.tira',panel), ps=$$('.paso',tira), atras=$('.atras',panel), sig=$('.adelante',panel);
 const otro=PROYECTOS[(n+1)%PROYECTOS.length]; let k=0;
 const x=q=>q.getBoundingClientRect().left-tira.getBoundingClientRect().left+tira.scrollLeft;
 const ver=()=>{
  if(panel.hidden)return;
  const max=tira.scrollWidth-tira.clientWidth, s=tira.scrollLeft;
  k=max-s<64?ps.length-1:Math.max(0,ps.findLastIndex(q=>x(q)<=s+tira.clientWidth*.35));
  tira.classList.toggle('lleva',max>4);
  const fin=x(ps[k])+ps[k].offsetWidth, sigue=fin>s+tira.clientWidth+64&&max-s>=64;
  const queda=k<ps.length-1||max-s>=64;
  atras.hidden=s<4; atras.dentro=s>x(ps[k])+8;
  $('span',atras).textContent=T(atras.dentro||!k?'Volver':ps[k-1].dataset.titulo);
  sig.dentro=sigue;
  $('span',sig).textContent=sigue||k===ps.length-1&&queda?T('Ver más'):k<ps.length-1?T(ps[k+1].dataset.titulo):T('Siguiente proyecto')+': '+T(otro.tab);
  sig.fin=!queda; sig.classList.toggle('fin',!queda);
 };
 tira.addEventListener('scroll',ver,{passive:true}); new ResizeObserver(ver).observe(tira);
 atras.onclick=()=>tira.scrollTo({left:atras.dentro?Math.max(x(ps[k]),tira.scrollLeft-tira.clientWidth*.85):k?x(ps[k-1]):0,behavior:suave});
 sig.onclick=()=>{
  if(sig.fin)return ir(otro.id);
  const borde=tira.getBoundingClientRect().right;
  /* La primera pieza que no se ve entera, o el paso siguiente */
  const f=sig.dentro&&$$('.pieza',ps[k]).find(f=>f.getBoundingClientRect().right>borde+8&&f.getBoundingClientRect().left>tira.getBoundingClientRect().left+40);
  tira.scrollTo({left:sig.dentro||k===ps.length-1?(f?x(f):tira.scrollLeft+tira.clientWidth*.8):x(ps[k+1]),behavior:suave});
 };
 tira.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button||e.target.closest('button,.guion'))return;
  const x0=e.clientX,s0=tira.scrollLeft, mover=m=>{tira.scrollLeft=s0-(m.clientX-x0)};
  addEventListener('pointermove',mover); addEventListener('pointerup',()=>removeEventListener('pointermove',mover),{once:true}); addEventListener('pointercancel',()=>removeEventListener('pointermove',mover),{once:true});
 });
 $$('.ver',tira).forEach(b=>b.onclick=()=>{
  const g=b.closest('figure').nextElementSibling, abre=g.hidden;
  g.hidden=!abre; b.setAttribute('aria-expanded',abre); b.textContent=T(abre?'Cerrar prompt':'Ver prompt'); ver();
  if(abre){const falta=g.getBoundingClientRect().right-tira.getBoundingClientRect().right+24;if(falta>0)tira.scrollBy({left:falta,behavior:suave})}
 });
 $$('.cruz',tira).forEach(c=>c.onclick=()=>{const b=$('.ver',c.closest('.par'));b.click();b.focus({preventScroll:true})});
 return ver;
});

/* Footer: atajos y firma */
if($('.firma')){
 $('.proyectos').onclick=e=>{e.preventDefault();scrollTo({top:$('main').getBoundingClientRect().top+scrollY,behavior:suave});$('#tabs [aria-selected=true]').focus({preventScroll:true})};
 $('.subir').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:suave})};
 /* El footer está detrás del telón: si se llega con el teclado, bajar para verlo */
 $('footer').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))scrollTo(0,document.documentElement.scrollHeight)});
 const s=$('.firma'), t=$('text',s);
 /* el recuadro se ajusta al ancho de las letras y corta solo la cola de la y */
 const ajustar=()=>{const b=t.getBBox();s.setAttribute('viewBox',`${b.x+3.500} -71 ${b.width-3} 84`)};
 document.fonts.ready.then(ajustar); ajustar();
 /* En el celular las banderas se corren al llegar al footer para no tapar la firma */
 addEventListener('scroll',()=>$('#idioma').classList.toggle('guardado',innerHeight+scrollY>document.documentElement.scrollHeight-$('footer').offsetHeight+40),{passive:true});
}

/* Tabs */
const tabs=$$('#tabs [role=tab]');
const abrir=(id,mover)=>{
 if(!PROYECTOS.some(p=>p.id===id))id=PROYECTOS[0].id;
 tabs.forEach(t=>{
  const si=t.dataset.id===id; t.setAttribute('aria-selected',si); t.tabIndex=si?0:-1;
  $(`#${t.dataset.id}-panel`).hidden=!si;
  if(si&&t.parentElement.scrollWidth>t.parentElement.clientWidth)t.parentElement.scrollTo({left:t.offsetLeft-t.parentElement.offsetLeft-20});
 });
 revisar.forEach(f=>f()); verSaltos();
 if(mover){
  const y=$('main').getBoundingClientRect().top+scrollY;
  if(scrollY>y)scrollTo(0,y);
 }
};
tabs.forEach((t,i)=>{
 t.onclick=()=>{history.replaceState(null,'','#'+t.dataset.id);abrir(t.dataset.id,true)};
 t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const n=tabs[(i+d+tabs.length)%tabs.length];n.click();n.focus()};
});
addEventListener('hashchange',()=>abrir(location.hash.slice(1),true));
abrir(location.hash.slice(1));

document.addEventListener('click',async e=>{
 const b=e.target.closest('.copiar'); if(!b)return;
 const caja=$('.prompt',b.parentElement);
 try{await navigator.clipboard.writeText(caja.textContent);b.textContent=T('Copiado')}
 catch{getSelection().selectAllChildren(caja);b.textContent=T('Texto seleccionado')}
 setTimeout(()=>b.textContent=T('Copiar prompt'),1800);
});

/* Genjutsu: el video trae las dos versiones lado a lado, cada mitad va a su lienzo */
{
 const v=$('#par'), lienzos=$$('.mitad'), foto=new Image(); let cuadro;
 const dibujar=()=>{
  const f=v.readyState>=2?v:foto.complete&&foto.naturalWidth?foto:null;
  if(f)lienzos.forEach((c,i)=>c.getContext('2d').drawImage(f,i*480,0,480,776,0,0,480,776));
  cancelAnimationFrame(cuadro); if(!v.paused)cuadro=requestAnimationFrame(dibujar);
 };
 foto.onload=dibujar; foto.src='assets/genjutsu-comparacion.jpg';
 ['play','loadeddata','seeked'].forEach(n=>v.addEventListener(n,dibujar));
}
/* En el celular las banderas flotan abajo, en el medio: tienen que colgar del body para quedar fijas */
{
 const m=matchMedia('(max-width:760px)'), i=$('#idioma'), p=$('.nav p');
 const ubicar=()=>m.matches?document.body.prepend(i):p.before(i);
 m.addEventListener('change',ubicar); ubicar();
}
$$('#idioma button').forEach(b=>b.onclick=()=>{
 if((b.dataset.l==='en')===ingles)return;
 ingles=!ingles; traducir(); revisar.forEach(f=>f()); verSaltos();
 const u=new URL(location.href); ingles?u.searchParams.delete('lang'):u.searchParams.set('lang','es');
 try{history.replaceState(null,'',u)}catch{}
 resaltar();
});
traducir(); revisar.forEach(f=>f()); verSaltos();
}

