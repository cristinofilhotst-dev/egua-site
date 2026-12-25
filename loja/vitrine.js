// Vitrine e página da peça. Ainda sem venda: o botão abre um e-mail pedindo aviso.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const peca = id => PECAS.find(p => p.id === id);
const img = (f, alt = '', extra = '') => `<img src="img/${f}.webp" alt="${alt}" ${extra}>`;
const aviso = p => 'mailto:contato@eguama.com.br?subject=' + encodeURIComponent('Me avisa quando a loja abrir') + '&body=' + encodeURIComponent(p ? `Oi, ÉGUA! Me avisa quando der pra comprar: ${p.nome}, ${p.cor}.` : 'Oi, ÉGUA! Me avisa quando a loja abrir. As peças que eu quero: ');

/* vitrine */
const cartao = p => `<li${p.larga ? ' class="larga"' : ''}><a class="peca" href="#${p.id}"><span class="quadro">${img(p.fotos[0], '', 'loading="lazy"')}${img(p.fotos[1], '', 'loading="lazy"')}</span>
  <span class="peca-t"><b>${p.nome}</b><span>${p.cor}</span></span></a></li>`;
$('#grade').innerHTML = PECAS.map(cartao).join('');

/* página da peça */
function abrePeca(p) {
  const irmas = PECAS.filter(x => x.grupo === p.grupo), bone = p.tipo === 'Boné';
  const ficha = p.ficha || [
    ['O bordado', bone ? `Bordado na frente, em linha ${p.linha}.` : `Bordado em linha ${p.linha}, no canto do peito, do lado do coração. ${p.grupo === 'e' ? 'Pequeno, uns 3 cm.' : 'Pequeno, uns 5 cm.'}`],
    bone ? ['Ajuste', 'O tipo de ajuste entra aqui quando a venda abrir.'] : ['Medidas', 'A tabela em centímetros entra aqui quando a venda abrir.']];
  const junto = p.junto ? p.junto.map(peca) : PECAS.filter(x => x.tipo !== p.tipo && PECAS.find(y => y.grupo === x.grupo) === x).slice(0, 3);
  $('#v-peca').innerHTML = `<p class="trilha"><a href="#vitrine">Voltar pra vitrine</a></p>
  <div class="prod">
    <div class="fotos" tabindex="0" role="group" aria-label="Fotos da peça">${p.fotos.map((f, i) => img(f, p.alts ? (i ? p.alts[i] : `${p.nome}, ${p.alts[0]}`) : [`${p.nome}, ${p.cor}, no corpo`, 'A peça sozinha, de frente', 'O bordado de perto'][i], p.larga && !i ? 'class="embaixo"' : '')).join('')}</div>
    <div class="info">
      <div><h1 tabindex="-1">${p.nome}</h1></div>
      <p class="diz">${p.diz}</p>
      <div><p style="margin-bottom:9px">${p.rot || 'Cor'}: <b>${p.cor}</b></p>${irmas.length > 1 ? `<div class="cores">${irmas.map(x => `<a href="#${x.id}" aria-label="${x.cor}" ${x === p ? 'aria-current="true"' : ''}>${img(x.fotos[1])}</a>`).join('')}</div>` : ''}</div>
      <div class="avisa"><a class="bt am largo" href="${aviso(p)}">Me avisa quando abrir</a><p class="nota">Ainda não dá pra comprar. O botão abre teu e-mail com o pedido de aviso pronto. Se não abrir, escreve pra contato@eguama.com.br.</p></div>
      <div class="ficha">
        ${ficha.map(([a, b], i) => `<details${i ? '' : ' open'}><summary>${a}</summary><p>${b}</p></details>`).join('')}
      </div>
    </div>
  </div>
  <section class="faixa"><div class="cab"><h2>Vai bem junto</h2></div><ul class="grade">${junto.map(cartao).join('')}</ul></section>`;
  $('.fotos').onkeydown = e => { const d = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (d) { e.preventDefault(); e.currentTarget.scrollBy({left: d * e.currentTarget.clientWidth * .88, behavior: 'smooth'}); } };
}

/* telas */
function vai() {
  const h = location.hash.slice(1), p = peca(h);
  $('#v-loja').hidden = !!p; $('#v-peca').hidden = !p;
  if (p) abrePeca(p);
  document.title = p ? `${p.nome} ${p.cor} | Loja da ÉGUA!` : 'Loja da ÉGUA!';
  if (p) { scrollTo(0, 0); $('#v-peca h1').focus({preventScroll: true}); }
  else if (h === 'vitrine' || h === 'avisa') $('#' + h).scrollIntoView(); else scrollTo(0, 0);
}
addEventListener('hashchange', vai);
$('#avisa-bt').href = aviso(); vai();
}
