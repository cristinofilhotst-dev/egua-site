/* UÇÁ Store (loja da ÉGUA!) — vitrine, coleção, produto, sacola, checkout, pedido e medidas.
   Tudo vem de data/loja.json (editável pelo painel). Nada de senha ou token aqui.
   Enquanto config.vendas_ativas for false, a sacola vira LISTA DE ESPERA: nada é cobrado,
   o pedido sai como mensagem pro WhatsApp comercial e a gente confirma preço e prazo. */
(() => {
const {esc, $, $$, enviar, aviso} = EGUA;
const raiz = $('#lj'); if(!raiz) return;
const PG = raiz.dataset.pg, SLUG = raiz.dataset.slug || '';
const CHAVE = 'egua-sacola', CHAVE_PED = 'egua-pedidos';

/* ---------- utilidades ---------- */
const brl = v => (typeof v === 'number' && isFinite(v)) ? v.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'}) : '';
const dig = s => String(s || '').replace(/\D/g, '');
const ler = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch(e) { return d; } };
const gravar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} };
const sacola = () => ler(CHAVE, []);
const salvaSacola = s => { gravar(CHAVE, s); contador(); };
const ROT = {'em-breve': 'Em breve', 'pre-venda': 'Pré-venda', 'a-venda': 'À venda', 'esgotado': 'Esgotou'};
let D = null;

const vende = p => D.config.vendas_ativas && (p.status === 'a-venda' || p.status === 'pre-venda') && typeof p.preco === 'number';
const esgotado = (p, tam) => {
  if(p.status === 'esgotado') return true;
  const t = p.estoque_tamanhos || [];
  if(t.length){
    const q = x => +(t.find(i => i.tamanho === x)?.quantidade ?? 1);
    return tam ? q(tam) <= 0 : t.every(i => +i.quantidade <= 0);
  }
  return typeof p.estoque === 'number' && p.estoque <= 0;
};
const preco = p => typeof p.preco === 'number'
  ? `${p.preco_antigo ? `<s>${brl(p.preco_antigo)}</s> ` : ''}${brl(p.preco)}`
  : 'Preço no lançamento';
const foto = p => p.cores?.[0]?.fotos?.[0] || 'img/loja/drop-001-mesa.webp';
const urlP = p => `loja/produto/${p.slug}/`;

