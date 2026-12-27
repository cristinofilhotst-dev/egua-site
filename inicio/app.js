const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dia=d=>d.split('-').reverse().join('/');
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const porExtenso=d=>{const[a,m,x]=d.split('-');return`${+x} de ${MES[m-1]} de ${a}`},curta=d=>{const[,m,x]=d.split('-');return`${+x} de ${MES[m-1]}`};
const hoje=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const pauta=id=>PAUTAS.find(p=>p.id===id),DEMO='<span class="demo">Demonstração</span>';
const lig=k=>{const[t,u]=Array.isArray(k)?k:F[k];return`<a href="${u}">${esc(t)}</a>`};
const meta=p=>`<p class="meta"><b>${p.serie}</b>, ${curta(p.data)}</p>`;
/* imagem só quando existe uma de verdade pra pauta; sem ela, manda o texto */
const PONTE=`<svg class="pedaco p-ponte" viewBox="560 90 880 660" fill="none" stroke="#111" role="img" aria-label="A ponte que foi demolida aparece em amarelo e tracejado, ao lado da que segue aberta."><image href="inicio/img/ponte-1600.webp" width="1920" height="1080"/><path class="chapa" d="M824 164L847 235L866 310L892 410L915 520L922 560L957 710L995 870L1036 1081L1195 1081L1160 975L1110 835L1057 685L1040 640L995 495L960 400L925 320L894 240L891 226L858 164Z"/><path class="t1" d="M824 164L847 235L866 310L892 410L915 520L922 560L957 710L995 870L1036 1081M858 164L891 226L894 240L925 320L960 400L995 495L1040 640L1057 685L1110 835L1160 975L1195 1081"/><path class="t2" d="M824 164L858 164M829.5 181L867 181M835.6 199.9L877.1 199.9M842.4 220.8L888.2 220.8M849.3 244.1L895.6 244.1M855.8 269.9L905.6 269.9M863.1 298.5L916.7 298.5M871.3 330.3L929.5 330.3M880.5 365.6L945 365.6M890.6 404.8L961.8 404.8M900 448.3L977.8 448.3M910.1 496.5L995.5 496.5M920.3 550.1L1012.1 550.1M933.6 609.6L1030.6 609.6M949 675.6L1053.4 675.6M966.2 748.9L1079.6 748.9M985.5 830.2L1108.3 830.2M1004.8 920.5L1140.5 920.5M1024.3 1020.7L1175.1 1020.7"/><path class="t3" d="M828.1 164L834 181L840.6 199.9L847.9 220.8L854.9 244.1L861.8 269.9L869.5 298.5L878.3 330.3L888.2 365.6L899.1 404.8L909.3 448.3L920.3 496.5L931.3 550.1L945.2 609.6L961.5 675.6L979.8 748.9L1000.2 830.2L1021.1 920.5L1042.4 1020.7M841 164L848.2 181L856.4 199.9L865.3 220.8L872.5 244.1L880.7 269.9L889.9 298.5L900.4 330.3L912.8 365.6L926.2 404.8L938.9 448.3L952.8 496.5L966.2 550.1L982.1 609.6L1001.2 675.6L1022.9 748.9L1046.9 830.2L1072.7 920.5L1099.7 1020.7M853.9 164L862.5 181L872.1 199.9L882.7 220.8L890 244.1L899.6 269.9L910.3 298.5L922.5 330.3L937.3 365.6L953.3 404.8L968.5 448.3L985.3 496.5L1001.1 550.1L1019 609.6L1040.9 675.6L1066 748.9L1093.6 830.2L1124.2 920.5L1157 1020.7"/></svg>`;
const foto=k=>k==='ponte'?PONTE:TRACO.pedaco(k);
const imagem=(p,sz='(min-width:900px) 34vw, 100vw')=>p.foto?foto(p.foto,sz):p.selo?`<div class="selo ${p.tom}" aria-hidden="true">${p.selo}</div>`:'';
$$('[data-m]').forEach(e=>e.innerHTML=MARCA[e.dataset.m]);

/* o nosso jeito de apontar: a frase se empolga e ganha um "!" */
const ex=t=>{t=t.replace(/\.$/,'');const i=t.lastIndexOf(' ')+1;return`${t.slice(0,i)}<span class="ult">${t.slice(i)}<i class="ex" aria-hidden="true">!</i></span>`};
$$('.topo nav a:not(.bt),footer nav a,.mais,.ed-lk').forEach(a=>a.innerHTML=ex(a.textContent));
const mil=n=>n.toLocaleString('pt-BR');
/* capa */
const D1=864e5,emDias=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/D1),plural=(n,u)=>`${mil(n)} ${u}${n===1?'':'s'}`,anoDe=d=>`${curta(d)}${d.slice(0,4)!==hoje().slice(0,4)?' de '+d.slice(0,4):''}`,cd=d=>`${+d.slice(8)} ${curta(d).split(' de ')[1].slice(0,3)} ${d.slice(0,4)}`,quandoF=p=>p.fato||p.data;
/* promessas: a situação sai da data, ninguém escreve à mão */
const sit=p=>{if(p.entregue)return{k:'ok',o:3,t:`Entregue em ${anoDe(p.entregue)}`};const n=emDias(hoje(),p.prazo);
 if(p.estado)return{k:'nao',o:0,n,t:p.estado};
 return n<0?{k:'nao',o:0,n,t:`O prazo passou há ${plural(-n,'dia')}`}:{k:'vem',o:1,n,t:n?`Faltam ${plural(n,'dia')}`:'O prazo é hoje'}};
