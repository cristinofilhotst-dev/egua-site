/* Um post só, dois lugares: o que entra aqui aparece no perfil @egua.ma e no site. */
window.EGUA_POSTS = [
  {id:"rapaz", az:"textura", logo:"sangra", tipo:"texto", fundo:"y", fixado:true, quadro:"Fixado",
   titulo:"Rapaz, alguém precisava falar disso!",
   legenda:"Égua, a festa tem cronograma. E o desenvolvimento, tem? Aqui a gente vai olhar pro Maranhão de outro jeito: com humor, opinião, conta na ponta do lápis e vontade de ver essa terra crescer."},
  {id:"comeco", az:"textura", logo:"marca", tipo:"texto", fundo:"k", fixado:true, quadro:"Fixado",
   titulo:"A notícia é só o começo",
   legenda:"A gente não quer te contar só o que aconteceu. Quer discutir por que aconteceu, quanto custou, o que poderia ser diferente e o que dá pra aprender. Se der bom, a gente conta também."},
  {id:"problema", az:"faixa", logo:"carimbo", tipo:"foto", img:"img/reviver.webp", fixado:true, quadro:"Fixado",
   titulo:"São Luís tem problema. E oportunidade.",
   legenda:"Em cada dificuldade tem uma pergunta. Em muita pergunta, uma ideia de solução ou de negócio. Quem já tá fazendo diferente? Tu viu alguma coisa interessante? Manda pra gente."},
  {id:"obra", az:"faixa", logo:"selo", tipo:"carrossel", fundo:"p", quadro:"Faz a conta",
   titulo:"Quanto custa fazer a mesma obra duas vezes?",
   legenda:"Asfaltaram. Dois meses depois, abriram de novo pra passar cano. Quem nunca viu isso no bairro? Passa pro lado que a gente explica o que tá por baixo da rua e quem deveria conversar antes.",
   slides:["Quanto custa fazer a mesma obra duas vezes?","Égua! A rua ganhou asfalto ou um serviço por assinatura?","Redes de água, esgoto, energia e telecomunicações passam sob a rua.","Sem compatibilização, pode haver retrabalho, desvios e custos extras.","Mapear redes, avaliar drenagem e sincronizar projetos e cronogramas.","Gestão de interferências e manutenção planejada: quem oferece essa competência?","Quanto custou recompor o pavimento? Pedir registros antes de atribuir responsabilidades.","Isso aconteceu no teu bairro? Manda a história, fotos e possíveis soluções."]},
  {id:"boi", az:"faixa", logo:"carimbo", tipo:"reel", img:"img/boi.webp", quadro:"Égua, que negócio!",
   titulo:"Quem costura o São João?",
   legenda:"Quando o boi entra na avenida, quantos meses de trabalho já passaram por essa roupa? Fomos na oficina perguntar. Spoiler: a festa começa bem antes do primeiro toque da matraca."},
  {id:"placa", az:"textura", logo:"marca", tipo:"texto", fundo:"p", quadro:"Prometeu, tá anotado",
   titulo:"Égua, a placa tem data. E a entrega?",
   legenda:"A gente anotou. Daqui a 30 dias a gente volta lá pra ver. Se ficar pronta, a gente mostra também."},
  {id:"reggae", az:"nenhum", logo:"carimbo", tipo:"foto", img:"img/reggae.webp", pb:true, quadro:"Na Ilha",
   titulo:"Quanto gira o reggae na Ilha?",
   legenda:"Radiola não se monta sozinha. Tem quem carrega, quem opera o som, quem vende na porta. Quanto roda numa noite dessas? Se tu trabalha nisso, chama a gente no direct."},
  {id:"mar", az:"textura", logo:"selo", tipo:"texto", fundo:"p", quadro:"Tem jeito",
   titulo:"O mar não cobra cachê. Só precisa de saneamento.",
   legenda:"Praia lotada é bom pra todo mundo. Praia imprópria pro banho, não é bom pra ninguém. Tem jeito? Tem. Custa quanto? Essa é a próxima conta."},
  {id:"dias", az:"nenhum", logo:"assina", tipo:"comentario", quadro:"Comentário",
   titulo:"E nos outros 341 dias?",
   legenda:"Égua! 24 dias de festa e mais de 720 apresentações. O Carnaval movimenta a economia, e quem vende na rua sabe disso melhor que ninguém. Agora, bora fazer a conta dos outros 341 dias?"},
  {id:"negocio", az:"nenhum", logo:"sangra", tipo:"texto", fundo:"k", quadro:"Égua, que negócio!",
   titulo:"Isso aqui dá negócio ou só dá conversa?",
   legenda:"Cinco ideias de negócio pro Centro Histórico. Algumas já existem, outras tão só esperando alguém. Qual tu abriria?"},
  {id:"certo", az:"nenhum", logo:"sangra", tipo:"texto", fundo:"y", quadro:"O Maranhão que dá certo",
   titulo:"Deu certo. O que dá pra aprender daqui?",
   legenda:"Nem tudo é reclamação. Quando funciona, a gente mostra e pergunta como fizeram."},
  {id:"tuviu", az:"textura", logo:"marca", tipo:"texto", fundo:"b", quadro:"Tu viu?",
   titulo:"Tu viu? Manda pra gente!",
   legenda:"Viu uma situação engraçada, um problema, uma boa ideia ou um negócio diferente? Se for seguro, grava de 15 a 30 segundos e manda bairro, data e contexto."}
];

