/* A primeira tela: três destaques com foto, o dia em linhas curtas e a maré pela tábua da Marinha, na hora de São Luís. */
(()=>{const agora=()=>new Date(Date.now()-108e5),dois=n=>String(n).padStart(2,'0'),SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const hm=t=>{const d=new Date(t);return`${d.getUTCHours()}h${d.getUTCMinutes()?dois(d.getUTCMinutes()):''}`},metros=n=>n.toFixed(1).replace('.',',').replace('-0,0','0,0');
const pts=MARE.split('\n').flatMap(l=>{const[d,...r]=l.split(' '),o=[];for(let i=0;i<r.length;i+=2)o.push([Date.parse(`${d}T${r[i].slice(0,2)}:${r[i].slice(2)}Z`),+r[i+1]]);return o});
const nota=$('#mare-n');
function mare(){const t=+agora(),l=pts.filter(p=>p[0]>t).slice(0,2);nota.hidden=!l.length;if(!l.length)return;
 const alta=l.length<2||l[0][1]>l[1][1],p=l.map((x,i)=>`${(i?!alta:alta)?'cheia':'seca'} às ${hm(x[0])} (${metros(x[1])} m)`).join(', ');
 nota.innerHTML=`<b>Maré</b> ${p}. <a href="${MARE_FONTE[agora().getUTCFullYear()]}">Marinha</a>`}
const vale=(x,k,h)=>x.de<=k&&k<=x.ate&&!(x.some&&k===x.ate&&h>=x.some);
/* a capa: três destaques com foto; anda sozinha até a pessoa mexer */
function capa(){const d=agora(),k=d.toISOString().slice(0,10),l=DESTAQUES.filter(x=>vale(x,k,d.getUTCHours())).slice(0,3),t=$('#capa-t'),n=$('#capa-n'),N=l.length,cx=$('#capa');
 $('#dia-hoje').textContent=`${SEM[d.getUTCDay()]}, ${d.getUTCDate()}/${d.getUTCMonth()+1}`;
 cx.hidden=!N;if(!N)return;
 t.innerHTML=l.map((x,i)=>`<article class="dq" aria-label="${i+1} de ${N}"><div class="dq-f"><img src="inicio/img/capa/${x.foto}-900.webp" srcset="inicio/img/capa/${x.foto}-900.webp 900w, inicio/img/capa/${x.foto}.webp ${x.l}w" sizes="(min-width:900px) 64vw, 100vw" width="${x.l}" height="${x.a}" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async" alt="${x.alt}"></div><div class="dq-t"><p class="dq-a"><span>${x.aba}</span></p><h2><a href="${x.pauta?'#pauta-'+x.pauta:x.fonte[1]}">${x.titulo}</a></h2><p class="dq-l">${x.linha}</p><p class="meta">${x.data}. Fonte: <a href="${x.fonte[1]}">${x.fonte[0]}</a></p><p class="dq-c">${x.cred}</p></div></article>`).join('');
 n.innerHTML=N<2?'':l.map((x,i)=>`<button type="button" data-i="${i}"><i aria-hidden="true"></i>${x.aba}</button>`).join('')+'<button type="button" id="capa-p"></button>';
 if(N<2)return;
 const bs=[...n.querySelectorAll('[data-i]')],p=$('#capa-p'),sem=matchMedia('(prefers-reduced-motion:reduce)').matches;let vez=0,anda=!sem,visto=true,r;
 const pinta=()=>{bs.forEach((b,i)=>i===vez?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));cx.classList.toggle('andando',anda);p.setAttribute('aria-label',anda?'Pausar os destaques':'Rodar os destaques');clearTimeout(r);if(anda&&visto&&!document.hidden)r=setTimeout(()=>vai(vez+1),7000)};
 const vai=i=>{vez=(i+N)%N;t.scrollTo({left:vez*t.clientWidth,behavior:sem?'auto':'smooth'});pinta()},para=()=>{if(anda){anda=false;pinta()}};
 let f;t.addEventListener('scroll',()=>{clearTimeout(f);f=setTimeout(()=>{const i=Math.round(t.scrollLeft/t.clientWidth);if(i!==vez){vez=i;pinta()}},120)},{passive:true});
 t.addEventListener('pointerdown',para);t.addEventListener('focusin',para);t.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))para()},{passive:true});
 n.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b===p){anda=!anda;pinta()}else{anda=false;vai(+b.dataset.i)}};
 addEventListener('resize',()=>{t.scrollTo({left:vez*t.clientWidth,behavior:'auto'})});document.addEventListener('visibilitychange',pinta);
 new IntersectionObserver(([e])=>{visto=e.isIntersecting;pinta()},{threshold:.3}).observe(cx);pinta()}
function dia(){const d=agora(),k=d.toISOString().slice(0,10),h=d.getUTCHours(),l=HOJE.filter(x=>vale(x,k,h));
 $('#bloco-dia').hidden=!l.length;$('.edicao').classList.toggle('so',!l.length);
 $('#hoje').innerHTML=l.map(x=>`<details class="dl"><summary><span>${x.nome}</span><b>${x.diz}</b></summary><div><p>${x.mais}</p><p class="meta">${x.pauta?`<a href="#pauta-${x.pauta}">Abrir a notícia</a>. `:''}Fonte: <a href="${x.fonte[1]}">${x.fonte[0]}</a></p></div></details>`).join('')}
capa();mare();dia();setInterval(mare,6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)mare()})})();
/* quem deixou a página aberta recebe a edição nova ao voltar; não mexe com quem está escrevendo */
(()=>{const V=t=>(t.match(/noticias\.js\?v=(\w+)/)||[])[1],minha=V(document.documentElement.innerHTML);let ult=Date.now();
async function nova(){if(document.hidden||Date.now()-ult<6e4)return;ult=Date.now();
 try{const v=V(await(await fetch(location.pathname,{cache:'reload'})).text());if(!v||v===minha)return;
  if([...document.querySelectorAll('input,textarea')].some(c=>!['checkbox','radio','hidden','button','submit'].includes(c.type)&&c.value!==c.defaultValue))return;
  location.reload()}catch(e){}}
document.addEventListener('visibilitychange',nova);addEventListener('pageshow',e=>{if(e.persisted)nova()})})();
