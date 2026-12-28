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

const fina=d=>`<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.200" d="${d}"/></svg>`;
const I={
 fizq:fina('M14 8H2.500M7 3 2 8l5 5'), fder:fina('M2 8h11.500M9 3l5 5-5 5'),
 pausa:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="currentColor" d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>',
 play:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="currentColor" d="M4 1.5 16.5 9 4 16.5z"/></svg>',
 mudo:'<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="currentColor" d="M2 8h4l5-4.5v15L6 14H2z"/><path stroke="currentColor" stroke-width="2" d="m14 8 6 6m0-6-6 6"/></svg>',
 sonido:'<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="currentColor" d="M2 8h4l5-4.5v15L6 14H2z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M14 7.5a5 5 0 0 1 0 7M16.5 5a8.5 8.5 0 0 1 0 12"/></svg>',
 der:'<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.5" d="M3 11h15M12 4.5 18.500 11 12 17.500"/></svg>',
 izq:'<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.5" d="M19 11H4M10 4.500 3.500 11 10 17.500"/></svg>'};
I.grande='<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M12 3h5v5M17 3l-6 6M8 17H3v-5M3 17l6-6"/></svg>';
I.cruz='<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path stroke="currentColor" stroke-width="2.5" d="m2.5 2.500 13 13m0-13-13 13"/></svg>';
const MUDOS=['oli-adelanto'];

/* Los bloques sin título siguen en el paso anterior */
const pasos=p=>p.bloques.reduce((r,b)=>{
 if(!b.titulo&&r.length)r.at(-1).piezas.push(...b.piezas); else r.push({...b,piezas:[...b.piezas]});
 return r;
},[]);
const pieza=(o,abierto)=>{
 const media=o.video
  ?`<video data-src="assets/${o.video}.mp4" poster="assets/${o.video}.jpg" width="${o.w}" height="${o.h}" muted loop playsinline aria-label="${esc(o.alt)}"></video><div class="botones">${MUDOS.includes(o.video)?'':`<button type="button" class="redondo vidrio voz" aria-label="Activar el sonido">${I.mudo}</button>`}<button type="button" class="redondo vidrio marcha" aria-label="Reproducir el video">${I.play}</button><button type="button" class="redondo vidrio agranda" aria-label="Agrandar el video">${I.grande}</button></div>`
  :`<img src="assets/${o.foto}.jpg" width="${o.w}" height="${o.h}" loading="lazy" draggable="false" alt="${esc(o.alt)}">`;
 const cap=o.nombre||o.prompt?`<figcaption>${o.nombre?`<span class="vidrio">${esc(o.nombre)}</span>`:''}${o.prompt?`<button type="button" class="ver vidrio" aria-expanded="${abierto}">${abierto?'Cerrar prompt':'Ver prompt'}</button>`:''}</figcaption>`:'';
 return `<div class="par${o.prompt&&o.w>o.h?' ancha':''}" style="--r:${(o.w/o.h).toFixed(4)};--fondo:url(assets/${o.video||o.foto}.jpg)"><figure class="pieza${o.w/o.h>2?' larga':''}"><div class="medio">${media}${cap}</div></figure>`+
  (o.prompt?`<div class="guion"${abierto?'':' hidden'}><div class="tapa"><p>Prompt</p><button type="button" class="redondo cruz" aria-label="Cerrar prompt"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path stroke="currentColor" stroke-width="2.5" d="m2.5 2.500 13 13m0-13-13 13"/></svg></button></div>${o.refs?`<p class="nota">${esc(o.refs)}</p>`:''}<div class="prompt" lang="en" tabindex="0" role="region" aria-label="Prompt: ${esc(o.nombre)}">${esc(o.prompt)}</div><button type="button" class="copiar">Copiar prompt</button></div>`:'')+'</div>';
};
const paso=(b,sola)=>`<section class="paso${b.titulo?"":" sin"}" data-titulo="${esc(b.titulo||'')}"><header>${b.titulo?`<h3>${esc(b.titulo)}</h3>`:''}${b.texto||b.credito?`<p>${[b.texto,b.credito].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join(' ')}</p>`:''}</header><div class="piezas">${b.piezas.map(o=>pieza(o,sola)).join('')}</div></section>`;

$('#tabs').innerHTML='<i class="marca" aria-hidden="true"></i>'+PROYECTOS.map(p=>`<button type="button" role="tab" id="tab-${p.id}" aria-controls="${p.id}-panel" data-id="${p.id}">${esc(p.tab)}</button>`).join('');
$('#paneles').innerHTML=PROYECTOS.map(p=>{
 const ps=pasos(p);
 return `<section class="panel" role="tabpanel" id="${p.id}-panel" aria-labelledby="tab-${p.id}" hidden>
<div class="texto"><h2>${esc(p.titulo)}</h2>${p.texto.map(t=>`<p>${esc(t)}</p>`).join('')}<dl><dt>Motor</dt><dd>${esc(p.motor)}</dd></dl></div>
<div class="recorrido"><div class="tira" tabindex="0" role="region" aria-label="Piezas de ${esc(p.titulo)}">${ps.map(b=>paso(b,false)).join('')}</div></div>
<div class="mandos"><button type="button" class="atras"><i>${I.fizq}</i><span></span></button><button type="button" class="adelante"><span></span><i>${I.fder}</i></button></div></section>`}).join('');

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
 if(v.visible&&!quieto&&!v.parado&&!v.enGrande)v.play().catch(()=>{});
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

/* Ver un video en grande: se abre encima de todo, sigue desde el mismo segundo y al cerrar vuelve a su lugar */
{
 const d=document.createElement('dialog'); d.className='grande';
 d.innerHTML=`<div class="cuadro"><video loop playsinline></video><div class="botones"><button type="button" class="redondo vidrio voz"></button><button type="button" class="redondo vidrio marcha"></button><button type="button" class="redondo vidrio cierra">${I.cruz}</button></div></div>`;
 document.body.append(d);
 const g=$('video',d), voz=$('.voz',d), marcha=$('.marcha',d), cierra=$('.cierra',d); let v;
 const ver=()=>{
  marcha.innerHTML=g.paused?I.play:I.pausa; marcha.setAttribute('aria-label',T(g.paused?'Reproducir el video':'Pausar el video'));
  voz.innerHTML=g.muted?I.mudo:I.sonido; voz.setAttribute('aria-label',T(g.muted?'Activar el sonido':'Silenciar'));
 };
 ['play','pause','volumechange'].forEach(e=>g.addEventListener(e,ver));
 const pasar=()=>g.paused?g.play().catch(()=>{}):g.pause();
 marcha.onclick=pasar; g.onclick=pasar; voz.onclick=()=>{g.muted=!g.muted};
 cierra.onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 d.addEventListener('close',()=>{
  if(!v)return; const sigue=!g.paused;
  g.pause(); v.currentTime=g.currentTime; v.enGrande=false; v.muted=g.muted; v.parado=!sigue;
  if(sigue&&v.visible)v.play().catch(()=>{});
  g.removeAttribute('src'); g.load(); v=null;
 });
 const abrir=async(o,mudo)=>{
  if(v)return; v=o; v.enGrande=true;
  const t=v.currentTime, w=v.videoWidth||v.width||960, h=v.videoHeight||v.height||776;
  v.pause(); g.muted=v.muted; g.poster=v.poster||''; voz.hidden=mudo;
  d.style.setProperty('--r',(w/h).toFixed(4)); d.setAttribute('aria-label',T('Video en grande')); cierra.setAttribute('aria-label',T('Cerrar el video grande')); g.setAttribute('aria-label',v.getAttribute('aria-label')||'');
  ver(); d.showModal(); cierra.focus({preventScroll:true});
  await cargar(o); if(v!==o)return;
  g.src=o.currentSrc||o.src; g.currentTime=t; g.play().catch(()=>{});
 };
 $$('main .medio video').forEach(o=>{
  const mudo=!$('.voz',o.closest('.medio')); let x=0;
  $('.agranda',o.closest('.medio')).onclick=()=>abrir(o,mudo);
  /* También tocando el video, salvo que se esté arrastrando la tira */
  o.addEventListener('pointerdown',e=>{x=e.clientX}); o.addEventListener('click',e=>{if(Math.abs(e.clientX-x)<6)abrir(o,mudo)});
 });
 $$('.metodo .marcha').forEach(m=>{
  const b=document.createElement('button'); b.type='button'; b.className='redondo vidrio agranda'; b.setAttribute('aria-label','Agrandar el video'); b.innerHTML=I.grande;
  m.after(b); b.onclick=()=>abrir($('video',m.closest('.hace')),true);
 });
}

