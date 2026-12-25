#!/usr/bin/env python3
"""Gera as páginas da UÇÁ Store (loja da ÉGUA!) a partir de data/loja.json.

  /loja/                  vitrine (banner da campanha, coleção, categorias)
  /loja/<coleção>/        página da coleção (ex.: /loja/drop-001/)
  /loja/produto/<slug>/   uma página por produto (título e prévia do WhatsApp próprios)
  /loja/sacola/  /loja/pedido/  /loja/medidas/  /loja/politicas/

Depois de mexer em data/loja.json (produto novo, foto, nome), rodar:
    python3 tools/gerar_loja.py
Preço, estoque e status são lidos na hora pelo navegador: não precisa gerar de novo.
"""
import html, json, shutil, sys
from pathlib import Path

if '--loja-antiga' not in sys.argv:
    sys.exit('Loja antiga (Drop 001): rodar isto passa por cima da vitrine nova de /loja/. Para rodar assim mesmo: --loja-antiga')

RAIZ = Path(__file__).resolve().parent.parent
DOM = 'https://eguama.com.br'
L = json.loads((RAIZ / 'data/loja.json').read_text())
e = lambda s: html.escape(str(s or ''), quote=True)

def og(img):
    """Prévia do WhatsApp em JPG 1200x630 (WebP nem sempre aparece)."""
    try:
        from PIL import Image
    except ImportError:
        return img
    src = RAIZ / img; dst = RAIZ / 'img/loja/og' / (src.stem + '.jpg')
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        dst.parent.mkdir(parents=True, exist_ok=True)
        im = Image.open(src).convert('RGB'); W, H = 1200, 630
        esc_ = max(W / im.width, H / im.height); im = im.resize((round(im.width * esc_), round(im.height * esc_)))
        t = round((im.height - H) * .3); l = (im.width - W) // 2
        im.crop((l, t, l + W, t + H)).save(dst, quality=82)
    return str(dst.relative_to(RAIZ))

def pagina(caminho, titulo, desc, corpo, pg, slug='', img='img/loja/drop-001-mesa.webp', resumo=''):
    url = f'{DOM}/{caminho}'
    img = og(img)
    s = f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<base href="/">
<meta name="egua-v" content="0">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}">
<meta name="claude:search" content="{e(resumo or desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="UÇÁ Store — ÉGUA!">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{DOM}/{img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#183CA6">
<link rel="icon" href="img/selo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="site.css">
<link rel="stylesheet" href="loja.css">
</head>
<body class="loja">
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header id="cab"></header>
<main id="conteudo"><div id="lj" data-pg="{pg}" data-slug="{e(slug)}">
{corpo}
</div></main>
<footer id="rod"></footer>
<script src="site.js"></script>
<script src="js/loja.js"></script>
</body>
</html>
'''
    d = RAIZ / caminho; d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(s)
    return url

CARREGA = '<div class="wrap lj-carga" data-carga><p class="mut">Carregando…</p></div>'
urls = []
camp, col0 = L['campanha'], L['colecoes'][0]

urls.append(pagina('loja/', 'UÇÁ Store | Quem é da Ilha, entende',
  f"{camp['subtitulo']} {col0['nome']}: camisetas, bonés e adesivos do Seu Uçá.",
  f'''<section class="lj-capa" id="lj-capa"><div class="lj-capa-txt"><p class="lj-drop">{e(col0['nome'])}</p><h1>{e(camp['titulo'])}</h1><p class="lj-sub">{e(camp['subtitulo'])}</p></div></section>
<section class="lj-frases" id="lj-frases" aria-label="Manifesto da UÇÁ"></section>
<section class="band"><div class="wrap lj-col" id="lj-col"></div></section>
<section class="band lj-vit" id="vitrine" aria-labelledby="vit-t"><div class="wrap">
  <div class="cab"><h2 id="vit-t">Vitrine</h2><p>Filtra por categoria e toca na peça pra ver cor, tamanho e detalhes.</p></div>
  <div class="chips" id="lj-chips" role="group" aria-label="Categorias"></div>
  <div class="lj-grade" id="lj-grade"></div>
  <div id="lj-aviso"></div>
  <p class="lj-rodinha"><a href="loja/medidas/">Guia de medidas</a><a href="loja/politicas/">Entrega, troca e devolução</a><a href="loja/pedido/">Acompanhar pedido</a></p>