const linha=p=>{const h=hoje(),fim=p.entregue||p.prazo,ult=!p.entregue&&h>fim?h:fim,tot=Math.max(emDias(p.ordem,ult),1),pc=d=>Math.min(100,Math.max(0,emDias(p.ordem,d)/tot*100)),cheio=p.entregue?100:pc(h<fim?h:fim);
 return`<div class="ln ${sit(p).k}" aria-hidden="true"><i style="width:${cheio.toFixed(1)}%"></i><i style="width:${(100-cheio).toFixed(1)}%"></i></div>`};
const promessa=(p,h='h3')=>{const s=sit(p),o=lugar(p.bairro);return`<li class="pr" data-t="${p.tema}" data-k="${s.k}"><div class="pr-n"><${h}><a href="#${p.pauta?'pauta-'+p.pauta:'bairro-'+o.id}">${ex(p.nome+(p.nome.includes(p.lugar)?'':', '+p.lugar))}</a></${h}><p>${p.orgao}${p.valor?', '+p.valor:''}</p></div>
<div class="pr-l">${linha(p)}<p class="pr-d"><span>${p.rot||'Autorizada'}<br>${cd(p.ordem)}</span><span>${p.entregue?'Pronta':p.estado?'Último prazo':'Prazo'}<br>${cd(p.entregue||p.prazo)}</span></p></div>
<div class="pr-s"><p><b>${s.t}.</b>${s.k==='nao'&&!p.estado?' Não achamos notícia da entrega.':''}${p.nota?' '+p.nota:''}</p><p class="meta">Fonte: ${lig(p.fonte)}</p></div></li>`};
const PR=[...PROMESSAS].sort((a,b)=>{const x=sit(a),y=sit(b);return x.o-y.o||(x.k==='vem'?x.n-y.n:!!b.estado-!!a.estado||x.n-y.n)||0}),venc=PR.filter(p=>sit(p).k==='nao').length;
/* capa: a notícia mais nova que ainda vale; depois, as outras do dia */
const NOT=[...NOTICIAS].sort((a,b)=>b.data.localeCompare(a.data));
{const naTela=new Set(FISCALIZA.map(f=>f.pauta)),serve=n=>n&&!naTela.has(n.id)&&(!n.vale||n.vale>=hoje()),acha=id=>NOT.find(n=>n.id===id);
/* venceu ou saiu da lista, entra a mais nova que ainda serve */
const usa=[EDICAO.manchete,...EDICAO.notas].map(acha).filter(serve);for(const n of NOT)if(usa.length<3&&serve(n)&&!usa.includes(n))usa.push(n);
const [m,...ns]=usa.slice(0,3),dh=d=>`${d.slice(8)}/${d.slice(5,7)}`,de=n=>`<p class="meta"><time datetime="${n.data}">${dh(n.data)}${n.hora?`, ${n.hora}`:''}</time>, ${lig([n.fontes[0][0].split(',')[0],n.fontes[0][1]])}</p>`;
$('#v-inicio .ed-hora').innerHTML=`Atualizado em <time datetime="${ATUALIZADO}T${HORA.replace('h',':').padStart(5,'0')}">${dh(ATUALIZADO)}, às ${HORA}</time>`;
$('#manchete').innerHTML=`<h2><a href="#pauta-${m.id}">${ex(m.titulo)}</a></h2>${de(m)}`;
$('#notas').innerHTML=ns.map(n=>`<li><h2><a href="#pauta-${n.id}">${ex(n.titulo)}</a></h2>${de(n)}</li>`).join('');
$('#fis').innerHTML=FISCALIZA.map(f=>`<article class="fz"><h3><a href="#pauta-${f.pauta}">${ex(f.titulo)}</a></h3><dl><div class="certo"><dt>Confirmado</dt><dd>${f.certo}</dd></div><div class="resta"><dt>Falta responder</dt><dd>${f.falta}</dd></div></dl><p class="meta">${f.volta>=hoje()?`<b>A gente volta em <time datetime="${f.volta}">${dh(f.volta)}${f.volta.slice(0,4)!==hoje().slice(0,4)?'/'+f.volta.slice(0,4):''}</time></b> `:''}Fonte: ${lig(f.fonte)}</p></article>`).join('');
$('#olho-b').innerHTML=[...PR].sort((a,b)=>sit(a).o-sit(b).o).map(p=>`<i class="${sit(p).k}"></i>`).join('');$('#olho-n').textContent=`${venc} de ${PR.length} obras já passaram do prazo`;
$('#olho-f').innerHTML=FISCALIZA.map(f=>`<li><h3><a href="#pauta-${f.pauta}">${ex(f.curto||f.titulo)}</a></h3>${f.volta>=hoje()?`<p>A gente volta em ${dh(f.volta)}${f.volta.slice(0,4)!==hoje().slice(0,4)?'/'+f.volta.slice(0,4):''}</p>`:''}</li>`).join('');
$('#prometeu-n').textContent=`${PR.length} obras com data. ${venc} já passaram do prazo.`;
$('#prometeu').innerHTML=PR.filter(p=>sit(p).k==='nao').slice(0,3).concat(PR.filter(p=>sit(p).k==='vem').slice(0,2),PR.filter(p=>sit(p).k==='ok').slice(0,1)).map(p=>promessa(p)).join('');
$('#gente').innerHTML=GENTE.map(g=>`<li><details class="gt"><summary><h3>${ex(g.nome)}</h3><span class="onde">${g.lugar}</span></summary><p>${g.texto}</p><p class="meta"><a href="#bairro-${g.bairro}">Ver o bairro</a>. Fonte: ${lig(g.fonte)}</p></details></li>`).join('')+`<li class="falta-g"><h3>E tu, conhece quem?</h3><a class="bt" href="#participar">Indicar alguém</a></li>`;
$$('.atual').forEach(e=>e.textContent=`Conferido em ${porExtenso(ATUALIZADO)}, às ${HORA}. Toda notícia leva a fonte.`)}
/* promessa acende o bairro no mapa e na página dele */
for(const p of PR){const o=lugar(p.bairro);if(o&&!o.h&&p.fala)o.h={tema:'obra',fala:p.fala,texto:`${p.nome}, ${p.orgao}${p.valor?', '+p.valor:''}. ${sit(p).t}.${sit(p).k==='nao'&&!p.estado?' Não achamos notícia da entrega.':''}${p.nota?' '+p.nota:''}`,fonte:p.fonte,pauta:p.pauta,pede:p.entregue?'Ficou boa?':'Como tá a obra hoje?'}}
function promessas(t){$('#l-promessas').innerHTML=PR.filter(p=>t==='tudo'||(/^(ok|nao|vem)$/.test(t)?sit(p).k===t:p.tema===t)).map(p=>promessa(p,'h2')).join('')||nada('Nenhuma promessa assim por aqui.')}
/* bairros: busca e nomes correndo como frase */
const grandes=LUGARES.filter(o=>!o.c&&(o.h||o.q>9000)).sort((a,b)=>a.nome.localeCompare(b.nome,'pt'));
const corre=l=>l.map(o=>`<a href="#bairro-${o.id}">${ex(o.nome)}</a>`).join(', ');
{const novos=[...new Set([...NOT.flatMap(n=>n.bairros),...PR.map(p=>p.bairro)])].map(lugar).filter(o=>o&&!o.c).slice(0,9);$('#nomes-home').innerHTML=corre(novos)+'.'}
$('#nomes-todos').innerHTML=corre(grandes)+'. Teu bairro não apareceu? Escreve o nome ali em cima.';
$('#nota-n').textContent=`São ${mil(LUGARES.length)} nomes: aproxima pra ver os menores.`;
$('#lista-bairros').innerHTML=[...new Set(LUGARES.map(o=>o.nome))].sort((a,b)=>a.localeCompare(b,'pt')).map(n=>`<option value="${esc(n)}">`).join('');
let nb=0;$$('.busca').forEach(cx=>{const id='b'+(++nb);cx.innerHTML=`<label class="so" for="${id}">Nome do bairro</label><input id="${id}" type="search" placeholder="${cx.dataset.busca==='ilha'?'Escreve um bairro':'Escreve o nome dele'}" autocomplete="off" spellcheck="false" enterkeyhint="go"><ul></ul><p class="so" role="status"></p>`;
 const i=cx.querySelector('input'),u=cx.querySelector('ul'),st=cx.querySelector('[role=status]');let r=[];
 const vai=o=>{i.value='';mostra();cx.dataset.busca==='ilha'?escolhe(o):location.hash='bairro-'+o.id};
 const mostra=()=>{const t=semAcento(i.value.trim());r=!t?[]:LUGARES.map(o=>[o,semAcento(o.nome).indexOf(t)]).filter(x=>x[1]>=0).sort((a,b)=>(a[1]>0)-(b[1]>0)||(b[0].q+(b[0].h?1e5:0))-(a[0].q+(a[0].h?1e5:0))).slice(0,5).map(x=>x[0]);
  u.innerHTML=r.map((o,n)=>`<li><button type="button" data-n="${n}">${ex(o.nome)}<small>${o.c?o.cid:o.q?mil(o.q)+' votam aqui':'São Luís'}</small></button></li>`).join('')+(t&&!r.length?`<li><a href="#participar" data-bairro="${esc(i.value)}">A gente ainda não tem esse nome. Conta onde fica</a></li>`:'');st.textContent=t?`${r.length} encontrados`:''};
 i.addEventListener('input',mostra);i.addEventListener('keydown',e=>{if(e.key==='Enter'&&r[0]){e.preventDefault();vai(r[0])}if(e.key==='Escape'){i.value='';mostra()}});u.addEventListener('click',e=>{const b=e.target.closest('button');if(b)vai(r[b.dataset.n])})});
