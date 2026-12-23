/* Placar da Câmara. Os dados ficam em vereadores.js e folha.js; aqui só a tela. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const semAcento=t=>(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const num=n=>n.toLocaleString('pt-BR'),reais=n=>Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const PAGINA='https://eguama.com.br/fiscaliza/';
$$('[data-m]').forEach(e=>e.innerHTML=MARCA[e.dataset.m]);

/* ---------- situação de cada vereador ---------- */
const quando=v=>v.chamadoEm||'21/12/2026';
const SIT={
 responded:{curto:'Respondeu',linha:v=>`Respondeu em ${v.respostaEm}. A resposta está na íntegra.`,nota:()=>'A ÉGUA! enviou a pergunta em 21 de dezembro de 2026 e a vereadora respondeu em 22 de dezembro de 2026. A resposta está publicada na íntegra, sem corte e sem edição.',texto:()=>'foi a primeira a responder à ÉGUA!, em 22/12/2026, e a resposta está publicada na íntegra'},
 called:{curto:'Falta responder',linha:v=>`Recebeu a mensagem em ${quando(v)} e ainda não respondeu.`,nota:v=>`A ÉGUA! enviou a pergunta em ${quando(v)} e, até esta atualização, nenhuma resposta foi registrada. Se responder, a resposta será publicada na íntegra, sem corte.`,texto:v=>`recebeu a mensagem da ÉGUA! em ${quando(v)} e ainda não respondeu`},
 blocked:{curto:'O Instagram bloqueou',linha:()=>'A mensagem não chegou: a conta não aceita novas solicitações de contato.',nota:()=>'A ÉGUA! tentou chamar em 21 de dezembro de 2026, mas o Instagram bloqueou a mensagem porque a conta não aceita novas solicitações de contato. Por isso não entra como chamado: a pergunta não chegou. A ÉGUA! vai tentar por outro canal público.',texto:()=>'teve a mensagem da ÉGUA! bloqueada pelo Instagram em 21/12/2026'},
 pending:{curto:'Falta chamar',linha:()=>'Ainda não recebeu a mensagem. Falta o limite diário do Instagram liberar.',nota:()=>'A mensagem ainda não foi enviada porque o Instagram atingiu o limite diário de mensagens da @egua.ma. A pergunta será enviada assim que o limite liberar, e a situação muda aqui.',texto:()=>'ainda não recebeu a mensagem da ÉGUA! e entra na próxima rodada'}};
const ORDEM=['responded','called','blocked','pending'],acha=slug=>VEREADORES.find(v=>v.slug===slug);
const marca=s=>`<svg viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true"><path d="M9 3H38L31 97H2Z"/>${s==='blocked'?'<path d="M31 97L9 3"/>':''}</svg>`;
$$('.leg i').forEach(i=>i.innerHTML=marca(i.className.slice(2)));

/* ---------- as 31 cadeiras ---------- */
const fila=ORDEM.flatMap(s=>VEREADORES.filter(v=>v.status===s));
$('#cadeiras').innerHTML=fila.map(v=>`<li class="c-${v.status}"><button type="button" data-abre="${v.slug}" aria-label="${esc(v.nome)}, ${esc(v.partido)}. ${SIT[v.status].curto}">${marca(v.status)}</button></li>`).join('');
const mostra=v=>{$('#quem').innerHTML=`<b>${esc(v.nome)}, ${esc(v.partido)}</b>${esc(SIT[v.status].linha(v))}`;$$('#cadeiras button').forEach(b=>b.classList.toggle('vez',b.dataset.abre===v.slug))};
for(const q of['pointerover','focusin'])$('#cadeiras').addEventListener(q,e=>{const b=e.target.closest('button');if(b)mostra(acha(b.dataset.abre))});
mostra(fila[0]);