/* Ordem do feed, do mais novo pro mais antigo: alterna foto, texto e carrossel */
window.EGUA_ORDEM = ["boi","placa","obra","negocio","reggae","mar","dias","certo","tuviu"];
window.EGUA_FEED = () => EGUA_ORDEM.map(id=>EGUA_POSTS.find(p=>p.id===id));

/* Cinco composições do logo, pra o feed não repetir:
   selo    = selo amarelo pequeno no canto
   marca   = só a palavra ÉGUA!, sem papel, no pé do post
   sangra  = ÉGUA! gigante saindo pela borda, título em cima
   carimbo = selo inclinado colado entre a foto e o texto
   assina  = sem logo, só a assinatura em texto */
window.EGUA_TILE = function(p){
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const tag = p.fixado ? 'Fixado' : p.tipo==="reel" ? '▶ Reel' : p.tipo==="carrossel" ? (p._n||1)+' / '+(p.slides||[]).length : '';
  const foto = p.tipo==="foto"||p.tipo==="reel";
  const fundo = p.tipo==="comentario" ? 'p t-com' : foto ? 'foto' : (p.fundo||'p');
  const escuro = /^(k|b)$/.test(p.fundo) && !foto;
  const lg = p.logo || 'selo';
  const marca = `<img class="mk" src="img/${escuro?'marca-amarela':'marca'}.svg" alt="">`;
  const topo = `<div class="tt">${lg==='selo'?'<img src="img/selo.svg" alt="">':'<i></i>'}<span>${tag}</span></div>`;
  const q = `<span class="tq">${esc(p.quadro)}</span>`;
  const tit = `<b>${p.tipo==="comentario"?'“':''}${esc(p.titulo)}</b>`;
  const ass = lg==='assina' ? '<em class="as">ÉGUA! | São Luís</em>' : '';
  const corpo = foto
    ? `<div class="tf"><img src="${p.img}" alt=""${p.pb?' class="pb"':''}>${topo}</div><div class="tx">${q}${tit}</div>`
    : `${topo}<div class="tx">${q}${tit}${ass}</div>`;
  const extra = lg==='marca'||lg==='sangra' ? marca : lg==='carimbo' ? '<img class="cb" src="img/selo.svg" alt="">' : '';
  const a = p.az || 'faixa';
  let azh='';
  if(a==='faixa') azh='<i class="tz"></i>';
  else if(a==='textura') azh='<i class="tx2"></i>';
  return `<div class="tile t-${fundo} lg-${lg} az-${a}">${a==='textura'?azh:''}${corpo}${extra}${a==='faixa'&&lg!=='sangra'?azh:''}</div>`;
};

/* Abrir um post: mesma janela no site e no perfil */
window.EGUA_ABRIR = function(id){
  const p = EGUA_POSTS.find(x=>x.id===id); if(!p) return;
  let d = document.getElementById('post');
  if(!d){
    d=document.createElement('dialog'); d.id='post'; document.body.appendChild(d);
    d.addEventListener('click',e=>{if(e.target===d)d.close()});
  }
  const slides = p.slides || null; let k=0;
  const arte = ()=> slides ? EGUA_TILE({...p, titulo:slides[k], _n:k+1, fundo:k?'p':'y'}) : EGUA_TILE({...p, fixado:false});
  d.innerHTML = `<div class="dv"><div class="arte" id="arte"></div><div class="leg"><header><img src="img/selo.svg" alt=""><b>egua.ma</b><span>${p.quadro}</span></header><p id="legtxt"></p>${slides?'<div class="setas"><button id="sa" aria-label="Anterior">←</button><span id="sn"></span><button id="sp" aria-label="Próximo">→</button></div>':''}<button class="fechar" id="fx" aria-label="Fechar">×</button></div></div>`;
  d.querySelector('#legtxt').textContent = p.legenda;
  const pinta=()=>{d.querySelector('#arte').innerHTML=arte(); const n=d.querySelector('#sn'); if(n) n.textContent=(k+1)+' de '+slides.length};
  pinta();
  if(slides){d.querySelector('#sa').onclick=()=>{k=(k+slides.length-1)%slides.length;pinta()};d.querySelector('#sp').onclick=()=>{k=(k+1)%slides.length;pinta()}}
  if(window.EGUA_POST_EXTRA) window.EGUA_POST_EXTRA(d.querySelector('.leg'), p);
  d.querySelector('#fx').onclick=()=>d.close();
  d.showModal();
};