</div></section>
<section class="band lj-indep"><div class="wrap"><p><b>UÇÁ é uma marca da ÉGUA!.</b> Cada peça ajuda a manter a mídia independente. Quem compra veste a Ilha, não compra opinião editorial.</p></div></section>''',
  'vitrine', img='img/loja/drop-001-rua.webp',
  resumo='Vitrine da UÇÁ Store, marca de moda e lifestyle da mídia ÉGUA! de São Luís. Banner "Quem é da Ilha, entende", apresentação do Drop 001 — Da Ilha, filtros por categoria e cartões de produto. Vendas ainda não abertas: as peças estão em lista de espera, com fotos de mockup conceitual.'))

for c in L['colecoes']:
    urls.append(pagina(f"loja/{c['slug']}/", f"{c['nome']} | UÇÁ Store", f"{c['linha']} {c['texto']}",
      f'''<section class="lj-colcab"><div class="wrap" id="lj-col-cab"><h1>{e(c['nome'])}</h1><p>{e(c['linha'])}</p></div></section>
<section class="lj-colfotos" id="lj-col-fotos" aria-label="Fotos da coleção"></section>
<section class="band"><div class="wrap"><div class="cab"><h2>As peças</h2></div>
  <div class="chips" id="lj-chips" role="group" aria-label="Categorias"></div>
  <div class="lj-grade" id="lj-grade"></div><div id="lj-aviso"></div>
  <p class="lj-rodinha"><a href="loja/medidas/">Guia de medidas</a><a href="loja/politicas/">Entrega, troca e devolução</a></p></div></section>''',
      'colecao', c['slug'], c['fotos'][0]))

for p in [x for x in L['itens'] if x.get('ativo', True)]:
    f = (p.get('cores') or [{}])[0].get('fotos', ['img/loja/drop-001-mesa.webp'])[0]
    urls.append(pagina(f"loja/produto/{p['slug']}/", f"{p['nome']} | UÇÁ Store", f"{p['descricao']} {col0['nome']}.",
      f'''<div class="wrap lj-prod"><p class="trilha"><a href="loja/">Loja Uçá</a> / {e(p['nome'])}</p><div class="lj-prod-g"><div class="lj-galeria"><figure><img src="{e(f)}" alt="{e(p['nome'])}" width="800" height="1000"></figure></div><div class="lj-info"><h1>{e(p['nome'])}</h1><p class="lj-desc">{e(p['descricao'])}</p><p class="mut">Carregando cores, tamanhos e preço…</p></div></div></div>''',
      'produto', p['slug'], f,
      resumo=f"Página de produto da UÇÁ Store: {p['nome']} ({p['categoria']}). Galeria, seleção de cor e tamanho, quantidade e botão pra separar ou pôr na sacola."))

urls.append(pagina('loja/sacola/', 'Sacola | UÇÁ Store', 'Tua sacola e lista de espera na UÇÁ Store.', CARREGA, 'sacola',
  resumo='Sacola e fechamento do pedido da UÇÁ Store: itens, quantidade, dados, entrega com CEP e frete, resumo e envio do pedido ou da lista de espera pelo WhatsApp comercial.'))
urls.append(pagina('loja/pedido/', 'Acompanhar pedido | UÇÁ Store', 'Acompanha teu pedido da ÉGUA! Store pelo código.', CARREGA, 'pedido'))
urls.append(pagina('loja/medidas/', 'Guia de medidas | UÇÁ Store', 'Como medir e tabela de medidas das peças da ÉGUA! Store.', CARREGA, 'medidas'))

pol = (RAIZ / 'tools/loja_politicas.html').read_text()
urls.append(pagina('loja/politicas/', 'Entrega, troca e devolução | UÇÁ Store', 'Como funcionam entrega, troca, devolução e privacidade na ÉGUA! Store.', pol, 'politicas'))

# quem tá fora da lista some (produto apagado)
vivos = {p['slug'] for p in L['itens'] if p.get('ativo', True)}
for d in (RAIZ / 'loja/produto').iterdir():
    if d.is_dir() and d.name not in vivos:
        shutil.rmtree(d)

(RAIZ / 'loja/urls.txt').write_text('\n'.join(urls) + '\n')
print(f'{len(urls)} páginas da Store geradas.')
sys.path.insert(0, str(RAIZ / 'tools'))
import versao; versao.main()