/* o que cada lugar fala */
const votam=o=>o.q?`${mil(o.q)} pessoas votam aqui, em ${o.l===1?'um lugar':o.l+' lugares'}.`:'';
const fala=(o,{img=true,tag='h2',dentro=false}={})=>{const h=o.h;return`${img&&h?.foto?foto(h.foto,'(min-width:900px) 14vw, 30vw'):''}<div class="fl"><p class="onde">${o.nome}${o.c&&o.nome!==o.cid?', '+o.cid:''}</p>${h?`<${tag}>${h.fala}</${tag}><p>${h.texto}</p><p class="meta">Fonte: ${lig(h.fonte)}</p>`:o.c?`<${tag}>Aqui já é ${o.cid}.</${tag}><p>${votam(o)} Por enquanto, a ÉGUA! conta as histórias de São Luís. Mas pode mandar a tua, que a gente guarda.</p>`:`<${tag}>Falta gente daqui.</${tag}><p>${dentro?'':votam(o)+' '}Ainda não temos uma história do bairro. Participa: conta de uma obra, uma pessoa, uma festa ou um problema.</p>`}<p class="fl-a">${h?.pauta?`<a class="bt" href="#pauta-${h.pauta}">Abrir a pauta</a>`:h&&!dentro?`<a class="bt" href="#bairro-${o.id}">Ver o bairro</a>`:''}<a class="${h&&(h.pauta||!dentro)?'lk':'bt'}" href="#participar" data-bairro="${o.nome}">${h?h.pede:'Falar do meu bairro'}</a></p></div>`};