/* Portada */
{
 const v=$('.cine video'), b=$('#pausa'); let parado=quieto;
 if(quieto)v.poster='assets/portada-todo.jpg';
 const ver=()=>{$('.bajada').classList.toggle('quieta',parado);b.innerHTML=v.paused?I.play:I.pausa;b.setAttribute('aria-label',T(v.paused?'Reproducir el video':'Pausar el video'))};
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
 /* La frase entra cuando el bloque de proyectos ya casi salió de la pantalla */
 const r=postura.getBoundingClientRect(), t=-r.top/(r.height-innerHeight);
 postura.dataset.fase=t<-.15?0:t<.5?1:2;
 $$('h2',postura).forEach(h=>$$('em',h).forEach((e,i)=>e.style.setProperty('--p',Math.min(1,Math.max(0,(t-(i?.62:.14))/.22)).toFixed(3))));
};
addEventListener('scroll',resaltar,{passive:true}); addEventListener('resize',resaltar); resaltar();

/* La frase de la portada pasa de costado: se repite para que el recorrido no tenga corte */
if(!quieto){
 const b=$('.bajada'), p=$('p',b), d=document.createElement('div');
 p.replaceWith(d); d.append(...Array.from({length:5},(_,i)=>{const q=p.cloneNode(true);if(i!==1)q.setAttribute('aria-hidden','true');return q}));
 b.classList.add('banda');
}

/* Tiras: avanzar por pasos, arrastrar con el mouse, abrir prompts */
const suave=quieto?'auto':'smooth';
const ir=id=>{history.replaceState(null,'','#'+id);abrir(id);scrollTo({top:$('main').getBoundingClientRect().top+scrollY,behavior:suave});$('#tab-'+id).focus({preventScroll:true})};
/* Anterior y siguiente, debajo de la caja del proyecto */
const saltos=$('.saltos');
saltos.innerHTML=`<button type="button"><i>${I.izq}</i><b></b></button><button type="button"><b></b><i>${I.der}</i></button>`;
const verSaltos=()=>{
 const n=PROYECTOS.findIndex(p=>!$(`#${p.id}-panel`).hidden);
 [[n-1,'Anterior'],[(n+1)%PROYECTOS.length,'Siguiente']].forEach(([q,t],i)=>{
  const o=PROYECTOS.at(q), b=saltos.children[i];
  $('b',b).textContent=T(t); b.setAttribute('aria-label',T(t)+': '+T(o.tab)); b.onclick=()=>ir(o.id);
 });
};
/* En el celular el prompt se abre en una ventana encima de todo, y al cerrarla vuelve a su lugar */
const chico=matchMedia('(max-width:760px)'), hoja=document.createElement('dialog'); hoja.className='hoja'; document.body.append(hoja);
const abrirHoja=(b,g)=>{
 const par=b.closest('.par'); hoja.style.setProperty('--fondo',par.style.getPropertyValue('--fondo'));
 hoja.setAttribute('aria-label','Prompt'); g.hidden=false; hoja.append(g); hoja.showModal(); $('.prompt',g).scrollTop=0;
 hoja.onclose=()=>{g.hidden=true;par.append(g);b.focus({preventScroll:true})};
};
hoja.addEventListener('click',e=>{if(e.target===hoja)hoja.close()});
chico.addEventListener('change',()=>{if(hoja.open)hoja.close()});
const revisar=PROYECTOS.map((p,n)=>{
 const panel=$(`#${p.id}-panel`), tira=$('.tira',panel), ps=$$('.paso',tira), atras=$('.atras',panel), sig=$('.adelante',panel);
 const otro=PROYECTOS[(n+1)%PROYECTOS.length]; let k=0;
 const lugar=q=>q.getBoundingClientRect().left-tira.getBoundingClientRect().left+tira.scrollLeft;
 const x=q=>q===ps[0]?0:lugar(q)-parseFloat(getComputedStyle(tira).paddingLeft);
 /* En pantallas anchas el texto viaja con la tira; si no, va arriba */
 const texto=$('.texto',panel), ancha=matchMedia('(min-width:1001px)'), acomodar=()=>(ancha.matches?tira:panel).prepend(texto);
 ancha.addEventListener('change',acomodar); acomodar();
 const ver=()=>{
  if(panel.hidden)return;
  const max=tira.scrollWidth-tira.clientWidth, s=tira.scrollLeft;
  k=max-s<64?ps.length-1:Math.max(0,ps.findLastIndex(q=>x(q)<=s+tira.clientWidth*.35));
  tira.classList.toggle('lleva',max>4);
  const fin=lugar(ps[k])+ps[k].offsetWidth, sigue=fin>s+tira.clientWidth+64&&max-s>=64;
  const queda=k<ps.length-1||max-s>=64;
  atras.hidden=s<4; atras.dentro=s>x(ps[k])+8;
  $('span',atras).textContent=T('Volver');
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
  const f=sig.dentro&&$$('.pieza',ps[k]).find(f=>f.getBoundingClientRect().right>borde+8&&f.getBoundingClientRect().left>tira.getBoundingClientRect().left+parseFloat(getComputedStyle(tira).paddingLeft)+40);
  tira.scrollTo({left:sig.dentro||k===ps.length-1?(f?x(f):tira.scrollLeft+tira.clientWidth*.8):x(ps[k+1]),behavior:suave});
 };
 tira.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button||e.target.closest('button,.guion'))return;
  const x0=e.clientX,s0=tira.scrollLeft, mover=m=>{tira.scrollLeft=s0-(m.clientX-x0)};
  addEventListener('pointermove',mover); addEventListener('pointerup',()=>removeEventListener('pointermove',mover),{once:true}); addEventListener('pointercancel',()=>removeEventListener('pointermove',mover),{once:true});
 });
 $$('.ver',tira).forEach(b=>b.onclick=()=>{
  const g=b.closest('figure').nextElementSibling;
  if(chico.matches)return abrirHoja(b,g);
  const abre=g.hidden;
  g.hidden=!abre; b.setAttribute('aria-expanded',abre); b.textContent=T(abre?'Cerrar prompt':'Ver prompt'); ver();
  if(abre){const falta=g.getBoundingClientRect().right-tira.getBoundingClientRect().right+24;if(falta>0)tira.scrollBy({left:falta,behavior:suave})}
 });
 $$('.cruz',tira).forEach(c=>c.onclick=()=>{if(hoja.open)return hoja.close();const b=$('.ver',c.closest('.par'));b.click();b.focus({preventScroll:true})});
 return ver;
});

