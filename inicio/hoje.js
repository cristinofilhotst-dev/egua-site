/* A primeira tela é a cidade agora: a maré sobe e desce no cais pela tábua da Marinha, na hora de São Luís. */
(()=>{const agora=()=>new Date(Date.now()-108e5),dois=n=>String(n).padStart(2,'0'),SEM=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const hm=t=>{const d=new Date(t);return`${d.getUTCHours()}h${d.getUTCMinutes()?dois(d.getUTCMinutes()):''}`},metros=n=>n.toFixed(1).replace('.',',').replace('-0,0','0,0');
const pts=MARE.split('\n').flatMap(l=>{const[d,...r]=l.split(' '),o=[];for(let i=0;i<r.length;i+=2)o.push([Date.parse(`${d}T${r[i].slice(0,2)}:${r[i].slice(2)}Z`),+r[i+1]]);return o});
const cais=$('#cais'),nota=$('#mare-n');
function mare(){const d=agora(),t=+d,h=d.getUTCHours(),i=pts.findIndex(p=>p[0]>t);
 $('#dia-hoje').textContent=`${SEM[d.getUTCDay()]}, ${d.getUTCDate()}/${d.getUTCMonth()+1}`;
 cais.hidden=nota.hidden=i<1;if(i<1)return;
 const[a,b]=[pts[i-1],pts[i]],f=(t-a[0])/(b[0]-a[0]),n=a[1]+(b[1]-a[1])*(1-Math.cos(Math.PI*f))/2,sobe=b[1]>a[1],perto=Math.min(t-a[0],b[0]-t)<18e5,topo=perto?(b[0]-t<t-a[0]?sobe:!sobe):null;
 const prox=sobe?b:pts[i+1]||b,seca=sobe?pts[i+1]:b;
 const diz=perto?(topo?'Maré cheia':'Maré seca'):sobe?'A maré tá enchendo':'A maré tá secando';
 cais.style.setProperty('--n',n.toFixed(2));cais.style.setProperty('--x',prox[1]);cais.classList.toggle('noite',h>=18||h<6);cais.classList.toggle('sobe',prox[1]-n>1.9);
 $('#mare-c').textContent=diz;$('#cheia-t').textContent=`Enche até aqui às ${hm(prox[0])}`;
 cais.setAttribute('aria-label',`Desenho do cais com os casarões do Centro. ${diz}: ${metros(n)} metros às ${hm(t)}.`);
 nota.innerHTML=`<b>${hm(t)}, ${metros(n)} m.</b> ${seca?`Seca às ${hm(seca[0])}`:''}${prox&&prox!==seca?`${seca?', cheia':'Cheia'} às ${hm(prox[0])}`:''}. <a href="${MARE_FONTE[d.getUTCFullYear()]}">Marinha, tábua de ${d.getUTCFullYear()}</a>`}
function dia(){const d=agora(),k=d.toISOString().slice(0,10),h=d.getUTCHours(),l=HOJE.filter(x=>x.de<=k&&k<=x.ate&&!(x.some&&k===x.ate&&h>=x.some));
 $('#bloco-dia').hidden=!l.length;$('.edicao').classList.toggle('so',!l.length);
 $('#hoje').innerHTML=l.map(x=>`<details class="dl"><summary><span>${x.nome}</span><b>${x.diz}</b></summary><div><p>${x.mais}</p><p class="meta">${x.pauta?`<a href="#pauta-${x.pauta}">Abrir a notícia</a>. `:''}Fonte: <a href="${x.fonte[1]}">${x.fonte[0]}</a></p></div></details>`).join('')}
mare();dia();setInterval(mare,6e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)mare()})})();