/* conecta */
const aberta=o=>o.ate>=hoje();
const prazo=o=>o.demo?DEMO:o.tipo==='Evento'?(aberta(o)?(o.quando.match(/às \d+h\d*/)||['Horário a confirmar'])[0].replace(/^à/,'À'):'Já passou'):aberta(o)?`Inscrição até ${curta(o.ate)}`:`Encerrou em ${curta(o.ate)}`;
const quando=o=>`<span class="dt" aria-hidden="true"><b>${+o.ate.slice(8)}</b> ${curta(o.ate).split(' de ')[1].slice(0,3)}</span>`;
const op=(o,h='h3')=>`<details class="op ${aberta(o)||o.demo?'':'fechada'}" id="op-${o.id}"><summary><span class="st ${aberta(o)&&!o.demo?'sim':''}">${prazo(o)}${!o.demo&&o.tipo==='Evento'?`<span class="so"> ${curta(o.ate)}</span>`:''}</span>${quando(o)}<${h}>${ex(o.titulo)}</${h}><span class="meta">${o.tipo}, ${o.org}<br>${o.onde}</span></summary><div class="corpo"><p><b>${o.quando}</b><br>${o.onde}</p><p>${o.detalhe}</p>${o.link?`<a class="bt vazio" href="${o.link[1]}">${o.link[0]}</a>`:''}${o.fonte?`<p class="meta">Fonte: ${lig(o.fonte)}. Conferido em 23/12/2026.</p>`:''}</div></details>`;
const ordem=[...CONECTA].sort((a,b)=>(!!a.demo-!!b.demo)||(aberta(b)-aberta(a))||a.ate.localeCompare(b.ate));
const vigentes=ordem.filter(o=>aberta(o)&&!o.demo&&o.onde&&o.link);$('#conecta-home').innerHTML=vigentes.slice(0,4).map(o=>op(o).replace('id="op-','data-op="')).join('');$('#bloco-conecta').hidden=!vigentes.length;
function filtro(cx,rotulo,ops,f){const id='s-'+cx.id;cx.innerHTML=`<label for="${id}">${rotulo}</label> <select id="${id}">${ops.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`;cx.querySelector('select').onchange=e=>f(e.target.value)}
function conecta(t){$('#l-conecta').innerHTML=vigentes.filter(o=>t==='Tudo'||o.tipo===t).map(o=>op(o,'h2')).join('')||'<p>Nada aberto assim hoje. Só entra o que tem prazo, local e link de quem abriu.</p>'}
/* pautas */
const item=p=>`<li${p.foto?'':' class="sf"'}><a href="#pauta-${p.id}">${imagem(p,'(min-width:900px) 24vw, 40vw')}<div><h2>${ex(p.titulo)}</h2>${meta(p)}</div></a></li>`;
const puxa=p=>`<article class="puxa${p.foto?'':' sf'}"><a href="#pauta-${p.id}">${imagem(p,'(min-width:900px) 60vw, 100vw')}<div><h2>${ex(p.titulo)}</h2><p>${p.fina}</p>${meta(p)}</div></a></article>`;
const nada=(t,b)=>`<div class="vazio-est"><p>${t}</p><a class="bt" href="#participar" ${b?`data-bairro="${b}"`:''}>Sugerir a primeira</a></div>`;
const TODAS=[...NOT.map(n=>pauta(n.id)),...PAUTAS.filter(p=>!p.noticia)].sort((a,b)=>b.data.localeCompare(a.data));
function pautas(s){const l=TODAS.filter(p=>s==='Todas'||p.serie===s);$('#l-pautas').innerHTML=l.length?`${puxa(l[0])}<ul class="lista fotos">${l.slice(1).map(item).join('')}</ul>`:nada(`Ainda não tem pauta em ${s}.`)}
const NOME={fato:'Fato apurado',opiniao:'Opinião da ÉGUA!',proposta:'Proposta'};
const bloco=([t,a,b,c,d])=>({p:()=>`<p>${a}</p>`,h:()=>`<h2>${a}</h2>`,
 barras:()=>`<div class="barras"><h2>${a}</h2>${b.map(([n,v,r])=>`<div><span>${n}</span><span style="padding-right:5.4em"><i style="width:${v/51.26*100}%"><em>${r}</em></i></span></div>`).join('')}</div>`,
 comparar:()=>`<div class="comparar"><div>${a}<strong>${b}</strong></div><div>${c}<strong>${d}</strong></div></div>`,
 numero:()=>`<p class="numero"><strong>${a}</strong>${b}</p>`
}[t]||(()=>`<div class="tipo ${t}"><b>${NOME[t]}</b><p>${a}</p></div>`))();
/* acompanhamento: o elevado é a linha do tempo. cheio até a última checagem, tracejado até o prazo */
const diaMes=d=>d.split('-').reverse().join('/');
function acompanha(a){const T=d=>Date.parse(d),L=1160,x=d=>+(20+(T(d)-T(a.comeco))/(T(a.prazo)-T(a.comeco))*L).toFixed(1),h=x(a.checado),v=x(a.volta),o=x(a.prometido),pil=[];
 for(let i=0;i<9;i++)pil.push(20+i*L/8);
 const pe=(c,i)=>{const p=Math.min(Math.max(c,46),1154);return`M${p-13} 118L${p-8} 214H${p+8}L${p+13} 118`};
 const m=(d,t,c)=>`<li class="${c}" style="--p:${(x(d)/12).toFixed(2)}%"><span>${t}</span><b><time datetime="${d}">${diaMes(d)}</time></b></li>`;
 return`<section class="acomp" aria-labelledby="t-acomp"><h2 id="t-acomp">A gente tá de olho no prazo</h2>
<div class="tempo"><svg viewBox="0 0 1200 236" aria-hidden="true"><path class="chapa" d="M${o} 92H1180V118H${o}Z"/><path class="ch" d="M20 92H${h}V118H20ZM0 214H${h}M20 92V74H${h}V92${pil.filter(c=>c<=h).map(c=>`M${c} 74V92`).join('')}"/><path class="ch" d="${pil.filter(c=>c<=h).map(pe).join('')}"/><path class="tr" d="M${h} 92H1180V118H${h}M${h} 214H1200M${h} 74H1180V92${pil.filter(c=>c>h).map(pe).join('')}"/><path class="mk" d="M${o} 52V118"/><path class="mk az" d="M${v} 52V118"/></svg>
<ol>${m(a.comeco,'Começou','a')}${m(a.prometido,'Prometido','b')}${m(a.checado,'Última checagem','c')}${m(a.volta,'A gente volta','d')}${m(a.prazo,'Novo prazo','e')}</ol></div>
<p class="cr">Essa linha mostra o tempo que passou, não quanto da obra está pronto.</p>
<div class="acomp-g"><div><h3>Última checagem</h3><p class="dia">${porExtenso(a.checado)}</p><p>${a.achado}</p></div><div><h3>A gente volta em</h3><p class="dia">${porExtenso(a.volta)}</p><p>${a.vaiver}</p></div>
<div><h3>Quem foi procurado</h3><ul>${a.procurados.map(([q,r])=>`<li><b>${q}</b>${r||'Ainda não procuramos. A resposta entra aqui, inteira.'}</li>`).join('')}</ul></div></div>
<div class="acomp-h"><div><h3>O que a gente vai perguntar</h3><ul class="perg">${a.perguntas.map(q=>`<li>${q}</li>`).join('')}</ul></div><div><h3>O que já saiu</h3><ol class="diario">${a.diario.map(([d,t,k])=>`<li><time datetime="${d}">${diaMes(d)}</time><p>${t}${k?` <span>${lig(k)}</span>`:''}</p></li>`).join('')}</ol></div></div></section>`}
function abrePauta(p){const f=p.acompanha?'':p.foto;$('#v-pauta').innerHTML=`<a class="volta" href="#pautas">Todas as pautas</a><h1 tabindex="-1">${p.titulo}</h1><p class="fina">${p.fina}</p><p class="meta"><b>${p.serie}</b><span>Redação ÉGUA!</span><time datetime="${p.data}">${porExtenso(p.data)}</time><span>${p.lugar}</span></p>${p.pontos?`<dl class="pts">${p.pontos.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`:''}${p.botao?`<p class="abre-app"><a class="bt" href="${p.botao[1]}">${p.botao[0]}</a></p>`:''}${p.capa?`<figure class="foto"><img src="inicio/img/capa/${p.capa[0]}-900.webp" srcset="inicio/img/capa/${p.capa[0]}-900.webp 900w, inicio/img/capa/${p.capa[0]}.webp ${p.capa[1]}w" sizes="100vw" width="${p.capa[1]}" height="${p.capa[2]}" alt="${p.capa[3]}"><figcaption class="cr">${p.capa[4]}</figcaption></figure>`:''}
${f?`<figure class="foto">${foto(p.foto,'100vw').replace('loading="lazy" ','')}<figcaption class="cr">${p.legenda||'Desenho ilustrativo. O tracejado é o que falta.'}</figcaption></figure>`:''}
${p.acompanha?acompanha(p.acompanha):''}${(()=>{const v=p.pontos||p.texto.length<3?0:p.texto[0][0]==='h'?2:1,a=p.pontos||p.texto.length>2;return a?`${v?`<div class="corpo-m">${p.texto.slice(0,v).map(bloco).join('')}</div>`:''}<details class="ler"><summary>Ler a história toda</summary><div class="corpo-m">${p.texto.slice(v).map(bloco).join('')}</div></details>`:`<div class="corpo-m">${p.texto.map(bloco).join('')}</div>`})()}
<div class="apoio"><div id="fontes"><h2>Fontes</h2><ul>${p.fontes.map(k=>`<li>${lig(k)}</li>`).join('')}</ul></div>${p.metodo?`<div><h2>Como a gente fez a conta</h2><p>${p.metodo}</p></div>`:''}<div><h2>Correções</h2><p>${p.correcao||'Nenhuma até agora.'} <a href="#correcoes">Achou um erro?</a></p></div></div>
<div class="agir"><h2>${p.acao[0]}</h2><a class="bt" href="${p.acao[2]}" ${p.lugar!=='São Luís'?`data-bairro="${p.lugar}"`:''}>${p.acao[1]}</a></div>`}
/* bairro: todo nome da ilha tem a sua página */
function abreBairro(o){const b=BAIRRO[o.id]||{perguntas:[],servicos:[]},ps=TODAS.filter(p=>p.bairros.includes(o.id)),prs=PR.filter(p=>p.bairro===o.id),gs=GENTE.filter(g=>g.bairro===o.id),f=o.h?.foto,sv=o.c?b.servicos:[...b.servicos,OUV],
 viz=LUGARES.filter(x=>x!==o&&(x.q||x.h)).sort((x,y)=>Math.hypot(x.x-o.x,x.y-o.y)-Math.hypot(y.x-o.x,y.y-o.y)).slice(0,6);
 $('#v-bairro').innerHTML=`<a class="volta" href="#bairros">Outro bairro</a><div class="b-topo${f?' tem':''}"><div><h1 tabindex="-1">${o.nome}</h1><p class="sub">${[o.c&&o.nome!==o.cid?o.cid+'.':'',votam(o)].filter(Boolean).join(' ')}</p></div>${f?`<figure>${foto(o.h.foto,'(min-width:900px) 50vw, 100vw').replace('loading="lazy" ','')}</figure>`:''}</div>
 <div class="b-fala">${fala(o,{img:false,dentro:true})}</div>
 ${prs.length?`<section><h2>O que prometeram</h2><ul class="prs">${prs.map(p=>promessa(p)).join('')}</ul></section>`:''}
 ${gs.length?`<section><h2>Gente daqui</h2><ul class="lista">${gs.map(g=>`<li><h3>${g.nome}</h3><p>${g.texto}</p><p class="meta">Fonte: ${lig(g.fonte)}</p></li>`).join('')}</ul></section>`:''}
 ${ps.length?`<section><h2>O que já saiu</h2><ul class="lista fotos">${ps.map(item).join('')}</ul></section>`:''}
 ${sv.length?`<section><h2>Pra resolver a vida</h2><ul class="lista">${sv.map(([t,d,k])=>`<li><h3>${t}</h3><p>${d}</p><p class="meta">Fonte: ${lig(k)}. Conferido em 23/12/2026.</p></li>`).join('')}</ul></section>`:''}
 <section><h2>Do lado</h2><p class="nomes">${corre(viz)}</p><p class="acoes" style="margin-top:22px"><a class="bt" href="#explorar-${o.id}">Ver na ilha</a></p></section>${o.q?`<p class="nota">Número de eleitores: ${lig(TSE)}. Conta quem vota ali, não quem mora.</p>`:''}`}
/* explorar */
let toda=null,aberto=null;const comH=LUGARES.filter(o=>o.h);
$('#lista-ilha').innerHTML=comH.slice().sort((a,b)=>b.q-a.q).map(o=>`<li data-t="${o.h.tema}"><button type="button" data-l="${o.id}"><b>${ex(o.nome)}</b><span>${o.h.fala}</span></button></li>`).join('');
function escolhe(o){aberto=o;$('#fala-toda').innerHTML=o?fala(o):'';$('.cena').classList.toggle('falando',!!o);$$('#lista-ilha button').forEach(b=>b.setAttribute('aria-current',b.dataset.l===o?.id));toda?.escolhe(o);if(o&&innerWidth<900){document.activeElement?.matches('input')&&document.activeElement.blur();scrollTo({top:0,behavior:'instant'})}}
$('#lista-ilha').onclick=e=>{const b=e.target.closest('button');if(b)escolhe(lugar(b.dataset.l))};
$('#tema').onchange=e=>{const t=e.target.value;$$('#lista-ilha li').forEach(l=>l.hidden=!!t&&l.dataset.t!==t);if(aberto?.h?.tema!==t&&t)escolhe(null);toda?.filtra(t||null);if(t)toda?.tudo()};
let fila=[];const proxima=(menos)=>{if(!fila.length)fila=comH.map(o=>[Math.random(),o]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);const o=fila.pop();return o===menos?proxima(menos):o};
$('#modo').onchange=e=>toda?.modo(e.target.value);
$('#surpresa').onclick=()=>{const t=$('#tema').value;let o,n=0;do o=proxima(aberto);while(t&&o.h.tema!==t&&n++<60);escolhe(o)};
$('.ctl').onclick=e=>{const c=e.target.dataset.cam;if(c)({mais:()=>toda.zoom(1.6),menos:()=>toda.zoom(.62),tudo:()=>{escolhe(null);toda.tudo()}})[c]()};
function abreCena(o){toda??=Ilha($('#ilha-toda'),{movel:true,aoEscolher:escolhe,quadro:(W,H)=>({l:8,r:W-8,t:8,b:H-8})});if(o)escolhe(o)}
/* abertura: três fotos que andam de lado; o que falta em cada uma, em tracejado, abre a história */
const cap=$('#abre'),cenas=$$('.cena-r'),abas=$$('#abas [data-i]'),pausa=$('#pausa'),TEMPO=7000;

let vez=0,andando=!matchMedia('(prefers-reduced-motion:reduce)').matches,relogio=null;
const contando=()=>cap.classList.contains('contando');
const conto=(v,foco)=>{const c=cenas[vez],b=c.querySelector('.falta-b');cap.classList.toggle('contando',v);b.setAttribute('aria-expanded',v);
 $('#fala-abre').innerHTML=v?$(`template[data-k="${c.id.slice(5)}"]`).innerHTML:'';$('#fala-abre').hidden=!v;$('#fala-0').hidden=v;if(v)para();else if(foco)b.focus()};
function cena(i){if(contando())conto(false);vez=(i+cenas.length)%cenas.length;$("#trilho").style.transform=`translateX(${-100*vez}%)`;
 cenas.forEach((c,n)=>{c.inert=n!==vez;c.classList.toggle("vez",n===vez)});abas.forEach((b,n)=>n===vez?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));$('#cred-capa').innerHTML=cenas[vez].dataset.cred;marca()}