/* ---------- contador da sacola no cabeçalho ---------- */
function contador(){
  const n = sacola().reduce((t, i) => t + i.qtd, 0);
  let a = $('#lj-sac');
  if(!a){
    const w = $('#cab .wrap'); if(!w) return;
    a = document.createElement('a'); a.id = 'lj-sac'; a.className = 'lj-sac'; a.href = 'loja/sacola/';
    w.insertBefore(a, $('.lupa', w));
  }
  a.setAttribute('aria-label', `Sacola, ${n} ${n === 1 ? 'item' : 'itens'}`);
  a.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>${n ? `<b>${n}</b>` : ''}`;
}

/* ---------- cartão de produto ---------- */
const cartao = p => `<a class="lj-card" href="${urlP(p)}">
  <span class="lj-foto"><img src="${esc(foto(p))}" alt="${esc(p.nome)}" loading="lazy" width="800" height="1000">
    <span class="lj-selo ${esc(p.status)}">${esc(ROT[p.status] || 'Em breve')}</span>
    ${p.mockup ? '<span class="lj-mock">Mockup</span>' : ''}</span>
  <span class="lj-cat">${esc(p.categoria)}</span>
  <b class="lj-nome">${esc(p.nome)}</b>
  <span class="lj-preco">${preco(p)}</span>
  ${p.cores?.length > 1 ? `<span class="lj-bolas">${p.cores.map(c => `<i style="background:${esc(c.hex)}" title="${esc(c.nome)}"></i>`).join('')}</span>` : ''}
</a>`;

function vitrine(lista, alvo, chipsAlvo){
  let cat = new URLSearchParams(location.search).get('categoria') || 'Tudo';
  const cats = ['Tudo', ...D.categorias.filter(c => lista.some(p => p.categoria === c))];
  if(!cats.includes(cat)) cat = 'Tudo';
  const pinta = () => {
    const l = lista.filter(p => cat === 'Tudo' || p.categoria === cat);
    alvo.innerHTML = l.map(cartao).join('') || '<p class="mut">Nada nessa categoria ainda.</p>';
    $$('.chip', chipsAlvo).forEach(c => c.setAttribute('aria-pressed', c.textContent === cat));
  };
  chipsAlvo.innerHTML = cats.map(c => `<button class="chip" type="button">${esc(c)}</button>`).join('');
  $$('.chip', chipsAlvo).forEach(c => c.onclick = () => {
    cat = c.textContent; pinta();
    const u = new URL(location); cat === 'Tudo' ? u.searchParams.delete('categoria') : u.searchParams.set('categoria', cat); history.replaceState(null, '', u);
  });
  pinta();
}

const faixaMock = () => D.itens.some(p => p.mockup) ? `<p class="lj-aviso"><b>Mockup conceitual.</b> As fotos mostram como as peças vão ficar. A peça física ainda não foi produzida nem fotografada, e pode ter diferença de cor e acabamento.</p>` : '';

/* ---------- páginas ---------- */
const P = {};

P.vitrine = () => {
  const c = D.campanha, col = D.colecoes[0];
  $('#lj-capa').innerHTML = `<div class="lj-capa-txt">
      <p class="lj-drop">${esc(col.nome)}</p>
      <p class="lj-marca" aria-hidden="true">${esc(D.marca?.nome || 'UÇÁ')}</p>
      <h1><span class="sr">${esc(D.marca?.nome || 'UÇÁ')}: </span>${esc(c.titulo)}</h1>
      <p class="lj-sub">${esc(c.subtitulo)}</p>
      <div class="lj-bts"><a class="btn y big" href="loja/${esc(col.slug)}/">${esc(c.botao)}</a><a class="lj-lnk" href="#vitrine">Ver todas as peças</a></div>
    </div>
    <figure class="lj-capa-foto"><img src="${esc(c.foto)}" alt="Duas pessoas numa rua de azulejos do Centro Histórico, de camiseta e boné do Drop 001." width="1122" height="1402" fetchpriority="high">${D.itens.some(p => p.mockup) ? '<figcaption>Mockup conceitual</figcaption>' : ''}</figure>`;
  $('#lj-frases').innerHTML = c.frases.map(([a, b]) => `<p><b>${esc(a)}</b> ${esc(b)}</p>`).join('');
  $('#lj-col').innerHTML = `<div class="lj-col-txt"><p class="lj-drop">Primeira coleção</p><h2>${esc(col.nome)}</h2><p class="lj-sub">${esc(col.linha)}</p><p>${esc(col.texto)}</p><a class="btn" href="loja/${esc(col.slug)}/">Ver o ${esc(col.nome.split(' — ')[0])}</a></div>
    <a class="lj-col-foto" href="loja/${esc(col.slug)}/"><img src="${esc(col.fotos[0])}" alt="As peças do ${esc(col.nome)} lado a lado." loading="lazy" width="1122" height="1402"></a>`;
  vitrine(D.itens, $('#lj-grade'), $('#lj-chips'));
  $('#lj-aviso').innerHTML = faixaMock();
};

P.colecao = () => {
  const col = D.colecoes.find(c => c.slug === SLUG) || D.colecoes[0];
  const itens = D.itens.filter(p => p.colecao === col.slug);
  $('#lj-col-cab').innerHTML = `<p class="trilha"><a href="loja/">Loja Uçá</a> / ${esc(col.nome)}</p>
    <p class="lj-drop">Coleção</p><h1>${esc(col.nome)}</h1><p class="lj-sub">${esc(col.linha)}</p><p class="lj-col-p">${esc(col.texto)}</p>`;
  $('#lj-col-fotos').innerHTML = col.fotos.map((f, i) => `<img src="${esc(f)}" alt="Foto ${i + 1} do ${esc(col.nome)}" loading="${i ? 'lazy' : 'eager'}" width="1122" height="1402">`).join('');
  vitrine(itens, $('#lj-grade'), $('#lj-chips'));
  $('#lj-aviso').innerHTML = faixaMock();
};

P.produto = () => {
  const p = D.itens.find(x => x.slug === SLUG);
  if(!p){ raiz.innerHTML = `<div class="wrap nf"><h1>Égua, essa peça não existe.</h1><a class="btn" href="loja/">Voltar pra loja</a></div>`; return; }
  const col = D.colecoes.find(c => c.slug === p.colecao);
  let cor = 0, tam = '', qtd = 1;
  const tems = p.tamanhos?.length > 0;
  const pinta = () => {
    const c = p.cores[cor] || {fotos: []};
    const fotos = c.fotos.length ? c.fotos : [foto(p)];
    const pode = vende(p), sem = esgotado(p, tam);
    raiz.innerHTML = `<div class="wrap lj-prod">
      <p class="trilha"><a href="loja/">Loja Uçá</a> / ${col ? `<a href="loja/${esc(col.slug)}/">${esc(col.nome)}</a> / ` : ''}${esc(p.nome)}</p>
      <div class="lj-prod-g">
        <div class="lj-galeria">
          <figure><img id="lj-fg" src="${esc(fotos[0])}" alt="${esc(p.nome)}, ${esc(c.nome || '')}" width="800" height="1000">${p.mockup ? '<figcaption>Mockup conceitual</figcaption>' : ''}</figure>
          ${fotos.length > 1 ? `<div class="lj-mini">${fotos.map((f, i) => `<button type="button" data-f="${esc(f)}" aria-label="Foto ${i + 1}"><img src="${esc(f)}" alt="" width="160" height="200"></button>`).join('')}</div>` : ''}
        </div>
        <div class="lj-info">
          <p class="lj-cat">${esc(p.categoria)} · <span class="lj-selo-t ${esc(p.status)}">${esc(ROT[p.status] || 'Em breve')}</span></p>
          <h1>${esc(p.nome)}</h1>
          <p class="lj-preco-g">${preco(p)}</p>
          <p class="lj-desc">${esc(p.descricao)}</p>
          <fieldset class="lj-opc"><legend>Cor: <b>${esc(c.nome || '')}</b></legend>
            <div class="lj-cores">${p.cores.map((k, i) => `<button type="button" class="lj-cor" data-c="${i}" aria-pressed="${i === cor}" aria-label="${esc(k.nome)}"><i style="background:${esc(k.hex)}"></i></button>`).join('')}</div></fieldset>
          <fieldset class="lj-opc"><legend>Tamanho${tam ? `: <b>${esc(tam)}</b>` : ''}</legend>
            ${tems ? `<div class="lj-tams">${p.tamanhos.map(t => `<button type="button" class="lj-tam" data-t="${esc(t)}" aria-pressed="${t === tam}" ${esgotado(p, t) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>`
                   : `<p class="mut lj-pq">${p.categoria === 'Camisetas' || p.categoria === 'Bonés' ? 'A grade de tamanhos entra quando o fornecedor fechar a modelagem. Entra na lista e conta o tamanho que tu usa.' : 'Tamanho único.'}</p>`}
            ${p.categoria === 'Camisetas' || p.categoria === 'Bonés' ? '<a class="lj-lnk2" href="loja/medidas/">Guia de medidas</a>' : ''}</fieldset>
          <div class="lj-compra">
            <label class="lj-qtd"><span class="sr">Quantidade</span><button type="button" data-q="-1" aria-label="Menos um">−</button><output>${qtd}</output><button type="button" data-q="1" aria-label="Mais um">+</button></label>
            <button class="btn ${pode ? 'y' : ''} big" type="button" id="lj-add" ${sem ? 'disabled' : ''}>${sem ? 'Esgotou' : pode ? 'Pôr na sacola' : 'Entrar na lista de espera'}</button>
          </div>
          <p class="mini lj-explica">${pode ? 'Pagamento e entrega aparecem no fechamento do pedido.' : 'As vendas ainda não abriram. Lista de espera não é compra: a gente avisa preço, tamanhos e prazo primeiro, e tu decide se leva.'}</p>
          ${p.detalhes?.length ? `<div class="box"><h2>Detalhes</h2><ul>${p.detalhes.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>` : `<div class="box"><h2>Detalhes</h2><p class="mut" style="margin:0">Tecido, gramatura e acabamento entram quando a peça física ficar pronta. A gente não anuncia o que ainda não viu.</p></div>`}
          <p class="mini"><a href="loja/politicas/">Entrega, troca e devolução</a> · <a href="loja/pedido/">Acompanhar pedido</a></p>
        </div>
      </div>
    </div>
    <section class="band lj-mais"><div class="wrap"><h2>Combina com</h2><div class="lj-grade">${D.itens.filter(x => x.slug !== p.slug && x.colecao === p.colecao).slice(0, 4).map(cartao).join('')}</div></div></section>`;
    $$('[data-f]').forEach(b => b.onclick = () => { $('#lj-fg').src = b.dataset.f; });
    $$('[data-c]').forEach(b => b.onclick = () => { cor = +b.dataset.c; pinta(); });
    $$('[data-t]').forEach(b => b.onclick = () => { tam = b.dataset.t; pinta(); });
    $$('[data-q]').forEach(b => b.onclick = () => { qtd = Math.max(1, Math.min(20, qtd + +b.dataset.q)); $('.lj-qtd output').textContent = qtd; });
    $('#lj-add').onclick = () => {
      if(tems && !tam){ aviso('Escolhe o tamanho primeiro.'); $('.lj-tams')?.scrollIntoView({block: 'center'}); return; }
      const s = sacola(), cn = (p.cores[cor] || {}).nome || '';
      const j = s.find(i => i.slug === p.slug && i.cor === cn && i.tam === tam);
      j ? j.qtd += qtd : s.push({slug: p.slug, cor: cn, tam, qtd});
      salvaSacola(s);
      painelAdd(p, cn, tam);
    };
  };
  pinta();
};

function painelAdd(p, cor, tam){
  let d = $('#lj-ok');
  if(!d){ d = document.createElement('dialog'); d.id = 'lj-ok'; d.className = 'caixa'; document.body.appendChild(d); d.addEventListener('click', e => { if(e.target === d) d.close(); }); }
  d.innerHTML = `<h2>${vende(p) ? 'Tá na sacola' : 'Tá na lista'}</h2><p><b>${esc(p.nome)}</b><br><span class="mut">${esc([cor, tam].filter(Boolean).join(' · '))}</span></p>
    <div class="acoes"><a class="btn y" href="loja/sacola/">${vende(p) ? 'Ver a sacola' : 'Ver minha lista'}</a><button class="btn o" type="button">Continuar olhando</button></div>`;
  $('button', d).onclick = () => d.close(); d.showModal();
}

/* ---------- sacola + fechamento ---------- */
P.sacola = () => {
  const cfg = D.config, fr = cfg.frete || {};
  let entrega = fr.retirada ? 'retirada' : 'envio', frete = null, cepOk = '';
  const linhas = () => sacola().map((i, n) => ({...i, n, p: D.itens.find(x => x.slug === i.slug)})).filter(i => i.p);
  const reserva = () => !linhas().every(i => vende(i.p));
  const pinta = () => {
    const L = linhas();
    if(!L.length){
      raiz.innerHTML = `<div class="wrap lj-sac-pg"><p class="trilha"><a href="loja/">Loja Uçá</a> / Sacola</p><h1>Tua lista tá vazia</h1><p class="dek">Dá uma olhada no Drop 001 e escolhe a tua.</p><a class="btn y big" href="loja/drop-001/">Conhecer a coleção</a></div>`;
      return;
    }
    const sub = L.reduce((t, i) => t + (typeof i.p.preco === 'number' ? i.p.preco * i.qtd : 0), 0);
    const semPreco = L.some(i => typeof i.p.preco !== 'number');
    const fTxt = entrega === 'retirada' ? 'Grátis' : frete ? brl(frete.valor) : 'A combinar';
    const total = !semPreco && (entrega === 'retirada' || frete) ? brl(sub + (entrega === 'retirada' ? 0 : frete.valor)) : 'A confirmar';
    raiz.innerHTML = `<div class="wrap lj-sac-pg">
      <p class="trilha"><a href="loja/">Loja Uçá</a> / Sacola</p>
      <h1>${reserva() ? 'Lista de espera' : 'Tua sacola'}</h1>
      ${reserva() ? `<p class="lj-res"><b>As vendas ainda não abriram.</b> Isso aqui é a tua lista de espera: nada é cobrado. Quando o Drop 001 sair, a gente chama no WhatsApp com preço, tamanhos e prazo, e tu decide se leva.</p>` : ''}
      <div class="lj-sac-g">
        <div>
          <ul class="lj-itens">${L.map(i => `<li>
            <a href="${urlP(i.p)}"><img src="${esc(foto(i.p))}" alt="" width="96" height="120"></a>
            <div><a href="${urlP(i.p)}"><b>${esc(i.p.nome)}</b></a><span class="mut">${esc([i.cor, i.tam].filter(Boolean).join(' · '))}</span><span>${typeof i.p.preco === 'number' ? brl(i.p.preco) : 'Preço no lançamento'}</span></div>
            <div class="lj-it-ac"><label class="lj-qtd"><span class="sr">Quantidade</span><button type="button" data-m="${i.n}" data-d="-1" aria-label="Menos um">−</button><output>${i.qtd}</output><button type="button" data-m="${i.n}" data-d="1" aria-label="Mais um">+</button></label><button type="button" class="lj-tira" data-x="${i.n}">Tirar</button></div>
          </li>`).join('')}</ul>
          <form class="form-envio lj-fecha" id="lj-f" novalidate>
            <h3>Teus dados</h3>
            <div class="duas"><label class="campo">Nome<input name="Nome" required autocomplete="name"></label><label class="campo">WhatsApp<input name="WhatsApp" type="tel" required inputmode="tel" autocomplete="tel" placeholder="(98) 9 0000-0000"></label></div>
            <label class="campo"><span>E-mail <span class="opc">(opcional)</span></span><input name="E-mail" type="email" autocomplete="email"></label>
            <h3>Entrega</h3>
            <div class="lj-ent" role="radiogroup" aria-label="Como tu quer receber">
              ${fr.retirada ? `<label><input type="radio" name="ent" value="retirada" ${entrega === 'retirada' ? 'checked' : ''}> Retirar em mãos <span class="mut">${esc(fr.retirada)}</span></label>` : ''}
              <label><input type="radio" name="ent" value="envio" ${entrega === 'envio' ? 'checked' : ''}> Receber em casa</label>
            </div>
            <div id="lj-end" ${entrega === 'envio' ? '' : 'hidden'}>
              <div class="duas"><label class="campo">CEP<input name="CEP" inputmode="numeric" autocomplete="postal-code" placeholder="65000-000" value="${esc(cepOk)}"></label><div class="lj-frete" id="lj-frete" aria-live="polite"></div></div>
              <label class="campo">Rua<input name="Rua" autocomplete="address-line1"></label>
              <div class="duas"><label class="campo">Número<input name="Número"></label><label class="campo"><span>Complemento <span class="opc">(opcional)</span></span><input name="Complemento" autocomplete="address-line2"></label></div>
              <div class="duas"><label class="campo">Bairro<input name="Bairro"></label><label class="campo">Cidade / UF<input name="Cidade" autocomplete="address-level2"></label></div>
            </div>
            <label class="campo"><span>Recado <span class="opc">(opcional)</span></span><textarea name="Recado" placeholder="Tamanho que tu usa, presente, horário pra receber…"></textarea></label>
            <label class="check"><input type="checkbox" name="ok" required><span>Li a <a href="loja/politicas/" target="_blank">política de entrega, troca e devolução</a>.</span></label>
          </form>
        </div>
        <aside class="lj-resumo">
          <h2>Resumo</h2>
          <dl><dt>Peças</dt><dd>${semPreco ? (sub ? brl(sub) + ' + a confirmar' : 'A confirmar') : brl(sub)}</dd>
              <dt>Frete</dt><dd>${fTxt}</dd>
              <dt class="t">Total</dt><dd class="t">${total}</dd></dl>
          ${frete?.prazo ? `<p class="mini">Prazo de entrega: ${esc(frete.prazo)} dias úteis depois da confirmação.</p>` : ''}
          <button class="btn z big" type="button" id="lj-env">${reserva() ? 'Entrar na lista pelo WhatsApp' : 'Fechar pedido pelo WhatsApp'}</button>
          <p class="mini">${reserva() ? 'Nada é cobrado pelo site.' : esc(cfg.pagamento || 'Pagamento combinado no WhatsApp: a gente manda o link ou a chave Pix junto com a confirmação.')}</p>
        </aside>
      </div></div>`;
    liga();
    if(cepOk) calculaFrete(cepOk, false);
  };
  const liga = () => {
    const f = $('#lj-f');
    $$('[data-m]').forEach(b => b.onclick = () => { const s = sacola(); const i = s[+b.dataset.m]; i.qtd = Math.max(1, Math.min(20, i.qtd + +b.dataset.d)); salvaSacola(s); guardaForm(); pinta(); restauraForm(); });
    $$('[data-x]').forEach(b => b.onclick = () => { const s = sacola(); s.splice(+b.dataset.x, 1); salvaSacola(s); guardaForm(); pinta(); restauraForm(); });
    $$('[name=ent]', f).forEach(r => r.onchange = () => { entrega = r.value; guardaForm(); pinta(); restauraForm(); });
    const cep = f.CEP;
    if(cep) cep.oninput = () => { const d = dig(cep.value); if(d.length === 8 && d !== dig(cepOk)){ cepOk = d.replace(/(\d{5})(\d{3})/, '$1-$2'); cep.value = cepOk; calculaFrete(d, true); } };
    $('#lj-env').onclick = envia;
  };
  let memo = {};
  const guardaForm = () => { const f = $('#lj-f'); if(f) memo = Object.fromEntries([...f.elements].filter(e => e.name && e.type !== 'radio').map(e => [e.name, e.type === 'checkbox' ? e.checked : e.value])); };
  const restauraForm = () => { const f = $('#lj-f'); if(!f) return; for(const [k, v] of Object.entries(memo)){ const e = f.elements[k]; if(e && e.type !== 'radio'){ e.type === 'checkbox' ? e.checked = v : e.value = v; } } };
  async function calculaFrete(d, redesenha){
    const out = $('#lj-frete'); const f = $('#lj-f');
    const fx = (fr.faixas || []).find(x => +d >= +dig(x.cep_de) && +d <= +dig(x.cep_ate));
    const novo = fx && typeof fx.valor === 'number' ? {valor: fx.valor, prazo: fx.prazo, nome: fx.nome} : null;
    if(JSON.stringify(novo) !== JSON.stringify(frete)){ frete = novo; if(redesenha){ guardaForm(); pinta(); restauraForm(); return; } }
    if(out) out.innerHTML = frete ? `<b>${esc(frete.nome || 'Entrega')}: ${brl(frete.valor)}</b>${frete.prazo ? `<span>${esc(frete.prazo)} dias úteis</span>` : ''}` : `<b>Frete a combinar</b><span>A gente calcula e manda no WhatsApp.</span>`;
    if(redesenha && f && !f.Rua.value){
      try {
        const r = await fetch(`https://viacep.com.br/ws/${d}/json/`); const j = await r.json();
        if(!j.erro){ f.Rua.value = j.logradouro || ''; f.Bairro.value = j.bairro || ''; f.Cidade.value = [j.localidade, j.uf].filter(Boolean).join(' / '); f['Número'].focus(); }
      } catch(e) {}
    }
  }
  function envia(){
    const f = $('#lj-f');
    const req = entrega === 'envio' ? ['CEP', 'Rua', 'Número', 'Bairro', 'Cidade'] : [];
    $$('#lj-end input').forEach(i => i.required = req.includes(i.name));
    if(!f.reportValidity()) return;
    const L = linhas(), hoje = new Date();
    const cod = `${cfg.prefixo_pedido || 'EGS'}-${String(hoje.getFullYear()).slice(2)}${String(hoje.getMonth() + 1).padStart(2, '0')}${String(hoje.getDate()).padStart(2, '0')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const v = k => f.elements[k]?.value?.trim() || '';
    const end = entrega === 'retirada' ? `Retirada: ${fr.retirada}` : `Entrega: ${v('Rua')}, ${v('Número')}${v('Complemento') ? ' ' + v('Complemento') : ''}, ${v('Bairro')}, ${v('Cidade')}, CEP ${v('CEP')}${frete ? ` (frete ${brl(frete.valor)})` : ' (frete a combinar)'}`;
    const txt = `Égua! ${reserva() ? 'Lista de espera' : 'Pedido'} ${cod} da UÇÁ Store.\n\n` +
      L.map(i => `• ${i.qtd}x ${i.p.nome}${i.cor ? ' / ' + i.cor : ''}${i.tam ? ' / ' + i.tam : ''}${typeof i.p.preco === 'number' ? ' — ' + brl(i.p.preco * i.qtd) : ''}`).join('\n') +
      `\n\nNome: ${v('Nome')}\nWhatsApp: ${v('WhatsApp')}${v('E-mail') ? '\nE-mail: ' + v('E-mail') : ''}\n${end}${v('Recado') ? '\nRecado: ' + v('Recado') : ''}`;
    const peds = ler(CHAVE_PED, []); peds.unshift({cod, data: hoje.toISOString(), itens: L.map(i => ({nome: i.p.nome, cor: i.cor, tam: i.tam, qtd: i.qtd})), reserva: reserva()}); gravar(CHAVE_PED, peds.slice(0, 20));
    enviar('comercial', txt);
    salvaSacola([]);
    raiz.innerHTML = `<div class="wrap lj-sac-pg"><p class="trilha"><a href="loja/">Loja Uçá</a> / ${reserva() ? 'Lista de espera' : 'Pedido'}</p>
      <p class="lj-drop">${reserva() ? 'Lista de espera' : 'Pedido'} ${esc(cod)}</p><h1>Égua, tá anotado!</h1>
      <p class="dek">Guarda esse código: <b>${esc(cod)}</b>. Se o WhatsApp não abriu, copia a mensagem e manda pra gente.</p>
      <div class="acoes"><button class="btn" type="button" id="lj-cp">Copiar mensagem</button><a class="btn o" href="loja/pedido/">Acompanhar pedido</a><a class="btn o" href="loja/">Voltar pra loja</a></div></div>`;
    const links = reserva() ? [] : L.filter(i => /^https:\/\//.test(i.p.link_pagamento || ''));
    if(links.length) $('.acoes', raiz).insertAdjacentHTML('beforebegin', `<div class="box"><h2>Pagamento</h2><p>Espera a gente confirmar o pedido no WhatsApp e paga por aqui:</p><ul>${links.map(i => `<li><a href="${esc(i.p.link_pagamento)}" target="_blank" rel="noopener">${esc(i.p.nome)}</a></li>`).join('')}</ul></div>`);
    $('#lj-cp').onclick = () => EGUA.copiar(txt);
  }
  pinta();
};

/* ---------- acompanhar pedido ---------- */
P.pedido = () => {
  const peds = ler(CHAVE_PED, []);
  raiz.innerHTML = `<div class="wrap lj-sac-pg"><p class="trilha"><a href="loja/">Loja Uçá</a> / Acompanhar pedido</p>
    <h1>Cadê meu pedido?</h1>
    <p class="dek">Bota o código que apareceu no fim do pedido (tipo EGS-261217-AB12). A gente responde no WhatsApp com a situação certinha.</p>
    <form class="form-envio lj-ped" id="lj-pf" novalidate>
      <div class="duas"><label class="campo">Código do pedido<input name="Código" required placeholder="EGS-000000-XXXX" autocapitalize="characters" value="${esc(peds[0]?.cod || '')}"></label><label class="campo">Teu nome<input name="Nome" required autocomplete="name"></label></div>
      <button class="btn z big" type="button" id="lj-pb">Perguntar pelo WhatsApp</button>
    </form>
    ${peds.length ? `<h2 class="lj-h2">Feitos neste aparelho</h2><ul class="lj-peds">${peds.map(p => `<li><b>${esc(p.cod)}</b> <span class="mut">${new Date(p.data).toLocaleDateString('pt-BR')} · ${p.reserva ? 'lista de espera' : 'pedido'}</span><br>${p.itens.map(i => `${i.qtd}x ${esc(i.nome)}${i.tam ? ' ' + esc(i.tam) : ''}`).join(', ')}</li>`).join('')}</ul>` : ''}
    <div class="box"><h2>Como anda um pedido</h2><ol class="lj-passos"><li><b>Recebido</b>: tua mensagem chegou.</li><li><b>Confirmado</b>: preço, tamanho e entrega fechados contigo.</li><li><b>Pago</b>: pagamento confirmado.</li><li><b>Em produção ou separação</b></li><li><b>Saiu pra entrega</b> ou <b>pronto pra retirar</b>: com código de rastreio quando for pelos Correios.</li><li><b>Entregue</b></li></ol></div></div>`;
  $('#lj-pb').onclick = () => { const f = $('#lj-pf'); if(!f.reportValidity()) return; enviar('comercial', `Égua! Quero saber do pedido ${f['Código'].value.trim().toUpperCase()} da UÇÁ Store.\nNome: ${f.Nome.value.trim()}`); };
};

/* ---------- guia de medidas ---------- */
P.medidas = () => {
  const M = D.medidas || {};
  raiz.innerHTML = `<div class="wrap lj-sac-pg"><p class="trilha"><a href="loja/">Loja Uçá</a> / Guia de medidas</p>
    <h1>Guia de medidas</h1>
    <p class="dek">Pega uma peça tua que veste bem, estica numa mesa e mede.</p>
    <div class="lj-medir"><p><b>Largura:</b> de uma costura lateral à outra, logo abaixo da manga.</p><p><b>Comprimento:</b> do ponto mais alto do ombro até a barra.</p><p><b>Boné:</b> fita métrica em volta da cabeça, um dedo acima da sobrancelha.</p></div>
    ${Object.entries(M).filter(([k]) => k !== '_leia').map(([k, t]) => `<h2 class="lj-h2">${esc(k)}</h2>${t.linhas?.length
      ? `<div class="lj-tab"><table><thead><tr>${t.colunas.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${t.linhas.map(l => `<tr>${(Array.isArray(l) ? l : String(l).split('|')).map(c => `<td>${esc(String(c).trim())}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      : `<p class="lj-res">A tabela entra quando o fornecedor fechar a modelagem. A gente não chuta medida. Na dúvida, pergunta no WhatsApp com a medida da tua peça preferida.</p>`}`).join('')}
  </div>`;
};

/* ---------- barra da marca UÇÁ (logo abaixo do cabeçalho do portal) ---------- */
function barra(){
  if($('.lj-bar')) return;
  const cats = D.categorias.filter(c => D.itens.some(p => p.categoria === c));
  const aqui = location.pathname;
  const lk = (u, t) => `<a href="${u}"${aqui === '/' + u ? ' aria-current="page"' : ''}>${t}</a>`;
  raiz.insertAdjacentHTML('beforebegin', `<nav class="lj-bar" aria-label="Loja Uçá"><div class="wrap">
    <a class="lj-bar-marca" href="loja/">${esc(D.marca?.nome || 'UÇÁ')}</a>
    <div class="lj-bar-l">${lk('loja/' + (D.colecoes[0]?.slug || '') + '/', 'Drop 001')}${cats.map(c => `<a href="loja/?categoria=${encodeURIComponent(c)}#vitrine">${esc(c)}</a>`).join('')}${lk('loja/medidas/', 'Medidas')}${lk('loja/pedido/', 'Pedido')}</div>
  </div></nav>`);
}

/* ---------- arranque ---------- */
contador();
EGUA.dados('loja').then(d => { D = d; D.config ||= {}; D.categorias ||= []; D.itens = (D.itens || []).filter(p => p.ativo !== false); barra(); (P[PG] || (() => {}))(); })
  .catch(() => { const a = $('[data-carga]') || raiz; a.innerHTML = '<div class="wrap"><p class="mut">Não deu pra carregar a loja agora. Tenta de novo daqui a pouco.</p></div>'; });
})();
