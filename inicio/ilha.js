/* A ilha escrita com o nome dos bairros. Em destaque, onde já tem história. O tamanho por eleitores é opcional.
   O contorno é real e esticado de propósito onde os bairros se apertam; não é mapa pra dirigir. */
const semAcento=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const CIDADE=['São Luís','São José de Ribamar','Paço do Lumiar','Raposa'];
const LUGARES=ILHA.b.map(([nome,x,y,q,l,c])=>({nome,x,y,q,l,c,cid:CIDADE[c]}));
{const v={};for(const o of LUGARES){let s=semAcento(o.nome).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');if(o.c&&s!==semAcento(o.cid).replace(/ /g,'-'))s+='-'+semAcento(o.cid).replace(/ /g,'-');if(v[s])s+='-'+(++v[s]);else v[s]=1;o.id=s;o.h=HIST[s]}}
const lugar=id=>LUGARES.find(o=>o.id===id);
const Ilha=(cv,{aoEscolher,movel=false,quadro=()=>null})=>{
 const g=cv.getContext('2d'),terra=new Path2D(ILHA.d),slz=new Path2D(ILHA.s),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let W=0,H=0,d=1,cam={x:500,y:540,k:1},alvo=null,base=1,sel=null,mira=null,filtro=null,modo='pauta',raf=0,entrada=calmo?1:0,t0=0,vis=true;
 const fonte=s=>`800 ${s}px SG,system-ui,sans-serif`,larg={};
 const mede=n=>larg[n]??=(g.font=fonte(100),g.measureText(n).width/100);
 /* nomes compridos quebram em duas linhas */
 for(const o of LUGARES){const p=o.nome.split(' ');let m=[o.nome];if(o.nome.length>10&&p.length>1){let b=1e9;for(let i=1;i<p.length;i++){const a=p.slice(0,i).join(' '),c=p.slice(i).join(' '),e=Math.abs(a.length-c.length);if(e<b&&!/ (de|da|do|dos|das)$/.test(a)){b=e;m=[a,c]}}}o.lin=m;o.a=0;o.peso=(o.h?1e6:0)+o.q}
 const ordem=[...LUGARES].sort((a,b)=>b.peso-a.peso);
 const tam=(o,k)=>{if(modo==='pauta'){const m=Math.min(W,H),z=Math.pow(k/base,.35);return o.h?Math.min(30,Math.max(14,m/46)*z):Math.max(11,Math.min(15,m/70*z)+(o.q>12000?1.5:0))}const z=Math.pow(k/base,.55),b=Math.min(1.25,Math.max(.62,Math.min(W,H)/800));return Math.max(o.q?10.5:10,(o.q?Math.sqrt(o.q)/5.6:9)*b*z)*(o.q||o.h?1:.98)};
 const tela=(o)=>[(o.x-cam.x)*cam.k+W/2,(o.y-cam.y)*cam.k+H/2];
 function arruma(){const cx=[],k=alvo?alvo.k:cam.k,c=alvo||cam;
  if(sel){const s=tam(sel,k)*1.25;const w=Math.max(...sel.lin.map(mede))*s;cx.push([(sel.x-c.x)*k+W/2-w/2-16,(sel.y-c.y)*k+H/2-s*sel.lin.length*.7-12,(sel.x-c.x)*k+W/2+w/2+s+12,(sel.y-c.y)*k+H/2+s*sel.lin.length*.6+12])}
  const mn=modo==='pauta'?11:Math.min(W,H)<560?11.5:11;
  for(const o of ordem){if(o===sel){o.on=1;o.s=tam(o,k);continue}o.on=0;o.mini=false;
   if(filtro&&!(o.h&&o.h.tema===filtro)&&!o.q)continue;if(modo==='pauta'&&!o.h&&o.q<(k/base>3?0:k/base>1.7?900:6500))continue;
   let s=Math.max(o.h?mn+2:0,tam(o,k));if(s<mn){if(k/base>1.7)s=mn;else continue}
   const w=Math.max(...o.lin.map(mede))*s,h=s*o.lin.length*.9,X=(o.x-c.x)*k+W/2,Y=(o.y-c.y)*k+H/2;
   if(X<-w||X>W+w||Y<-h||Y>H+h)continue;
   const e=o.h&&modo==='pauta'?s*.46:s*.2;for(const[dx,dy]of[[0,0],[0,.7],[0,-.7],[.5,0],[-.5,0],[.5,.7],[-.5,.7],[.5,-.7],[-.5,-.7],[0,1.3],[0,-1.3],[.9,.5],[-.9,.5],[.9,-.5],[-.9,-.5],...(o.h?[[.8,1.2],[-.8,1.2],[.8,-1.2],[-.8,-1.2]]:[])]){const x=X+dx*w*.5,y=Y+dy*h,r=[x-w/2-e,y-h/2-e*.55,x+w/2+e*1.2,y+h/2+e*.55];
    if(r[0]<2||r[2]>W-2)continue;
    if(!cx.some(q=>q[0]<r[2]&&q[2]>r[0]&&q[1]<r[3]&&q[3]>r[1])){cx.push(r);o.on=1;o.tx=dx*w*.5;o.ty=dy*h;o.s=s;o.dx??=o.tx;o.dy??=o.ty;o.ss??=s;break}}}
  /* história que não coube sem encostar em outra: fica o corte amarelo, se houver vão; o nome aparece ao apontar ou aproximar */
  if(!sel)for(const o of ordem){if(!o.h||o.on||(filtro&&o.h.tema!==filtro))continue;const X=(o.x-c.x)*k+W/2,Y=(o.y-c.y)*k+H/2;if(X<8||X>W-8||Y<8||Y>H-8)continue;
   for(const[dx,dy]of[[0,0],[9,0],[-9,0],[0,9],[0,-9],[16,0],[-16,0],[0,16],[0,-16],[13,13],[-13,13],[13,-13],[-13,-13]]){const r=[X+dx-9,Y+dy-9,X+dx+10,Y+dy+9];if(cx.some(q=>q[0]-9<r[2]&&q[2]+11>r[0]&&q[1]-4<r[3]&&q[3]+4>r[1]))continue;cx.push(r);o.mini=true;o.on=1;o.tx=dx;o.ty=dy;o.s=tam(o,k);o.dx??=dx;o.dy??=dy;o.ss??=o.s;break}}}
 function etiqueta(o,x,y,s,v){/* o nome escolhido vira a marca: caixa amarela com o corte do "!" */
  const w=Math.max(...o.lin.map(mede))*s+s*.42,n=o.lin.length,h=s*n*.92;g.save();g.translate(x,y);g.transform(1,-.1405,0,1,0,0);
  const l=-w/2-s*.36,r=w/2+s*.62,c=h/2+s*.26;g.fillStyle='#EDFF00';g.beginPath();g.moveTo(l,-c);g.lineTo(l+(r-l)*v,-c);g.lineTo(l+(r-l)*v-s*.42*v,c);g.lineTo(l,c);g.closePath();g.fill();g.clip();
  g.fillStyle='#111';g.textAlign='left';g.font=fonte(s);o.lin.forEach((t,i)=>g.fillText(t+(i===n-1?'!':''),-w/2,(i-(n-1)/2)*s*.92));g.restore()}
 /* fundo amarelo, reto e com o corte: aqui já tem história */
 function marca(o,x,y,s){const w=Math.max(...o.lin.map(mede))*s/2,h=o.lin.length*s*.45+s*.16;g.fillStyle='#EDFF00';g.beginPath();g.moveTo(x-w-s*.3,y-h);g.lineTo(x+w+s*.5,y-h);g.lineTo(x+w+s*.26,y+h);g.lineTo(x-w-s*.3,y+h);g.closePath();g.fill()}
 let vs=0,vm=0;
 function pinta(t){raf=0;if(!W||!vis)return;let anda=false;const dt=Math.min(50,t-(t0||t));t0=t;const f=calmo?1:1-Math.pow(.0022,dt/1000);
  if(alvo){for(const n of['x','y'])cam[n]+=(alvo[n]-cam[n])*f;cam.k*=Math.pow(alvo.k/cam.k,f);if(Math.abs(alvo.k/cam.k-1)<.002&&Math.hypot(alvo.x-cam.x,alvo.y-cam.y)*cam.k<.4){cam={...alvo};alvo=null}anda=true}
  if(entrada<1){entrada=Math.min(1,entrada+dt/1500);anda=true}
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);g.save();g.translate(W/2-cam.x*cam.k,H/2-cam.y*cam.k);g.scale(cam.k,cam.k);g.fillStyle='#d9d6c9';g.fill(terra,'evenodd');g.fillStyle='#F6F5EF';g.fill(slz,'evenodd');g.restore();
  g.textBaseline='middle';g.textAlign='center';if('letterSpacing' in g)g.letterSpacing='-0.035em';
  const n=ordem.length;for(let i=0;i<n;i++){const o=ordem[i];if(o===sel)continue;const pronto=entrada>=1||entrada>.06+(1-Math.min(1,o.q/40000))*.7*(o.h?.6:1),q=o.on&&pronto?1:0;
   if(o.a!==q){o.a+=(q-o.a)*(calmo?1:Math.min(1,f*2.4));if(Math.abs(o.a-q)<.02)o.a=q;else anda=true}
   if(!o.a)continue;for(const[a,b]of[['dx','tx'],['dy','ty'],['ss','s']]){o[a]+=(o[b]-o[a])*f;if(Math.abs(o[a]-o[b])>.15)anda=true;else o[a]=o[b]}
   const[x,y]=tela(o);if(o===mira)continue;const viva=o.h&&(!filtro||o.h.tema===filtro),s=o.ss*(calmo?1:.82+.18*o.a);g.globalAlpha=o.a;g.font=viva||modo==='voto'?fonte(s):fonte(s).replace('800','600');if(o.mini){g.fillStyle='#EDFF00';g.strokeStyle='#111';g.lineWidth=2;g.beginPath();g.moveTo(x-7,y-7);g.lineTo(x+8,y-7);g.lineTo(x+4,y+7);g.lineTo(x-7,y+7);g.closePath();g.stroke();g.fill();continue}if(viva&&modo==='pauta'&&!sel)marca(o,x+o.dx,y+o.dy,s);g.strokeStyle=o.c?'#d9d6c9':'#F6F5EF';g.lineWidth=s*.34;g.lineJoin='round';if(!(viva&&modo==='pauta'&&!sel))o.lin.forEach((l,j)=>g.strokeText(l,x+o.dx,y+o.dy+(j-(o.lin.length-1)/2)*s*.9));g.fillStyle=viva?'#111':'#605e56';
   o.lin.forEach((l,j)=>g.fillText(l,x+o.dx,y+o.dy+(j-(o.lin.length-1)/2)*s*.9))}
  g.globalAlpha=1;
  if(mira&&mira!==sel){vm+=(1-vm)*(calmo?1:Math.min(1,f*3));if(vm<.99)anda=true;const[x,y]=tela(mira);etiqueta(mira,x+mira.dx,y+mira.dy,mira.ss,vm)}
  if(sel&&entrada>.75){vs+=(1-vs)*(calmo?1:Math.min(1,f*1.6));if(vs<.995)anda=true;else vs=1;const[x,y]=tela(sel);sel.sel??=0;const s=Math.max(tam(sel,cam.k)*1.25,Math.min(W,H)<560?20:26);etiqueta(sel,x,y,s,vs)}
  if(anda)pede();else t0=0}
 const pede=()=>{if(!raf)raf=requestAnimationFrame(pinta)};
 const cabe=()=>{const q=quadro(W,H)||{l:0,r:W,t:0,b:H};const k=Math.min((q.r-q.l)/900,(q.b-q.t)/810);return{k,x:545-((q.l+q.r)/2-W/2)/k,y:562-((q.t+q.b)/2-H/2)/k}};
 function mede2(){const r=cv.getBoundingClientRect();if(!r.width)return;const muda=Math.abs(r.width-W)>1||Math.abs(r.height-H)>1;if(!muda)return;W=r.width;H=r.height;d=Math.min(2,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;const c=cabe();base=c.k;cam=c;alvo=null;if(sel&&movel)voa(sel,true);arruma();pede()}
 const limita=c=>{c.k=Math.min(base*9,Math.max(base*.9,c.k));c.x=Math.min(1010,Math.max(80,c.x));c.y=Math.min(960,Math.max(150,c.y));return c};
 function voa(o,ja){const q=quadro(W,H)||{l:0,r:W,t:0,b:H},k=base*2.3,a=limita({k,x:o.x-((q.l+q.r)/2-W/2)/k,y:o.y-((q.t+q.b)/2-H/2)/k});if(ja||calmo){cam=a;alvo=null}else alvo=a}
 const perto=(px,py,f)=>{let m=null,b=1e9;for(const o of LUGARES){if(!o.a||!o.on)continue;const[x,y]=tela(o),s=o.ss||12,w=o.mini?7:Math.max(...o.lin.map(mede))*s/2,h=o.mini?7:s*o.lin.length*.45,ex=Math.max(0,Math.abs(px-x-(o.dx||0))-w),ey=Math.max(0,Math.abs(py-y-(o.dy||0))-h),e=Math.hypot(ex,ey);if(e<b&&e<f){b=e;m=o}}return m};
 const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const dedos=new Map;let andou=0,pinca=0;
 cv.addEventListener('pointermove',e=>{const p=pos(e);
  if(dedos.has(e.pointerId)&&movel){const a=dedos.get(e.pointerId);andou+=Math.hypot(p[0]-a[0],p[1]-a[1]);
   if(dedos.size===1&&andou>4){alvo=null;limita(Object.assign(cam,{x:cam.x-(p[0]-a[0])/cam.k,y:cam.y-(p[1]-a[1])/cam.k}));cv.classList.add('arrasta')}
   dedos.set(e.pointerId,p);if(dedos.size===2){const[u,v]=[...dedos.values()],D=Math.hypot(u[0]-v[0],u[1]-v[1]);if(pinca)zoomEm(D/pinca,(u[0]+v[0])/2,(u[1]+v[1])/2,true);pinca=D;andou=99}
   arruma();return pede()}
  if(e.pointerType==='mouse'){const m=perto(...p,6);if(m!==mira){mira=m;vm=0;cv.style.cursor=m?'pointer':'';pede()}}});
 cv.addEventListener('pointerleave',()=>{if(mira){mira=null;pede()}});
 cv.addEventListener('pointerdown',e=>{andou=0;dedos.set(e.pointerId,pos(e));if(movel)cv.setPointerCapture(e.pointerId)});
 const solta=e=>{dedos.delete(e.pointerId);pinca=0;cv.classList.remove('arrasta')};cv.addEventListener('pointercancel',solta);
 cv.addEventListener('pointerup',e=>{const foi=dedos.has(e.pointerId);solta(e);if(foi&&andou<8){const o=perto(...pos(e),e.pointerType==='mouse'?8:22);if(o)aoEscolher(o)}});
 function zoomEm(f,px=W/2,py=H/2,ja){const c=ja?cam:{...(alvo||cam)},wx=(px-W/2)/c.k+c.x,wy=(py-H/2)/c.k+c.y,k=Math.min(base*9,Math.max(base*.9,c.k*f));c.k=k;c.x=wx-(px-W/2)/k;c.y=wy-(py-H/2)/k;limita(c);if(!ja)alvo=c;arruma();pede()}
 if(movel)cv.addEventListener('wheel',e=>{e.preventDefault();alvo=null;zoomEm(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),...pos(e),true)},{passive:false});
 new ResizeObserver(mede2).observe(cv);new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis){t0=0;pede()}}).observe(cv);
 document.fonts.load('800 20px SG').then(()=>{for(const n in larg)delete larg[n];if(W){arruma();pede()}});
 return{escolhe(o,{voar=movel}={}){if(sel===o)return;if(sel){sel.dx=sel.dy=0;sel.a=0;sel.ss=sel.s}sel=o;vs=0;mira=null;if(o&&voar&&W)voa(o);arruma();pede()},
  modo(m){modo=m;arruma();pede()},filtra(f){filtro=f;arruma();pede()},zoom:f=>zoomEm(f),tudo(){alvo=cabe();arruma();pede()},get visiveis(){return LUGARES.filter(o=>o.on).length},get cam(){return cam},ponto:o=>{const[x,y]=tela(o),r=cv.getBoundingClientRect();return[x+(o.dx||0)+r.left,y+(o.dy||0)+r.top]}}};