/* o relógio só corre com a capa na tela e a aba aberta */
function marca(){clearTimeout(relogio);cap.classList.toggle('andando',andando);pausa.setAttribute('aria-label',andando?'Pausar as cenas':'Rodar as cenas');if(andando&&naTela&&!document.hidden)relogio=setTimeout(()=>cena(vez+1),TEMPO)}
function para(){andando=false;marca()}
let naTela=true;new IntersectionObserver(([e])=>{naTela=e.isIntersecting;cap.classList.toggle('fora',!naTela);marca()},{threshold:.25}).observe(cap);document.addEventListener('visibilitychange',marca);
$('#trilho').onclick=e=>{if(e.target.closest('.falta-b'))conto(!contando())};
$('#fala-abre').onclick=e=>{if(e.target.closest('#volta-rua'))conto(false,true)};
$('#abas').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b===pausa){andando=!andando;if(andando&&contando())conto(false);cena(vez)}else{para();cena(+b.dataset.i)}};
cap.addEventListener('keydown',e=>{if(e.key==='Escape'&&contando())conto(false,true)});
/* no toque, arrasta pro lado */
{let x=null,y=0;cap.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});cap.addEventListener('touchend',e=>{if(x===null)return;const d=e.changedTouches[0].clientX-x,v=e.changedTouches[0].clientY-y;x=null;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(v)*1.6){para();cena(vez+(d<0?1:-1))}},{passive:true})}
cena(0);

