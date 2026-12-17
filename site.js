/* ÉGUA! — base comum de todas as páginas.
   Cabeçalho, menu do celular, rodapé, dados editáveis (data/*.json),
   envio pelo WhatsApp, compartilhar, copiar link, datas e busca.
   Nada de senha ou token aqui: este arquivo é público. */
(() => {
const E = window.EGUA = {};
const cache = {};
E.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
E.$ = (s, r=document) => r.querySelector(s);
E.$$ = (s, r=document) => [...r.querySelectorAll(s)];

/* ---------- dados ---------- */
E.dados = nome => cache[nome] ||= fetch(`data/${nome}.json`, {cache:'no-cache'})
  .then(r => { if(!r.ok) throw new Error(nome); return r.json(); });
E.itens = nome => E.dados(nome).then(d => Array.isArray(d) ? d : (d.itens || []));
E.cfg = () => E.dados('config').catch(() => ({}));

/* ---------- versão: se o navegador guardou uma página velha, recarrega uma vez ---------- */
(() => {
  const m = document.querySelector('meta[name="egua-v"]'); if(!m) return;
  fetch('/versao.txt', {cache:'no-store'}).then(r => r.ok ? r.text() : '').then(v => {
    v = v.trim(); if(!v || v === m.content) return;
    const k = 'egua-v-' + v; if(sessionStorage.getItem(k)) return;
    sessionStorage.setItem(k, '1'); location.reload();
  }).catch(() => {});
})();

/* ---------- datas ---------- */
const MES = ['jan.','fev.','mar.','abr.','mai.','jun.','jul.','ago.','set.','out.','nov.','dez.'];
E.data = iso => { if(!iso) return ''; const [a,m,d] = iso.split('-').map(Number); return `${d} ${MES[m-1]} ${a}`; };

/* ---------- slug da página ---------- */
E.slug = () => window.EGUA_SLUG || decodeURIComponent(location.hash.slice(1));

/* ---------- avisos ---------- */
E.aviso = txt => {
  let t = E.$('#toast');
  if(!t){ t = document.createElement('div'); t.id='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.textContent = txt; t.classList.add('on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600);
};

/* ---------- copiar ---------- */
E.copiar = async txt => {
  try { await navigator.clipboard.writeText(txt); E.aviso('Copiado.'); return true; }
  catch {
    const a = document.createElement('textarea'); a.value = txt; a.style.cssText='position:fixed;opacity:0';
    document.body.appendChild(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    a.remove(); E.aviso(ok ? 'Copiado.' : 'Não deu pra copiar. Selecione o texto e copie.'); return ok;
  }
};

/* ---------- endereço público de uma página ---------- */
E.url = async (pagina) => {
  const c = await E.cfg();
  const base = (c.dominio || '').replace(/\/$/, '');
  return base ? `${base}/${pagina || ''}` : location.href;
};

/* ---------- WhatsApp ---------- */
const soDig = s => String(s||'').replace(/\D/g,'');
E.zap = (numero, texto) => {
  const n = soDig(numero); if(!n) return '';
  const tel = n.length <= 11 ? '55' + n : n;
  return `https://wa.me/${tel}?text=${encodeURIComponent(texto)}`;
};
/* Abre a conversa com a redação ou o comercial.
   Se o número ainda não foi configurado, mostra a mensagem pronta
   e diz isso com todas as letras: nada é enviado de mentira. */
E.enviar = async (destino, texto) => {
  const c = await E.cfg();
  const link = E.zap(c[destino === 'comercial' ? 'whatsapp_comercial' : 'whatsapp_redacao'], texto);
  if(link){ const a = document.createElement('a'); a.href = link; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); return true; }
  E.pendente(destino, texto); return false;
};
E.pendente = (destino, texto) => {
  let d = E.$('#pend');
  if(!d){
    d = document.createElement('dialog'); d.id = 'pend'; d.className = 'caixa'; document.body.appendChild(d);
    d.addEventListener('click', e => { if(e.target === d) d.close(); });
  }
  d.innerHTML = `<h2>Ainda não tá ligado</h2>
    <p>O número de WhatsApp ${destino === 'comercial' ? 'do comercial' : 'da redação'} entra no lançamento. Por enquanto, nada foi enviado.</p>
    <p class="mut">Esta é a mensagem que vai sair pronta:</p>
    <pre></pre>
    <div class="acoes"><button class="btn" data-c>Copiar mensagem</button><button class="btn o" data-x>Fechar</button></div>`;
  E.$('pre', d).textContent = texto;
  E.$('[data-c]', d).onclick = () => E.copiar(texto);
  E.$('[data-x]', d).onclick = () => d.close();
  d.showModal();
};

/* ---------- compartilhar ---------- */
/* Monta: WhatsApp + copiar link. pagina = 'materia.html#slug' */
E.compartilhar = (el, pagina, titulo) => {
  el.classList.add('share');
  el.innerHTML = `<span>Compartilhar</span><a class="sh zap" target="_blank" rel="noopener">WhatsApp</a><button class="sh" type="button">Copiar link</button>`;
  E.url(pagina).then(u => {
    E.$('.zap', el).href = `https://wa.me/?text=${encodeURIComponent(titulo + ' ' + u)}`;
    E.$('button', el).onclick = () => E.copiar(u);
  });
};

/* ---------- origem do visitante (primeiro contato), pra saber de onde vem cada pedido ---------- */
E.origem = () => {
  try {
    const k = 'egua-origem', q = new URLSearchParams(location.search);
    let o = JSON.parse(localStorage.getItem(k) || 'null');
    if(!o || q.get('utm_source')){
      const ref = document.referrer && !document.referrer.includes(location.host) ? new URL(document.referrer).hostname : '';
      o = {fonte: q.get('utm_source') || ref || 'direto', campanha: q.get('utm_campaign') || '', entrada: location.pathname, em: new Date().toISOString().slice(0,10)};
      localStorage.setItem(k, JSON.stringify(o));
    }
    return o;
  } catch(e){ return {fonte: 'desconhecida'}; }
};
E.origem();

/* ---------- formulário de Pra tua empresa: monta o pedido e manda pro WhatsApp comercial ou por e-mail ---------- */
E.formEmpresa = async (el, {servicos = [], escolhido = '', titulo = 'Pede pra gente', conecta = false} = {}) => {
  const c = await E.cfg();
  const opc = servicos.map(x => `<option value="${E.esc(x.slug)}"${x.slug === escolhido ? ' selected' : ''}>${E.esc(x.titulo)}${x.preco ? ' · ' + E.esc(x.preco) : ''}</option>`).join('');
  const INTER = ['Conexões entre empreendedores', 'Parcerias comerciais', 'Eventos empresariais', 'Rodadas de negócios', 'Oportunidades locais', 'Relacionamento entre empresas'];
  el.innerHTML = `<form class="form-envio" novalidate>
    <h3>${E.esc(titulo)}</h3>
    <div class="duas"><label class="campo">Nome<input name="Nome" required autocomplete="name"></label><label class="campo">Empresa<input name="Empresa" required autocomplete="organization"></label></div>
    <div class="duas"><label class="campo">Segmento<input name="Segmento" required placeholder="Ex.: lanchonete, salão, loja"></label><label class="campo">WhatsApp<input name="WhatsApp" type="tel" required inputmode="tel" autocomplete="tel" placeholder="(98) 9 0000-0000"></label></div>
    <label class="campo">E-mail<input name="E-mail" type="email" required autocomplete="email"></label>
    ${conecta ? `<fieldset class="campo inter"><legend>O que te interessa</legend>${INTER.map(t => `<label class="check"><input type="checkbox" name="Interesse" value="${t}"> ${t}</label>`).join('')}</fieldset>`
      : `<label class="campo">Serviço desejado<select name="Serviço desejado" required><option value="">Escolhe um</option>${opc}<option value="nao-sei">Não sei ainda, me ajuda a escolher</option></select></label>`}
    <label class="campo">${conecta ? 'O que tu procura' : 'Necessidade do negócio'}<textarea name="${conecta ? 'O que procura' : 'Necessidade do negócio'}" required placeholder="${conecta ? 'Parceiro, fornecedor, cliente, evento...' : 'O que tá pegando, pra quando tu precisa e o que já tem pronto.'}"></textarea></label>
    <div class="acoes-f"><button class="btn z big" type="button" data-w>Enviar pelo WhatsApp</button>${c.email_comercial ? '<button class="btn o big" type="button" data-e>Mandar por e-mail</button>' : ''}</div>
    <p class="mini" style="opacity:1;color:#5f5f5a;margin:0">Teus dados vão só pra conversa comercial. Não entram em lista de divulgação nem vão pra redação. <a href="institucional.html#privacidade">Privacidade</a></p>
  </form>`;
  const f = E.$('form', el);
  const monta = () => {
    const linhas = [], inter = [];
    for(const [k, v] of new FormData(f)){
      if(!v) continue;
      if(k === 'Interesse'){ inter.push(v); continue; }
      const sel = f.querySelector(`select[name="${k}"]`);
      linhas.push(`${k}: ${sel ? sel.selectedOptions[0].text : v}`);
    }
    if(inter.length) linhas.push('Interesse: ' + inter.join(', '));
    const o = E.origem();
    linhas.push('', `Página: ${location.pathname}`, `Origem: ${o.fonte}${o.campanha ? ' / ' + o.campanha : ''} (entrou por ${o.entrada} em ${o.em})`);
    return (conecta ? 'Égua! Quero entrar na lista da ÉGUA! Conecta.' : 'Égua! Pedido pelo Pra tua empresa.') + '\n\n' + linhas.join('\n');
  };
  E.$('[data-w]', f).onclick = () => { if(f.reportValidity()) E.enviar('comercial', monta()); };
  const em = E.$('[data-e]', f);
  if(em) em.onclick = () => { if(!f.reportValidity()) return;
    const assunto = conecta ? 'ÉGUA! Conecta: lista de interesse' : 'Pedido pelo site: ' + (f.querySelector('select')?.selectedOptions[0]?.text || '');
    location.href = `mailto:${c.email_comercial}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(monta())}`; };
  return f;
};

/* ---------- cabeçalho e rodapé ---------- */
const NAV = [
  ['index.html#falar','Agora'],
  ['index.html#leituras','Leituras'],
  ['index.html#manda','Tu viu?'],
  ['index.html#faz-a-conta','Faz a conta'],
  ['index.html#prometeu','Prometeu'],
  ['index.html#da-negocio','Dá negócio'],
  ['esporte/','Esporte'],
];
E.topo = () => {
  const h = E.$('#cab'); if(!h) return;
  const home = !!E.$('.banner');
  const nav = NAV.map(([u,t]) => `<a href="${home ? u.replace('index.html','') : u}"${!u.startsWith('index') && location.pathname.startsWith('/' + u) ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const aqui = pre => location.pathname.startsWith(pre) ? ' aria-current="page"' : '';
  h.innerHTML = `<div class="wrap">
    <a href="index.html" class="home" aria-label="ÉGUA! São Luís, página inicial"><img class="logo" src="img/marca.svg" alt="ÉGUA! São Luís" width="92" height="40"></a>
    <nav id="menu" aria-label="Seções">${nav}<a href="tv/" class="tv"${aqui('/tv')}>ÉGUA! TV</a><a href="pra-tua-empresa/" class="emp"${aqui('/pra-tua-empresa')}>Pra tua empresa</a><a href="loja/" class="store"${aqui('/loja')}>Loja Uçá</a><a href="busca.html" class="so-menu">Buscar no site</a><a href="contato.html#pauta" class="so-menu">Mandar uma pauta</a></nav>
    <a class="lupa" href="busca.html" aria-label="Buscar no site"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></a>
    <a class="btn z" href="${home ? '' : 'index.html'}#canal">Entrar no canal</a>
    <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu"><i></i><i></i><i></i></button>
  </div>`;
  const b = E.$('.burger', h);
  const fecha = () => { document.body.classList.remove('menu-on'); b.setAttribute('aria-expanded','false'); b.setAttribute('aria-label','Abrir menu'); };
  b.onclick = () => { const on = document.body.classList.toggle('menu-on'); b.setAttribute('aria-expanded', on); b.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu'); };
  E.$$('#menu a', h).forEach(a => a.addEventListener('click', fecha));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') fecha(); });
  if(home){
  }
};
E.rodape = async () => {
  const f = E.$('#rod'); if(!f) return;
  const c = await E.cfg();
  const canal = c.canal_whatsapp_url || 'index.html#canal';
  f.innerHTML = `<div class="faixa" aria-hidden="true"></div><div class="wrap">
    <div class="assin"><img src="img/marca.svg" alt="ÉGUA!" width="110" height="48"><p><b>ÉGUA! | SÃO LUÍS — MA</b><br>Mídia, inteligência e oportunidades.</p></div>
    <div class="cols">
      <div><h2>A ÉGUA!</h2><a href="institucional.html#quem-somos">Quem somos</a><a href="tv/">ÉGUA! TV</a><a href="institucional.html#linha-editorial">Linha editorial</a><a href="institucional.html#correcoes">Política de correções</a><a href="institucional.html#privacidade">Política de privacidade</a><a href="institucional.html#termos">Termos de uso</a></div>
      <div><h2>Participa</h2><a href="contato.html#pauta">Envie uma pauta</a><a href="index.html#mandar">Envie seu vídeo</a><a href="contato.html#redacao">Contato da redação</a></div>
      <div><h2>Loja Uçá</h2><a href="loja/">Vitrine</a><a href="loja/drop-001/">Drop 001 — Da Ilha</a><a href="loja/pedido/">Acompanhar pedido</a><a href="loja/politicas/">Entrega, troca e devolução</a></div>
      <div><h2>Pra tua empresa</h2><a href="pra-tua-empresa/studio/">ÉGUA! Studio</a><a href="pra-tua-empresa/inteligencia/">ÉGUA! Inteligência</a><a href="pra-tua-empresa/midia/">ÉGUA! Mídia</a><a href="pra-tua-empresa/conecta/">ÉGUA! Conecta</a><a href="contato.html#parceiro">Seja um parceiro</a><a href="contato.html#midia-kit">Solicitar mídia kit</a></div>
      <div><h2>Segue a gente</h2><a href="${E.esc(c.instagram_url || 'instagram.html')}" target="_blank" rel="noopener">Instagram ${E.esc(c.instagram_usuario || '')}</a><a href="${E.esc(canal)}">WhatsApp</a>${c.email_redacao ? `<a href="mailto:${E.esc(c.email_redacao)}">${E.esc(c.email_redacao)}</a>` : ''}<a href="busca.html">Buscar no site</a></div>
    </div>
    <div class="pe"><p class="mini">Conteúdo pago sempre vem identificado. Opinião vem marcada como opinião. Errou, a gente corrige em público.</p><p class="por-cris">por Cristino Filho</p></div>
  </div>`;
};

/* ---------- busca ---------- */
const norm = s => String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
E.indice = async () => {
  const [m, o, s, c] = await Promise.all(['materias','oportunidades','servicos','contas'].map(n => E.itens(n).catch(() => [])));
  return [
    ...m.map(x => ({tipo: x.editoria || 'Matéria', titulo: x.titulo, resumo: x.linha_fina, url: `materia/${x.slug}/`, txt: [x.titulo, x.linha_fina, x.categoria, ...(x.corpo||[])].join(' ')})),
    ...o.map(x => ({tipo: 'Rapaz, aqui dá negócio!', titulo: x.titulo, resumo: x.chamada, url: `oportunidade.html#${x.slug}`, txt: [x.titulo, x.chamada, x.problema, x.contexto, x.quem].join(' ')})),
    ...s.filter(x => x.ativo !== false).map(x => ({tipo: 'Pra tua empresa', titulo: x.titulo, resumo: x.chamada, url: `servico.html#${x.slug}`, txt: [x.titulo, x.chamada, x.descricao].join(' ')})),
    ...c.map(x => ({tipo: 'Faz a conta', titulo: x.titulo, resumo: x.conta, url: `conta/${x.slug}/`, txt: [x.titulo, x.origem, x.impacto, x.interpretacao].join(' ')})),
  ];
};
E.buscar = (idx, q) => {
  const termos = norm(q).split(/\s+/).filter(t => t.length > 1);
  if(!termos.length) return [];
  return idx.map(r => { const t = norm(r.titulo + ' ' + r.txt); const n = termos.filter(w => t.includes(w)).length; return {r, n, tit: termos.some(w => norm(r.titulo).includes(w))}; })
    .filter(x => x.n === termos.length).sort((a,b) => b.tit - a.tit).map(x => x.r);
};

/* ---------- texto corrido (## intertítulo, > citação) ---------- */
E.corpo = paras => (paras||[]).map(p =>
  p.startsWith('## ') ? `<h2>${E.esc(p.slice(3))}</h2>` :
  p.startsWith('> ') ? `<blockquote>${E.esc(p.slice(2))}</blockquote>` :
  `<p>${E.esc(p)}</p>`).join('');

/* ---------- medição (só liga se o ID estiver na configuração) ---------- */
E.medicao = async () => {
  const c = await E.cfg(); const id = c.ga4_id;
  if(!/^G-[A-Z0-9]+$/.test(id || '')) return;
  const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`; document.head.appendChild(s);
  window.dataLayer = window.dataLayer || []; window.gtag = function(){ dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', id, {anonymize_ip: true});
};

E.topo(); E.rodape(); E.medicao();
})();