/* Footer: volver arriba y firma */
if($('.firma')){
 $('.subir').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:suave})};
 /* El footer está detrás del telón: si se llega con el teclado, bajar para verlo */
 $('footer').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))scrollTo(0,document.documentElement.scrollHeight)});
 const s=$('.firma'), t=$('text',s);
 /* el recuadro se ajusta al ancho de las letras y corta solo la cola de la y */
 const ajustar=()=>{const b=t.getBBox();s.setAttribute('viewBox',`${b.x+3.500} -71 ${b.width-3} 84`)};
 document.fonts.ready.then(ajustar); ajustar();
 /* Un clic en el apellido del footer da vuelta los colores (dado); uno en el nombre de arriba pone el modo oscuro. Van de a uno, y otro clic en el mismo lugar vuelve al original */
 const tema=c=>{
  const dar=()=>{
   const h=document.documentElement, si=!h.classList.contains(c); h.classList.remove('dado','oscuro'); h.classList.toggle(c,si);
   $('.apaga').setAttribute('aria-pressed',h.classList.contains('oscuro'));
   $('meta[name=theme-color]').content=si?{dado:'#d1fe17',oscuro:'#0e0b09'}[c]:'#ffffff'; dispatchEvent(new Event('scroll'));
  };
  document.startViewTransition&&!quieto?document.startViewTransition(dar):dar();
 };
 t.onclick=()=>tema('dado'); $('.apaga').onclick=()=>tema('oscuro');
}