/* participar */
const form=$('#form'),campo=n=>form.elements[n];
const REGRA={bairro:v=>v?'':'Diz o bairro.',rua:v=>v?'':'Diz a rua ou um ponto de referência.',descricao:v=>v.length>=15?'':'Conta um pouco mais: o que aconteceu ali?',contato:v=>!v||/^\S+@\S+\.\S+$/.test(v)||v.replace(/\D/g,'').length>=10?'':'Põe um e-mail ou telefone com DDD, ou deixa em branco.'};
const checa=n=>{const m=REGRA[n](campo(n).value.trim());$('#e-'+n).textContent=m;campo(n).setAttribute('aria-invalid',!!m);return!m};
for(const n in REGRA){campo(n).addEventListener('input',()=>{if($('#e-'+n).textContent)checa(n)})}
form.addEventListener('submit',e=>{e.preventDefault();const ruim=Object.keys(REGRA).filter(n=>!checa(n));if(ruim.length)return campo(ruim[0]).focus();
 const linhas=[['bairro','Bairro'],['rua','Rua ou referência'],['descricao','O que aconteceu'],['contato','Contato']].map(([n,t])=>[t,campo(n).value.trim()]).filter(x=>x[1]).map(x=>x.join(': ')).join('\n\n');
 const link='mailto:contato@eguama.com.br?subject='+encodeURIComponent('Pauta: '+campo('bairro').value.trim())+'&body='+encodeURIComponent(linhas),r=$('#recibo');
 r.innerHTML='<h2>Falta só enviar.</h2><p>Teu e-mail deve abrir com o texto pronto. Não abriu? <a>Tenta de novo</a> ou copia daqui e manda pra contato@eguama.com.br:</p><p class="copia"></p>';r.querySelector('a').href=link;r.querySelector('.copia').textContent=linhas;r.querySelector('.copia').style.whiteSpace='pre-line';location.href=link;r.focus()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-bairro]');if(a&&form.hidden===false)campo('bairro').value=a.dataset.bairro});
/* rotas: #inicio, #pauta-<id>, #bairro-<id>, #conecta-<id> */
const TIT={'de-olho':'De olho',promessas:'Prometeu, tá anotado',explorar:'Explorar São Luís',pautas:'Pautas',bairros:'Meu Bairro',conecta:'Conecta',participar:'Mandar uma pauta',videos:'Égua TV',empresa:'Pra tua empresa',loja:'Loja','quem-somos':'Quem somos',correcoes:'Correções',privacidade:'Privacidade',anuncie:'Anuncie'};
const rolagem={};let atual=null;
function rota(primeira){let h=location.hash.slice(1);h={mandar:'participar',canal:'videos',fiscaliza:'de-olho','faz-a-conta':'pauta-orcamento-2027',conheca:'quem-somos'}[h]||h;const frente=(h.match(/^empresa-(studio|inteligencia|midia|conecta)$/)||[])[1]||'studio';if(h.startsWith('empresa-'))h='empresa';if(h==='conteudo')return;const[,g,id]=h.match(/^(pauta|bairro|conecta|explorar)-(.+)$/)||[];let v='inicio',t='',o;
 if(g==='pauta'&&(o=pauta(id))){v='pauta';abrePauta(o);t=o.titulo}
 else if(g==='bairro'&&(o=lugar(id))){v='bairro';abreBairro(o);t=o.nome}
 else if(g==='explorar'&&(o=lugar(id))){v='explorar';t='Explorar São Luís'}
 else if(g==='conecta'){v='conecta';t='Conecta'}
 else if(TIT[h]){v=h;t=TIT[h]}
 if(atual)rolagem[atual]=scrollY;
 $$('.view').forEach(e=>e.hidden=e.id!=='v-'+v);document.body.classList.toggle('na-capa',v==='inicio');
 document.title=t?t+' | ÉGUA!':'ÉGUA! São Luís além das manchetes';
 const dona={pauta:'pautas',bairro:'bairros'}[v]||v;$$('.topo nav a,.barra a').forEach(a=>a.getAttribute('href')==='#'+dona?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(v==='conecta'){filtro($('#f-conecta'),'Tô procurando',[['Tudo','qualquer coisa boa'],['Vaga','vaga'],['Curso','curso'],['Evento','evento']],conecta);conecta('Tudo')}
 if(v==='empresa'){filtro($('#f-empresa'),'Eu quero',Object.entries(FRENTES).map(([k,f])=>[k,f.quero]),servicos);$('#s-f-empresa').value=frente;servicos(frente);$('#quero-raio').href=escrever('Quero o Raio-X do meu negócio','Meu nome:\nMeu negócio:\n@ do Insta:\n')}
 if(v==='promessas'){filtro($('#f-promessas'),'Me mostra',[['tudo','tudo que tem data'],['nao','o que passou do prazo'],['vem','o que ainda dá tempo'],['ok','o que já entregaram'],['Saúde','saúde'],['Educação','escola e creche'],['Obras','obra'],['Esporte','esporte']],promessas);promessas('tudo')}
 if(v==='pautas'){filtro($('#f-pautas'),'Me mostra',[['Todas','todas as pautas'],...SERIES.filter(x=>PAUTAS.some(p=>p.serie===x)).map(x=>[x,x])],pautas);pautas('Todas')}
 atual=h||'inicio';
 if(v==='explorar')abreCena(g==='explorar'?o:null)
 scrollTo(0,v==='inicio'&&!primeira?rolagem[atual]||0:0);
 const alvo=g==='conecta'&&document.getElementById('op-'+id);
 if(alvo){alvo.open=true;alvo.scrollIntoView({block:'center'});alvo.querySelector('summary').focus({preventScroll:true})}
 else if(!primeira&&v!=='inicio')$(`#v-${v} h1`)?.focus({preventScroll:true})}
history.scrollRestoration='manual';
$('#pular').onclick=e=>{e.preventDefault();$('#conteudo').focus()};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute('href')==='#'+(location.hash.slice(1)||'inicio'))scrollTo(0,0)});
addEventListener('hashchange',()=>rota());rota(true);
new IntersectionObserver(([e])=>document.body.classList.toggle('no-alto',e.isIntersecting),{rootMargin:'-80px 0px 0px'}).observe($('#abre'));

/* botões: a cor nasce onde o dedo ou o mouse encosta */
{const acha=e=>e.target.closest?.('.bt,.rede,.tela'),marcaPonto=e=>{const b=acha(e);if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')};
 document.addEventListener('pointerover',marcaPonto,{passive:true});
 document.addEventListener('pointerdown',e=>{marcaPonto(e);const b=acha(e);if(b&&e.pointerType==='touch'){b.classList.add('toque');navigator.vibrate?.(8)}},{passive:true});
 for(const t of ['pointerup','pointercancel'])document.addEventListener(t,()=>$$('.toque').forEach(b=>setTimeout(()=>b.classList.remove('toque'),260)),{passive:true})}