/* ---------- lista dos vereadores ---------- */
function gente(){const f=$('#v-filtro').value,q=semAcento($('#v-busca').value.trim());
 const l=VEREADORES.filter(v=>(f==='all'||v.status===f)&&semAcento([v.nome,v.nomeCompleto,v.partido,v.instagram].join(' ')).includes(q));
 $('#v-count').textContent=l.length+' de 31 vereadores';
 $('#gente').innerHTML=l.map(v=>`<li><button type="button" data-abre="${v.slug}"><span class="im"><img src="${v.foto}" alt="" width="400" height="533" loading="lazy"></span><b>${esc(v.nome)}</b><span class="p">${esc(v.partido)}. ${num(v.votos2024)} votos em 2024</span><span class="st ${v.status}">${SIT[v.status].curto}</span></button></li>`).join('')||'<li class="nada" style="grid-column:1/-1"><b>Ninguém com esse nome.</b>Tenta outro nome ou volta pra "todos os 31".</li>'}
$('#v-filtro').onchange=gente;$('#v-busca').oninput=gente;gente();

/* ---------- mandar e copiar ---------- */
let relogio;const avisa=t=>{const e=$('#toast');(ficha.open?ficha:document.body).append(e);e.textContent=t;clearTimeout(relogio);relogio=setTimeout(()=>e.textContent='',3200)};
async function copia(t,msg){try{await navigator.clipboard.writeText(t);avisa(msg)}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';(ficha.open?ficha:document.body).append(a);a.select();const ok=document.execCommand('copy');a.remove();avisa(ok?msg:'Não deu pra copiar aqui.')}}
const elo=v=>PAGINA+(v?'#vereador='+v.slug:'');
const texto=v=>v?`ÉGUA! Fiscaliza: ${v.nome} (${v.partido}) ${SIT[v.status].texto(v)}.`:'ÉGUA! Fiscaliza: 31 vereadores de São Luís, 26 tentativas de contato, 1 resposta (Concita Pinto) e 5 por chamar. Quem responder, a gente publica na íntegra. Quem ficar em silêncio, a gente também mostra.';
const manda=v=>navigator.share?navigator.share({text:texto(v),url:elo(v)}).catch(()=>{}):copia(texto(v)+' '+elo(v),'Texto copiado, com o link.');
$('#manda-placar').onclick=()=>manda();

/* ---------- ficha ---------- */
const ficha=$('#ficha'),linhas=l=>`<dl class="li">${l.filter(Boolean).map(([k,v,n])=>`<div><dt>${k}</dt><dd>${v}${n?`<small>${n}</small>`:''}</dd></div>`).join('')}</dl>`;
const link=(h,t)=>`<a href="${esc(h)}" target="_blank" rel="noopener">${esc(t)}</a>`;
const NOTA_EMAIL={generico_camara:'E-mail geral da Câmara. Sem e-mail individual localizado no perfil oficial.',individual_documento_publico:'E-mail em documento público da Câmara.'};
function abre(slug){const v=acha(slug);if(!v)return;
 $('#folha-ficha').innerHTML=`<div class="fx"><button class="lk" type="button" id="fecha">Fechar</button></div>
 <div class="f-cab"><img src="${v.foto}" alt="Foto oficial de ${esc(v.nome)}"><div><h2 id="ficha-nome">${esc(v.nome)}</h2><p>${esc(v.partido)}. ${num(v.votos2024)} votos em 2024</p><span class="st ${v.status}">${SIT[v.status].curto}</span></div></div>
 <p class="f-nota">${esc(SIT[v.status].nota(v))}</p>
 ${v.resposta?`<div class="resp"><h3>A resposta, na íntegra</h3><blockquote>${v.resposta.map(p=>`<p>${esc(p)}</p>`).join('')}</blockquote><p class="ab"><b>Pergunta que continua aberta:</b> no gabinete da vereadora, quem trabalha, em qual cargo, com qual lotação e com qual entrega para a população? A ÉGUA! segue aguardando a lista.</p></div>`:''}
 <div class="f-ac"><button class="bt" type="button" id="f-manda">Mandar esta ficha</button><button class="bt vazio" type="button" id="f-link">Copiar o link</button></div>
 <h3>Dados públicos</h3>${linhas([v.nomeCompleto&&['Nome completo',esc(v.nomeCompleto)],['Votos em 2024',num(v.votos2024),'Notícia oficial da posse, Câmara de São Luís.'],['Na Câmara',v.reeleito?'Reeleição em 2024':'Primeiro mandato a partir de 2025','Legislatura de 2025 a 2028.'],v.mesa&&['Mesa Diretora',esc(v.mesa),'Segundo a notícia oficial da posse.']])}
 <h3>Contatos públicos</h3>${linhas([['Instagram',link(v.instagramUrl,v.instagram)],['E-mail',`<a href="mailto:${esc(v.email)}">${esc(v.email)}</a>`,NOTA_EMAIL[v.emailTipo]||'E-mail público do perfil oficial.'],v.whatsapp&&['WhatsApp',esc(v.whatsapp),'Divulgado publicamente pelo próprio vereador.'],['Telefone da Câmara',esc(v.telefoneCamara),'Número geral publicado pela Câmara.'],['Endereço da Câmara','Rua da Estrela, nº 257, Centro','CEP 65010-200, São Luís, MA.'],['Fonte oficial',link(v.fonte,'Perfil na Câmara de São Luís')]])}
 <h3>Fiscalização</h3>${linhas([['Projetos e proposições',link(v.fonte,'Ver no perfil oficial')],...['Presença nas sessões','Votos importantes','Gastos e verba','Patrimônio declarado'].map(t=>[t,'<span class="em">Em levantamento</span>'])])}`;
 $('#folha-ficha').querySelectorAll('.em').forEach(e=>e.style.display='inline-block');
 $('#fecha').onclick=()=>ficha.close();$('#f-manda').onclick=()=>manda(v);$('#f-link').onclick=()=>copia(elo(v),'Link copiado.');
 if(!ficha.open)ficha.showModal();ficha.scrollTop=0;history.replaceState(null,'','#vereador='+v.slug)}
ficha.onclick=e=>{if(e.target===ficha)ficha.close()};
ficha.onclose=()=>{document.body.append($('#toast'));history.replaceState(null,'',location.pathname+location.search)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-abre]');if(b)abre(b.dataset.abre)});
const doLink=()=>{const m=location.hash.match(/vereador=([a-z0-9-]+)/);if(m)abre(m[1])};addEventListener('hashchange',doLink);

/* ---------- quem recebeu ---------- */
{const POR=innerWidth<900?8:20;let vistos=POR,so=false,atuais=[];
 const c={busca:$('#folha-busca'),faixa:$('#f-faixa'),ano:$('#f-ano'),tipo:$('#f-tipo'),aut:$('#f-autoridade'),portal:$('#f-portal'),ordem:$('#f-ordem')},atalho=$('#f-atalho');
 FOLHA_TIPOS.forEach((t,i)=>c.tipo.add(new Option(t[1],i)));FOLHA_AUTORIDADES.forEach((a,i)=>c.aut.add(new Option(a,i)));
 const indice=FOLHA.map(r=>semAcento([r[0],r[7],r[8]].join(' ')));
 const filtra=()=>{const p=semAcento(c.busca.value.trim()).split(/\s+/).filter(Boolean),[de,ate]=c.faixa.value.split('-').map(x=>x?+x:null),P={sim:1,nao:0,sem:-1}[c.portal.value];
  const l=FOLHA.filter((r,i)=>!(so&&r[5]===-1)&&(c.tipo.value===''||r[5]===+c.tipo.value)&&(c.aut.value===''||r[6]===+c.aut.value)&&(de==null||r[1]>=de)&&(ate==null||r[1]<ate)&&!(c.ano.value==='2025'&&r[2]===null)&&!(c.ano.value==='2026'&&r[3]===null)&&!(c.ano.value==='ambos'&&(r[2]===null||r[3]===null))&&(P===undefined||r[4]===P)&&p.every(t=>indice[i].includes(t)));
  return l.sort(c.ordem.value==='menor'?(a,b)=>a[1]-b[1]:c.ordem.value==='nome'?(a,b)=>a[0].localeCompare(b[0],'pt-BR'):(a,b)=>b[1]-a[1])};
 const relacao=r=>{if(r[5]===-1)return'';const t=FOLHA_TIPOS[r[5]];return r[6]!==-1?(t[2]?t[2]+' ':'')+FOLHA_AUTORIDADES[r[6]]:t[3]};
 const portal=r=>r[8]?'Cargo na Câmara: '+r[8]:r[4]===0?'Não aparece no Portal da Transparência':r[4]===1?'Aparece no Portal da Transparência':r[3]===null?'Sem cruzamento com o Portal: não recebeu em 2026':'Sem cruzamento com o Portal para este nome';
 const valor=x=>x==null?'sem registro':reais(x);
 const desenha=()=>{atuais=filtra();const n=atuais.length,l=atuais.slice(0,vistos);
  $('#folha-count').innerHTML=n?`<b>${num(n)}</b> ${n===1?'nome':'nomes'}${n>l.length?`, mostrando ${num(l.length)}`:''}`:'Nenhum nome na lista parcial';
  $('#folha-limpar').hidden=!(Object.entries(c).some(([k,e])=>k==='ordem'?e.value!=='maior':e.value.trim())||so);
  $('#folha-lista').innerHTML=l.map((r,i)=>`<li><div><h3>${esc(r[0])}</h3>${r[7]?`<p class="o">${esc(r[7])}</p>`:''}${relacao(r)?`<p class="o"><b>${esc(relacao(r))}</b></p>`:''}<p class="o">${esc(portal(r))}</p>${r[9]?`<p class="o">${esc(r[9])}</p>`:''}</div><div class="v"><strong>${reais(r[1])}</strong><span>2025: ${valor(r[2])}</span><span>2026: ${valor(r[3])}</span></div><div class="a"><button type="button" data-copia="${i}">Copiar texto</button><a href="mailto:contato@eguama.com.br?subject=${encodeURIComponent('Correção no Placar: '+r[0])}">Pedir correção</a></div></li>`).join('')||'<li class="nada"><div><b>Nenhum nome encontrado.</b>Tenta só o primeiro nome ou um sobrenome. A lista é parcial: a ausência de um nome não prova que não houve pagamento.</div></li>';
  const m=$('#folha-mais');m.hidden=n<=vistos;m.textContent=`Mostrar mais ${num(Math.min(POR,n-vistos))}`};
 const zera=()=>{Object.entries(c).forEach(([k,e])=>e.value=k==='ordem'?'maior':'');so=false;vistos=POR};
 atalho.onchange=()=>{const a=atalho.value;zera();so=a==='identificados';if(a==='jornalistas')c.tipo.value=FOLHA_TIPOS.findIndex(t=>t[0]==='jornalista');if(a==='fora-portal')c.portal.value='nao';desenha()};
 Object.values(c).forEach(e=>e.addEventListener('input',()=>{vistos=POR;desenha()}));
 $('#folha-mais').onclick=()=>{const de=vistos;vistos+=POR;desenha();$('#folha-lista').children[de]?.querySelector('button')?.focus({preventScroll:true})};
 $('#folha-limpar').onclick=()=>{zera();atalho.value='todos';desenha();c.busca.focus()};
 $('#folha-lista').onclick=e=>{const b=e.target.closest('[data-copia]');if(!b)return;const r=atuais[b.dataset.copia];copia(`ÉGUA! Fiscaliza: ${r[0]} consta na relação de pagamentos da Câmara de São Luís com ${reais(r[1])} somados em 2025 e 2026, segundo documentos bancários anexados a uma ação popular. Constar não indica irregularidade e a natureza do pagamento não é informada. ${PAGINA}`,'Texto copiado.')};
 desenha()}
doLink();