/* Tabs */
const tabs=$$('#tabs [role=tab]'), marca=$('.marca');
/* La línea verde se desliza hasta la pestaña activa */
const ubicarMarca=()=>{
 const t=tabs.find(t=>t.getAttribute('aria-selected')==='true'); if(!t)return;
 marca.style.translate=`${t.offsetLeft}px ${t.offsetTop+t.offsetHeight}px`; marca.style.width=t.offsetWidth+'px';
};
/* En el celular las pestañas se deslizan: la activa queda en el medio y el esfumado marca de qué lado hay más */
const fila=$('#tabs');
const bordes=()=>{const max=fila.scrollWidth-fila.clientWidth;fila.classList.toggle('antes',max>1&&fila.scrollLeft>4);fila.classList.toggle('despues',fila.scrollLeft<max-4)};
const centrar=suaviza=>{
 const t=tabs.find(t=>t.getAttribute('aria-selected')==='true');
 fila.scrollTo({left:t.offsetLeft-(fila.clientWidth-t.offsetWidth)/2,behavior:suaviza&&!quieto?'smooth':'auto'}); bordes();
};
fila.addEventListener('scroll',bordes,{passive:true});
const abrir=(id,mover)=>{
 if(!PROYECTOS.some(p=>p.id===id))id=PROYECTOS[0].id;
 tabs.forEach(t=>{
  const si=t.dataset.id===id; t.setAttribute('aria-selected',si); t.tabIndex=si?0:-1;
  $(`#${t.dataset.id}-panel`).hidden=!si;
 });
 ubicarMarca(); centrar(mover); revisar.forEach(f=>f()); verSaltos();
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
{const o=new ResizeObserver(()=>{ubicarMarca();centrar()});tabs.forEach(t=>o.observe(t))}
requestAnimationFrame(()=>requestAnimationFrame(()=>marca.classList.add('lista')));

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
/* Menú: el botón muestra la sección en la que estás; al abrirlo, las opciones suben en columna, alineadas a la derecha */
const verMenu=(()=>{
 const menu=$('.menu'), abre=$('.abre'), op=$('#opciones'), links=$$('a',op), redes=$('#contacto');
 const destino={inicio:$('#inicio'),proyectos:$('main'),metodo:$('#metodo'),contacto:$('.llamado')};
 let ahora='';
 const nombre=()=>abre.setAttribute('aria-label',T(menu.classList.contains('abierto')?'Cerrar el menú':'Abrir el menú'));
 const columna=()=>{
  const n=links.length, paso=Math.min(64,(innerHeight-130)/n);
  links.forEach((e,i)=>{const k=n-1-i; e.style.setProperty('--i',k); e.style.setProperty('--y',-(72+k*paso)+'px')});
 };
 const abrirMenu=(si,foco)=>{
  menu.classList.toggle('abierto',si); abre.setAttribute('aria-expanded',si); op.inert=!si; nombre();
  if(si)columna(); else if(foco)abre.focus({preventScroll:true});
  ubicar();
 };
 const ubicar=()=>{
  const alto=innerHeight, lado=alto-menu.offsetTop-menu.offsetHeight;
  /* Al llegar al final se acomoda en la misma línea que los íconos de contacto y sube con ellos */
  const r=redes.getBoundingClientRect();
  let sube=Math.max(0,alto-(r.top+r.bottom)/2-menu.offsetHeight/2-lado);
  /* Abierto se queda donde está, salvo que las opciones no entren */
  if(menu.classList.contains('abierto'))sube=Math.min(sube,Math.max(0,alto-lado-links.length*64-90));
  menu.style.setProperty('--sube',sube.toFixed(1));
  const linea=alto*.5;
  let s=Object.keys(destino).findLast(k=>destino[k].getBoundingClientRect().top<=linea)||'inicio';
  /* En pantallas altas, arriba de todo es Inicio y abajo de todo es Contacto */
  if(scrollY<40)s='inicio'; else if(scrollY+alto>document.documentElement.scrollHeight-40)s='contacto';
  if(s===ahora)return; ahora=s;
  links.forEach(a=>a.dataset.s===s?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  const v=$('svg',links.find(a=>a.dataset.s===s)).cloneNode(true); v.classList.add('ahora');
  abre.innerHTML='<svg class="equis" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path stroke="currentColor" stroke-width="2.800" stroke-linecap="round" d="m6 6 14 14m0-14L6 20"/></svg>'; abre.prepend(v);
 };
 abre.onclick=()=>abrirMenu(!menu.classList.contains('abierto'));
 $('.velo').onclick=()=>abrirMenu(false);
 menu.addEventListener('wheel',()=>abrirMenu(false),{passive:true}); $('.velo').addEventListener('touchmove',()=>abrirMenu(false),{passive:true});
 menu.addEventListener('keydown',e=>{if(e.key==='Escape')abrirMenu(false,true)});
 links.forEach(a=>a.onclick=e=>{
  e.preventDefault(); const k=a.dataset.s; abrirMenu(false,true);
  scrollTo({top:k==='inicio'?0:destino[k].getBoundingClientRect().top+scrollY,behavior:suave});
 });
 addEventListener('scroll',ubicar,{passive:true}); addEventListener('resize',()=>{ubicar();columna()});
 /* Anotación a mano que muestra que el botón se puede tocar: aparece al llegar y queda fija hasta que se abre el menú */
 const MANO={en:'M8 30.1Q6.9 30.3 5.9 30Q4.9 29.6 4.2 28.8Q3.5 28 3.5 26.8Q3.4 25.8 3.7 24.3Q4 22.8 4.7 21.3Q5.3 19.7 6.1 18.7Q6.8 17.8 7.6 17.1Q8.3 16.4 8.9 16.1Q9.4 15.9 10.1 15.8Q10.8 15.7 11.1 15.7Q11.7 15.8 12.4 16.1Q13.1 16.5 13.1 16.9Q13.1 16.9 13.2 17Q13.3 17.1 13.3 17.1Q13.5 17.1 13.8 17.6Q14 18.1 14.2 18.8Q14.3 19.5 14.1 19.8Q14 20.5 13.6 21.2Q13.1 21.8 12.9 21.8Q12.7 21.8 12.6 21.8Q12.5 21.9 12.5 22Q12.5 22.2 12.1 22.2Q11.7 22.2 11.3 22.1Q10.9 21.9 10.8 21.6Q10.8 21.5 10.9 21.2Q10.9 20.9 11.1 20.2Q11.3 19.2 11.1 18.9Q10.9 18.5 10.2 18.8Q9.3 19.3 8.7 20Q8.2 20.6 7.7 21.8Q7.3 23 6.7 25.1Q6.5 26 6.7 26.4Q6.8 26.9 6.9 26.9Q7.5 27.1 8 27Q8.6 26.9 9 26.7Q9.6 26.4 10.1 26.1Q10.5 25.7 11.1 25.3Q11.2 25.2 11.4 24.9Q11.5 24.6 11.8 24.5Q12.1 24 12.5 24Q13 24 13.4 24Q13.7 24.1 14 24.3Q14.4 24.6 14.5 24.9Q14.7 25.2 14.5 25.3Q14.3 25.3 14.3 25.4Q14.3 25.5 14.3 25.5Q14.4 25.6 14 26.1Q13.6 26.6 13 27.2Q12.5 27.8 11.9 28.2Q11.4 28.6 11.2 28.6Q10.8 28.6 10.8 28.8Q10.8 28.9 10.3 29.2Q9.8 29.5 9.1 29.7Q8.5 30 8 30.1ZM18.2 30.4Q17.5 30.6 17 30Q16.5 29.5 16.2 28.4Q16 27.3 16.3 26Q16.5 25.5 16.6 25.1Q16.7 24.7 16.7 24.5Q16.8 24.1 17 23.4Q17.2 22.7 17.5 21.9Q17.7 21.2 17.9 20.6Q18.2 20 18.3 19.8Q18.4 19.8 18.5 19.6Q18.6 19.3 18.6 19.1Q18.6 18.8 18.7 18.4Q18.9 18.1 19 17.9Q19 17.8 19.1 17.5Q19.2 17.3 19.2 17.1Q19.2 17 19.3 16.9Q19.4 16.7 19.4 16.6Q19.6 16.1 20 15.1Q20.4 14.1 20.9 12.8Q21.4 11.5 21.9 10.3Q22.3 9.1 22.6 8.2Q22.8 7.4 22.8 7.2Q22.8 6.9 23 6.7Q23.3 6.4 23.5 6.4Q23.7 6.3 24 6.3Q24.4 6.2 24.6 6.2Q24.6 6.2 24.7 6.3Q24.9 6.5 25.2 6.8Q25.5 7 25.7 7.4Q26 7.7 26 8.1Q26 8.6 25.9 9Q25.7 9.4 25.4 10.2Q25.1 10.9 24.4 12.4Q24.1 13.1 23.8 13.7Q23.5 14.3 23.5 14.5Q23.5 14.6 23.3 14.9Q23.2 15.2 23.1 15.6Q22.9 15.9 22.7 16.5Q22.4 17 22.2 17.7Q21.9 18.3 21.7 18.8Q21.5 19.2 21.5 19.3Q21.5 19.4 21.5 19.6Q21.5 19.7 21.3 19.8Q21.2 19.8 21.2 20Q21.2 20.2 21.2 20.2Q21.2 20.6 20.6 22.2Q20 24.1 19.5 25.8Q19 27.4 19 28.5Q19 29.3 18.8 29.8Q18.5 30.3 18.2 30.4ZM23.2 29.4Q22.9 29.1 22.8 28.5Q22.7 27.9 22.7 27.4Q22.8 26.8 22.9 26.5Q22.9 26.3 23 26.1Q23.1 25.9 23 25.8Q23 25.6 23.1 25.3Q23.2 24.9 23.3 24.6Q23.6 24 23.9 23.1Q24.2 22.2 24.6 21.2Q24.9 20.3 25.1 19.6Q25.3 18.9 25.3 18.7Q25.3 18.3 25.9 18.3Q26.4 18.1 27 18.6Q27.6 19.1 27.9 19.7Q28.2 20 28.2 20.5Q28.1 20.9 27.7 21.8Q27.5 22.1 27.3 22.7Q27.1 23.4 27.1 23.8Q26.9 24.1 26.7 24.7Q26.5 25.2 26.4 25.6Q26.3 25.8 26.2 26.3Q26.2 26.8 26.1 27.3Q26 27.8 25.8 28.1Q25.5 29.6 24.6 29.8Q23.8 30.1 23.2 29.4ZM27.1 15Q26.7 14.7 26.5 14.3Q26.3 13.8 26.3 13.5Q26.3 13.2 26.4 13.1Q26.7 12.7 27 12.1Q27.3 11.4 27.6 10.9Q27.6 10.8 27.8 10.6Q27.9 10.4 28 10.3Q28.5 10.1 29.2 10.4Q30 10.7 30.4 11.3Q30.7 12 30.6 12.7Q30.5 13.4 29.8 14.2Q29.3 14.9 28.4 15.1Q27.6 15.3 27.1 15ZM34.5 30.1Q33.5 30.3 32.5 30Q31.4 29.6 30.8 28.8Q30.1 28 30.1 26.8Q30 25.8 30.3 24.3Q30.6 22.8 31.2 21.3Q31.9 19.7 32.7 18.7Q33.4 17.8 34.1 17.1Q34.8 16.4 35.4 16.1Q35.9 15.9 36.7 15.8Q37.4 15.7 37.7 15.7Q38.3 15.8 39 16.1Q39.7 16.5 39.7 16.9Q39.7 16.9 39.8 17Q39.9 17.1 39.9 17.1Q40.1 17.1 40.3 17.6Q40.6 18.1 40.8 18.8Q40.9 19.5 40.7 19.8Q40.5 20.5 40.1 21.2Q39.7 21.8 39.4 21.8Q39.3 21.8 39.1 21.8Q39 21.9 39 22Q39 22.2 38.6 22.2Q38.3 22.2 37.9 22.1Q37.5 21.9 37.4 21.6Q37.4 21.5 37.4 21.2Q37.5 20.9 37.7 20.2Q37.9 19.2 37.7 18.9Q37.5 18.5 36.8 18.8Q35.9 19.3 35.3 20Q34.7 20.6 34.3 21.8Q33.8 23 33.3 25.1Q33.1 26 33.2 26.4Q33.4 26.9 33.5 26.9Q34 27.1 34.6 27Q35.2 26.9 35.6 26.7Q36.2 26.4 36.6 26.1Q37.1 25.7 37.6 25.3Q37.8 25.2 37.9 24.9Q38.1 24.6 38.4 24.5Q38.7 24 39.1 24Q39.6 24 40 24Q40.3 24.1 40.6 24.3Q40.9 24.6 41.1 24.9Q41.3 25.2 41 25.3Q40.9 25.3 40.9 25.4Q40.9 25.5 40.9 25.5Q40.9 25.6 40.6 26.1Q40.2 26.6 39.6 27.2Q39 27.8 38.5 28.2Q38 28.6 37.8 28.6Q37.4 28.6 37.4 28.8Q37.4 28.9 36.9 29.2Q36.4 29.5 35.7 29.7Q35 30 34.5 30.1ZM44.3 30.1Q44 30 43.5 29.5Q43.1 29 42.7 28.4Q42.3 27.8 42.3 27.4Q42.5 27 42.8 26Q43.1 25 43.5 23.8Q43.8 23.4 44 22.9Q44.1 22.3 44.3 21.9Q44.6 21.3 44.9 20.4Q45.3 19.6 45.6 18.7Q46 17.9 46.3 17.2Q46.8 16.1 47.1 15.3Q47.4 14.5 47.8 13.7Q48.1 12.9 48.5 12Q49.1 10.8 49.5 9.8Q50 8.7 50.3 7.8Q50.7 6.9 50.7 6.6Q50.7 6.3 50.8 6.2Q50.9 6 51.1 6Q51.3 5.9 51.7 5.8Q52.1 5.8 52.2 5.8Q52.6 5.9 53.1 6.5Q53.5 7.1 53.5 7.6Q53.5 8.1 53 9.7Q52.4 11.3 51.4 13.4Q50.1 16.1 49.5 17.6Q48.9 19.1 48.6 19.7Q48.4 20.3 48.5 20.5Q48.5 20.5 48.7 20.4Q49 20.2 49.6 19.8Q50 19.6 50.5 19.2Q51 18.8 51.5 18.5Q52 18.2 52.3 18.1Q52.5 17.9 52.8 17.7Q53.1 17.5 53.4 17.3Q54.1 16.8 54.5 17Q54.9 17.2 55.2 17.6Q55.6 18.1 55.5 18.6Q55.4 19.1 54.4 20Q53.6 20.5 52.7 21.1Q51.8 21.6 51 22Q50.3 22.4 50 22.6Q50 22.6 50.3 23.1Q50.6 23.6 50.9 24Q51.2 24.6 51.6 25.4Q52.1 26.3 52.3 26.7Q52.7 27.3 53.1 27.4Q53.5 27.6 54.3 27.3Q54.9 27.2 55.2 27.4Q55.6 27.5 55.9 27.9Q56 28.2 56 28.5Q56 28.7 55.5 29.1Q54.5 29.8 53.6 30.3Q52.6 30.8 51.8 30.2Q51 29.6 50.3 28.9Q49.7 28.2 48.9 27.1Q48.9 26.9 48.6 26.5Q48.4 26 48.3 25.9Q48.2 25.6 48 25.4Q47.9 25.2 47.9 25.2Q47.8 24.8 47.6 24.5Q47.4 24.3 47.2 24.2Q47.1 24.3 46.9 24.6Q46.7 24.9 46.5 25.2Q46.3 25.8 46.1 26.3Q45.9 26.8 45.7 27.4Q45.6 28 45.5 28.8Q45.6 29.2 45.2 29.7Q44.9 30.1 44.3 30.1ZM82.2 29.1Q82 29.1 81.4 28.7Q80.9 28.3 80.5 27.5Q80.1 26.7 80.1 25.4Q80.1 24.3 80.3 23.9Q80.4 23.4 80.1 23.4Q80 23.4 79.4 23.7Q78.9 24.1 78 24.9Q77.1 25.7 75.9 27Q75.5 27.3 75 27.9Q74.4 28.4 73.9 28.6Q73.4 28.9 73 28.5L72.6 28.2Q72.4 28 72.2 27.6Q72 27.3 72.1 27L73.1 24.2Q73.5 23.3 73.7 22.8Q73.9 22.4 73.9 22.3Q73.8 22.2 73.7 22.2Q73.4 22.3 73 22.6Q72.6 22.9 72.5 23.2Q72.4 23.2 72.1 23.4Q71.9 23.7 71.7 24Q71.5 24.2 70.9 24.8Q70.4 25.4 69.8 26Q69.3 26.4 68.7 27.2Q68.1 27.9 67.6 28.5Q67.1 29 67 29Q66.4 29 65.9 28.6Q65.3 28.2 65.2 27.6Q64.9 27.2 65.1 26.2Q65.3 25.1 65.8 22.8Q66 22.2 66.1 21.8Q66.2 21.4 66.3 21Q66.5 20.6 66.7 20.1Q66.9 19.6 67.2 18.9Q67.4 18.4 67.4 18Q67.3 17.5 67.3 17.2Q67.3 16.7 67.6 16.4Q68 16 68.4 15.9Q68.8 15.8 69.1 15.9Q70.1 16 70.5 16.6Q70.8 17.2 70.8 17.8Q70.9 18.3 70.7 18.7Q70.5 19.2 70.4 19.5L70 20.4Q69.7 21.3 69.5 21.6Q69.3 22 69.3 22.1Q69.3 22.3 69.3 22.4Q69.3 22.5 69.6 22.3Q69.9 22 70.3 21.7Q70.7 21.3 71.1 21Q71.7 20.5 72.5 19.9Q73.2 19.3 73.9 18.9Q74.7 18.5 75.1 18.3Q75.7 18.4 76.3 18.9Q76.8 19.5 76.9 19.8Q77.1 20.4 77 20.8Q76.9 21.2 76.8 21.6Q76.8 21.7 76.6 22.1Q76.5 22.5 76.4 22.9Q76.3 23.2 76.3 23.2Q76.3 23.2 76.5 23Q76.8 22.8 77.1 22.5Q77.5 22.2 77.8 21.9Q79.6 20.5 80.7 20.2Q81.8 19.8 82.5 20.8Q82.9 21.2 83.1 21.9Q83.2 22.5 83.2 23.7Q83.2 24.2 83.3 24.7Q83.3 25.3 83.4 25.8Q83.5 26.2 83.6 26.3Q83.7 26.4 84 26.6Q84.3 26.7 84.5 26.8Q85 27 85.1 27.7Q85.1 28.3 84.6 28.7Q84 29 83.4 29.1Q82.8 29.2 82.2 29.1ZM92.9 29.3Q91.8 29.9 90.6 30Q89.4 30.1 88.3 29.7Q87.3 29.2 86.7 28.4Q86.3 27.9 86 26.9Q85.6 25.9 85.9 24.1Q86.1 22.5 86.9 20.8Q87.7 19.1 88.9 17.8Q90.1 16.5 91.5 16Q92 15.9 92.5 15.8Q93 15.7 93.9 15.7Q94.7 15.9 95.4 16.2Q96 16.5 96.3 16.8Q96.9 17.4 97.1 17.9Q97.2 18.5 97.2 19Q97 20.1 96.2 21.5Q95.3 22.8 93.8 23.4Q93.2 23.7 92.4 23.8Q91.5 23.8 90.1 23.6Q89.2 23.4 89 23.7Q88.7 24.1 88.7 25.1Q88.8 25.8 89 26.3Q89.3 26.8 89.9 26.9Q90.8 27.1 91.1 27Q91.5 26.8 92 26.6Q92.3 26.4 92.6 26.2Q92.8 26 93.1 25.8Q93.4 25.5 93.6 25.4Q93.7 25.3 93.9 25.2Q94.1 25.2 94.3 25.2Q94.7 25.2 95 25.6Q95.4 26 95.5 26.4Q95.5 26.7 95.1 27.2Q94.8 27.7 94.2 28.3Q93.6 28.8 92.9 29.3ZM92.4 21.3Q92.7 21.1 93.1 20.7Q93.6 20.4 94 19.9Q94.4 19.5 94.4 19.2Q94.4 18.8 93.9 18.5Q93.4 18.2 92.6 18.4Q92.3 18.5 91.9 18.8Q91.5 19.1 91.1 19.5Q90.7 20 90.4 20.3Q90.1 20.7 90 20.9Q90.1 21.1 90.6 21.2Q91 21.3 91.5 21.3Q92.1 21.3 92.4 21.3Z',es:'M5 28.6Q4.8 28.7 4.4 28.4Q4.1 28.2 3.9 28Q3.5 27.6 3.4 27.3Q3.2 26.9 3.2 26.5Q3.2 26.1 3.3 25.6Q3.5 25 3.7 24.1Q4 23.1 4.4 22Q4.4 21.5 4.6 20.9Q4.8 20.4 5 19.8Q5.3 19.2 5.4 18.9Q5.6 18 5.9 17.2Q6.2 16.4 6.6 15.3Q6.9 14.2 7.5 12.6Q8.3 10.4 8.7 9.3Q9.1 8.3 9.3 7.8Q9.5 7.3 9.5 7Q9.5 6.7 10 6.5Q10.4 6.2 10.7 6.2Q11.2 6.2 11.7 6.8Q12.1 7.4 12.3 8.1Q12.5 8.9 12.1 9.6Q11.5 10.9 10.9 12.5Q10.4 14.1 9.8 15.7Q9.3 17.3 8.7 18.6Q8.7 18.8 8.5 19.2Q8.3 19.7 8.2 20Q8 20.2 7.9 20.5Q7.8 20.7 7.8 20.7Q7.7 21 7.6 21.4Q7.5 21.8 7.4 22Q7.4 22.2 7.3 22.5Q7.2 22.8 7.2 23.1Q7.4 22.9 7.7 22.6Q8 22.3 8.5 21.8Q9.1 21.3 9.5 20.9Q10 20.6 10.4 20.3Q10.8 20 11.1 19.7Q11.5 19.5 11.5 19.5Q11.6 19.4 11.6 19.2Q11.7 19.1 11.8 19.1Q11.9 19 12.1 18.9Q12.3 18.7 12.5 18.6Q12.8 18.4 13.1 18.2Q13.5 18.1 13.9 18Q14.3 17.9 14.7 17.9Q15.1 17.9 15.6 18.3Q16 18.6 16.4 19.2Q16.8 19.7 16.9 20.3Q17 21 16.9 22Q16.9 22.3 16.7 23.1Q16.6 23.9 16.5 24.3L16.2 25.5H16.5Q16.8 25.4 17.2 25.5Q17.6 25.6 17.6 25.6Q17.8 25.7 17.9 25.8Q18.1 26 18.3 26Q18.5 26.3 18.2 26.9Q17.9 27.4 17.5 27.6Q16.7 28.2 16 28.3Q15.3 28.5 14.6 28.1Q13.9 27.6 13.7 27Q13.5 26.3 13.5 25.2Q13.6 23.6 13.7 22.9Q13.7 22.2 13.3 22.2Q12.9 22.2 12.1 22.6Q11.4 23.1 10.5 23.8Q9.6 24.5 8.7 25.3Q7.8 26.1 7.2 27Q6.7 27.6 6.2 28.1Q5.7 28.6 5 28.6ZM21.5 29.2Q21.3 29 20.9 28.7Q20.4 28.4 20.4 28.2Q20.4 28.1 20.2 27.8Q20.1 27.5 19.9 27.3Q19.7 27.1 20 26.3Q20.3 25.4 20.9 24.2Q21.5 23 22.1 21.7Q22.4 21.4 22.7 21Q23 20.5 23.1 20.4Q23.1 20.2 23.3 20.1Q23.4 20 23.5 20L23.8 19.4Q23.9 19.2 24.2 18.8Q24.6 18.4 25.2 17.9Q25.7 17.3 26.3 16.9Q26.8 16.4 27.2 16.2Q27.9 15.7 28.7 15.7Q29.6 15.7 30.1 16.2Q30.2 16.3 30.6 16.6Q31 17 31.5 17.4Q32 17.8 32.3 18.1L33.7 19.3L33 21.1Q32.6 22.5 32.8 23.6Q33 24.7 33.5 25.5Q33.7 25.9 34 26.1Q34.3 26.3 34.8 26.4Q35.1 26.4 35.3 26.6Q35.6 26.8 35.6 27.2Q35.6 28 35.3 28.4Q35 28.8 34.6 28.8Q33.4 29 32.3 28.6Q31.2 28.2 30.4 26.5Q30.2 26.3 30 25.7Q29.8 25.1 29.7 25Q29.6 25.1 29.4 25.4Q29.1 25.7 28.9 25.9Q26.4 28.5 24.5 29.3Q22.7 30 21.5 29.2ZM23.5 26.3Q23.7 26.3 24.3 26Q24.8 25.7 25.7 25Q26.9 23.9 27.7 23.2Q28.5 22.5 29.3 21.5L30.1 20.2Q29.7 19.3 29.4 19.1Q29.1 18.8 28.8 18.8Q28.4 18.8 27.7 19.4Q27.1 20 26.3 21.2Q25.5 22.3 24.4 24Q24 24.8 23.7 25.5Q23.5 26.3 23.5 26.3ZM41 30.1Q40 30.3 39 30Q37.9 29.6 37.3 28.8Q36.6 28 36.6 26.8Q36.5 25.8 36.8 24.3Q37.1 22.8 37.7 21.3Q38.4 19.7 39.2 18.7Q39.9 17.8 40.6 17.1Q41.4 16.4 41.9 16.1Q42.4 15.9 43.2 15.8Q43.9 15.7 44.2 15.7Q44.8 15.8 45.5 16.1Q46.2 16.5 46.2 16.9Q46.2 16.9 46.3 17Q46.4 17.1 46.4 17.1Q46.6 17.1 46.9 17.6Q47.1 18.1 47.3 18.8Q47.4 19.5 47.2 19.8Q47.1 20.5 46.6 21.2Q46.2 21.8 45.9 21.8Q45.8 21.8 45.7 21.8Q45.5 21.9 45.5 22Q45.5 22.2 45.2 22.2Q44.8 22.2 44.4 22.1Q44 21.9 43.9 21.6Q43.9 21.5 44 21.2Q44 20.9 44.2 20.2Q44.4 19.2 44.2 18.9Q44 18.5 43.3 18.8Q42.4 19.3 41.8 20Q41.3 20.6 40.8 21.8Q40.4 23 39.8 25.1Q39.6 26 39.8 26.4Q39.9 26.9 40 26.9Q40.5 27.1 41.1 27Q41.7 26.9 42.1 26.7Q42.7 26.4 43.1 26.1Q43.6 25.7 44.1 25.3Q44.3 25.2 44.5 24.9Q44.6 24.6 44.9 24.5Q45.2 24 45.6 24Q46.1 24 46.5 24Q46.8 24.1 47.1 24.3Q47.4 24.6 47.6 24.9Q47.8 25.2 47.6 25.3Q47.4 25.3 47.4 25.4Q47.4 25.5 47.4 25.5Q47.4 25.6 47.1 26.1Q46.7 26.6 46.1 27.2Q45.5 27.8 45 28.2Q44.5 28.6 44.3 28.6Q43.9 28.6 43.9 28.8Q43.9 28.9 43.4 29.2Q42.9 29.5 42.2 29.7Q41.5 30 41 30.1ZM56.6 29.3Q55.5 29.9 54.3 30Q53.1 30.1 52.1 29.7Q51 29.2 50.4 28.4Q50 27.9 49.7 26.9Q49.4 25.9 49.6 24.1Q49.8 22.5 50.6 20.8Q51.4 19.1 52.6 17.8Q53.8 16.5 55.2 16Q55.7 15.9 56.2 15.8Q56.7 15.7 57.6 15.7Q58.4 15.9 59.1 16.2Q59.7 16.5 60 16.8Q60.6 17.4 60.8 17.9Q60.9 18.5 60.9 19Q60.7 20.1 59.9 21.5Q59 22.8 57.5 23.4Q56.9 23.7 56.1 23.8Q55.3 23.8 53.8 23.6Q53 23.4 52.7 23.7Q52.4 24.1 52.5 25.1Q52.5 25.8 52.8 26.3Q53 26.8 53.6 26.9Q54.5 27.1 54.8 27Q55.2 26.8 55.7 26.6Q56 26.4 56.3 26.2Q56.6 26 56.8 25.8Q57.1 25.5 57.3 25.4Q57.5 25.3 57.6 25.2Q57.8 25.2 58 25.2Q58.4 25.2 58.8 25.6Q59.1 26 59.2 26.4Q59.2 26.7 58.9 27.2Q58.5 27.7 57.9 28.3Q57.3 28.8 56.6 29.3ZM56.1 21.3Q56.4 21.1 56.9 20.7Q57.3 20.4 57.7 19.9Q58.1 19.5 58.1 19.2Q58.1 18.8 57.6 18.5Q57.1 18.2 56.3 18.4Q56 18.5 55.6 18.8Q55.2 19.1 54.8 19.5Q54.4 20 54.1 20.3Q53.8 20.7 53.7 20.9Q53.9 21.1 54.3 21.2Q54.7 21.3 55.2 21.3Q55.8 21.3 56.1 21.3ZM58 14.3Q57.6 14.2 57.5 13.6Q57.4 13 57.5 12.4Q57.5 12.3 58 11.7Q58.4 11.1 59.1 10.5Q59.8 9.8 60.4 9.2Q61.1 8.7 61.5 8.5Q62 8.5 62.5 9Q62.9 9.6 62.9 10.3Q62.9 10.7 62.6 11.1Q62.2 11.5 61.7 11.9Q61.1 12.3 60.6 12.8Q60 13.2 59.7 13.7Q59.3 14.3 58.9 14.4Q58.4 14.6 58 14.3ZM74.6 30.1Q73.5 30.3 72.5 30Q71.5 29.6 70.8 28.8Q70.1 28 70.1 26.8Q70 25.8 70.3 24.3Q70.6 22.8 71.3 21.3Q71.9 19.7 72.7 18.7Q73.4 17.8 74.2 17.1Q74.9 16.4 75.5 16.1Q76 15.9 76.7 15.8Q77.4 15.7 77.7 15.7Q78.3 15.8 79 16.1Q79.7 16.5 79.7 16.9Q79.7 16.9 79.8 17Q79.9 17.1 79.9 17.1Q80.1 17.1 80.4 17.6Q80.6 18.1 80.8 18.8Q80.9 19.5 80.7 19.8Q80.6 20.5 80.2 21.2Q79.7 21.8 79.5 21.8Q79.3 21.8 79.2 21.8Q79.1 21.9 79.1 22Q79.1 22.2 78.7 22.2Q78.3 22.2 77.9 22.1Q77.5 21.9 77.4 21.6Q77.4 21.5 77.5 21.2Q77.5 20.9 77.7 20.2Q77.9 19.2 77.7 18.9Q77.5 18.5 76.8 18.8Q75.9 19.3 75.3 20Q74.8 20.6 74.3 21.8Q73.9 23 73.3 25.1Q73.1 26 73.3 26.4Q73.4 26.9 73.5 26.9Q74.1 27.1 74.6 27Q75.2 26.9 75.6 26.7Q76.2 26.4 76.7 26.1Q77.1 25.7 77.7 25.3Q77.8 25.2 78 24.9Q78.1 24.6 78.4 24.5Q78.7 24 79.1 24Q79.6 24 80 24Q80.3 24.1 80.6 24.3Q81 24.6 81.1 24.9Q81.3 25.2 81.1 25.3Q80.9 25.3 80.9 25.4Q80.9 25.5 80.9 25.5Q81 25.6 80.6 26.1Q80.2 26.6 79.6 27.2Q79.1 27.8 78.5 28.2Q78 28.6 77.8 28.6Q77.4 28.6 77.4 28.8Q77.4 28.9 76.9 29.2Q76.4 29.5 75.7 29.7Q75.1 30 74.6 30.1ZM84.8 30.4Q84.1 30.6 83.6 30Q83.1 29.5 82.8 28.4Q82.6 27.3 82.9 26Q83.1 25.5 83.2 25.1Q83.3 24.7 83.3 24.5Q83.4 24.1 83.6 23.4Q83.8 22.7 84.1 21.9Q84.3 21.2 84.5 20.6Q84.8 20 84.9 19.8Q85 19.8 85.1 19.6Q85.2 19.3 85.2 19.1Q85.2 18.8 85.3 18.4Q85.5 18.1 85.6 17.9Q85.6 17.8 85.7 17.5Q85.8 17.3 85.8 17.1Q85.8 17 85.9 16.9Q86 16.7 86 16.6Q86.2 16.1 86.6 15.1Q87 14.1 87.5 12.8Q88 11.5 88.5 10.3Q88.9 9.1 89.2 8.2Q89.4 7.4 89.4 7.2Q89.4 6.9 89.6 6.7Q89.9 6.4 90.1 6.4Q90.3 6.3 90.6 6.3Q91 6.2 91.2 6.2Q91.2 6.2 91.3 6.3Q91.5 6.5 91.8 6.8Q92.1 7 92.3 7.4Q92.6 7.7 92.6 8.1Q92.6 8.6 92.5 9Q92.3 9.4 92 10.2Q91.7 10.9 91 12.4Q90.7 13.1 90.4 13.7Q90.1 14.3 90.1 14.5Q90.1 14.6 89.9 14.9Q89.8 15.2 89.7 15.6Q89.5 15.9 89.3 16.5Q89 17 88.8 17.7Q88.5 18.3 88.3 18.8Q88.1 19.2 88.1 19.3Q88.1 19.4 88.1 19.6Q88.1 19.7 87.9 19.8Q87.8 19.8 87.8 20Q87.8 20.2 87.8 20.2Q87.8 20.6 87.2 22.2Q86.6 24.1 86.1 25.8Q85.6 27.4 85.6 28.5Q85.6 29.3 85.4 29.8Q85.1 30.3 84.8 30.4ZM89.8 29.4Q89.5 29.1 89.4 28.5Q89.3 27.9 89.3 27.4Q89.4 26.8 89.5 26.5Q89.5 26.3 89.6 26.1Q89.7 25.9 89.6 25.8Q89.6 25.6 89.7 25.3Q89.8 24.9 89.9 24.6Q90.2 24 90.5 23.1Q90.8 22.2 91.2 21.2Q91.5 20.3 91.7 19.6Q91.9 18.9 91.9 18.7Q91.9 18.3 92.5 18.3Q93 18.1 93.6 18.6Q94.2 19.1 94.5 19.7Q94.8 20 94.8 20.5Q94.7 20.9 94.3 21.8Q94.1 22.1 93.9 22.7Q93.7 23.4 93.7 23.8Q93.5 24.1 93.3 24.7Q93.1 25.2 93 25.6Q92.9 25.8 92.8 26.3Q92.8 26.8 92.7 27.3Q92.6 27.8 92.4 28.1Q92.1 29.6 91.2 29.8Q90.4 30.1 89.8 29.4ZM93.7 15Q93.3 14.7 93.1 14.3Q92.9 13.8 92.9 13.5Q92.9 13.2 93 13.1Q93.3 12.7 93.6 12.1Q93.9 11.4 94.2 10.9Q94.2 10.8 94.4 10.6Q94.5 10.4 94.6 10.3Q95.1 10.1 95.8 10.4Q96.6 10.7 97 11.3Q97.3 12 97.2 12.7Q97.1 13.4 96.4 14.2Q95.9 14.9 95 15.1Q94.2 15.3 93.7 15ZM101.1 30.1Q100.1 30.3 99.1 30Q98 29.6 97.4 28.8Q96.7 28 96.7 26.8Q96.6 25.8 96.9 24.3Q97.2 22.8 97.8 21.3Q98.5 19.7 99.3 18.7Q100 17.8 100.7 17.1Q101.4 16.4 102 16.1Q102.5 15.9 103.3 15.8Q104 15.7 104.3 15.7Q104.9 15.8 105.6 16.1Q106.3 16.5 106.3 16.9Q106.3 16.9 106.4 17Q106.5 17.1 106.5 17.1Q106.7 17.1 106.9 17.6Q107.2 18.1 107.4 18.8Q107.5 19.5 107.3 19.8Q107.1 20.5 106.7 21.2Q106.3 21.8 106 21.8Q105.9 21.8 105.8 21.8Q105.6 21.9 105.6 22Q105.6 22.2 105.2 22.2Q104.9 22.2 104.5 22.1Q104.1 21.9 104 21.6Q104 21.5 104 21.2Q104.1 20.9 104.3 20.2Q104.5 19.2 104.3 18.9Q104.1 18.5 103.4 18.8Q102.5 19.3 101.9 20Q101.3 20.6 100.9 21.8Q100.4 23 99.9 25.1Q99.7 26 99.8 26.4Q100 26.9 100.1 26.9Q100.6 27.1 101.2 27Q101.8 26.9 102.2 26.7Q102.8 26.4 103.2 26.1Q103.7 25.7 104.2 25.3Q104.4 25.2 104.5 24.9Q104.7 24.6 105 24.5Q105.3 24 105.7 24Q106.2 24 106.6 24Q106.9 24.1 107.2 24.3Q107.5 24.6 107.7 24.9Q107.9 25.2 107.6 25.3Q107.5 25.3 107.5 25.4Q107.5 25.5 107.5 25.5Q107.5 25.6 107.2 26.1Q106.8 26.6 106.2 27.2Q105.6 27.8 105.1 28.2Q104.6 28.6 104.4 28.6Q104 28.6 104 28.8Q104 28.9 103.5 29.2Q103 29.5 102.3 29.7Q101.6 30 101.1 30.1Z'};
 const nota=document.createElement('div'); nota.className='pista'; nota.setAttribute('aria-hidden','true'); nota.onclick=()=>abre.click();
 const dibujar=()=>{
  nota.innerHTML=`<svg width="140" height="92" viewBox="0 0 140 92"><rect class="zona" x="-4" y="-2" width="120" height="44" fill="none"/><g><path class="letra" transform="translate(${ingles?9:-4} 1) rotate(-5 50 20)" d="${ingles?MANO.en:MANO.es}"/></g><g><path class="trazo" pathLength="1" d="M56 46c0 24 27.800 41.900 52 33.700"/><path class="trazo punta" pathLength="1" d="M94.600 70.900 108 79.700 97.100 90.800"/></g></svg>`;
  colorear();
 };
 const irse=()=>{nota.classList.remove('esta'); setTimeout(()=>nota.remove(),400); removeEventListener('scroll',colorear); clearInterval(reloj)};
 /* Qué hay detrás de cada parte: la portada, el bloque de proyectos y las cajas negras son oscuros; de las fotos y los videos se mide el brillo */
 const lienzo=document.createElement('canvas').getContext('2d',{willReadFrequently:true}); lienzo.canvas.width=lienzo.canvas.height=1;
 const claro=(x,y)=>{
  const toca=e=>{const c=e.getBoundingClientRect();return x>c.left&&x<c.right&&y>c.top&&y<c.bottom};
  const m=$$('.panel:not([hidden]) .medio, .uso[open] .caja, .uso[open] .fotos img').find(toca), f=m&&(m.matches('img')?m:$('img,video,canvas',m));
  if(f)try{lienzo.fillStyle='#777';lienzo.fillRect(0,0,1,1);lienzo.drawImage(f,0,0,1,1);const [r,g,b]=lienzo.getImageData(0,0,1,1).data;return r*.3+g*.59+b*.11>120}catch{return false}
  const dado=document.documentElement.classList.contains('dado');
  const oscuro=document.documentElement.classList.contains('oscuro'), pie=y>$('.telon.segundo').getBoundingClientRect().bottom;
  if(oscuro)return pie; if(dado&&pie)return false;
  return !['.cine','main',...(dado?['.uso','.uso + .uso']:['.uso[open] .globo.idea'])].some(q=>$(q)&&toca($(q)));
 };
 const colorear=()=>$$('g',nota).forEach(g=>{const r=g.getBoundingClientRect();g.classList.toggle('tinta',claro(r.left+r.width/2,r.top+r.height/2))});
 let reloj;
 setTimeout(()=>{
  if(menu.classList.contains('abierto'))return;
  menu.prepend(nota); dibujar(); requestAnimationFrame(()=>requestAnimationFrame(()=>nota.classList.add('esta')));
  /* El reloj es por las tiras, que se deslizan sin que se mueva la página */
  addEventListener('scroll',colorear,{passive:true}); reloj=setInterval(colorear,600); abre.addEventListener('click',irse,{once:true});
 },1200);
 columna(); ubicar(); return ()=>{nombre();if(nota.isConnected)dibujar()};
})();
$$('#idioma button').forEach(b=>b.onclick=()=>{
 if((b.dataset.l==='en')===ingles)return;
 ingles=!ingles; traducir(); revisar.forEach(f=>f()); verSaltos(); verMenu();
 const u=new URL(location.href); ingles?u.searchParams.delete('lang'):u.searchParams.set('lang','es');
 try{history.replaceState(null,'',u)}catch{}
 resaltar();
});
traducir(); revisar.forEach(f=>f()); verSaltos();
}


