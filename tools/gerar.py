"""Gera as páginas fixas de cada matéria e conta (endereço próprio, prévia no WhatsApp e no Google).

Rodar da raiz do site, depois de mexer em data/materias.json ou data/contas.json:
    python3 tools/gerar.py
Cria materia/<slug>/index.html, conta/<slug>/index.html, img/og/<slug>.jpg (quando houver arte)
e reescreve sitemap.xml. As páginas usam materia.html e conta.html como molde.
"""
import json, os, re, html, shutil, datetime
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CFG = json.loads((RAIZ / 'data/config.json').read_text())
DOM = CFG['dominio'].rstrip('/')

def esc(s): return html.escape(str(s or ''), quote=True)

def og_img(slug, origem):
    """Faz a imagem 1200x630 da prévia a partir da arte da matéria."""
    if not origem: return f'{DOM}/img/og.png'
    try:
        from PIL import Image
    except ImportError:
        return f'{DOM}/img/og.png'
    src = RAIZ / origem
    if not src.exists(): return f'{DOM}/img/og.png'
    im = Image.open(src).convert('RGB'); w, h = im.size
    alvo = 1200 / 630
    if w / h > alvo:
        nw = int(h * alvo); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / alvo); im = im.crop((0, 0, w, nh))
    (RAIZ / 'img/og').mkdir(parents=True, exist_ok=True)
    im.resize((1200, 630)).save(RAIZ / f'img/og/{slug}.jpg', 'JPEG', quality=84)
    return f'{DOM}/img/og/{slug}.jpg'

def pagina(molde, pasta, slug, titulo, descricao, imagem, publicada=None, extra_ld=None):
    s = (RAIZ / molde).read_text()
    url = f'{DOM}/{pasta}/{slug}/'
    t = f'{titulo} | ÉGUA! São Luís'
    s = re.sub(r'<title>.*?</title>', f'<title>{esc(t)}</title>', s, count=1)
    s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(descricao)}">', s, count=1)
    s = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{esc(titulo)}">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{esc(descricao)}">', s, count=1)
    s = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">', s, count=1)
    s = re.sub(r'<meta property="og:image" content="[^"]*">', f'<meta property="og:image" content="{imagem}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">', s, count=1)
    ld = {"@context": "https://schema.org", "@type": "NewsArticle", "headline": titulo, "description": descricao,
          "image": [imagem], "url": url, "inLanguage": "pt-BR",
          "publisher": {"@type": "NewsMediaOrganization", "name": "ÉGUA!", "logo": {"@type": "ImageObject", "url": f"{DOM}/img/selo.svg"}}}
    if publicada: ld["datePublished"] = publicada
    s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="/">', 1)
    s = s.replace('</head>', f'<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n<script>window.EGUA_SLUG = {json.dumps(slug)};</script>\n</head>', 1)
    destino = RAIZ / pasta / slug; destino.mkdir(parents=True, exist_ok=True)
    (destino / 'index.html').write_text(s)
    return url

FRENTES = {
    '': ('Pra tua empresa', 'Rapaz, bora fazer teu negócio crescer. Criatividade, inteligência de mercado e oportunidades para quem empreende em São Luís.'),
    'studio': ('ÉGUA! Studio', 'Teu negócio precisa ser visto. Marketing, conteúdo, criatividade e presença digital, com preço e prazo na vitrine.'),
    'inteligencia': ('ÉGUA! Inteligência', 'Antes de investir, entende o mercado. Informação que ajuda teu negócio a tomar decisões melhores.'),
    'midia': ('ÉGUA! Mídia', 'Apresenta teu negócio pra Ilha. Publicidade, campanhas, conteúdo patrocinado e projetos especiais.'),
    'conecta': ('ÉGUA! Conecta', 'Negócio bom também nasce de boas conexões. Cadastro gratuito de interesse na futura rede empresarial da ÉGUA!.'),
}

def empresa():
    """Gera /pra-tua-empresa/ e /pra-tua-empresa/<frente>/ a partir de empresa.html."""
    urls = []
    for f, (nome, desc) in FRENTES.items():
        s = (RAIZ / 'empresa.html').read_text()
        url = f'{DOM}/pra-tua-empresa/' + (f + '/' if f else '')
        t = f'{nome} | ÉGUA! São Luís'
        s = re.sub(r'<title>.*?</title>', f'<title>{esc(t)}</title>', s, count=1)
        s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{esc(desc)}">', s, count=1)
        s = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{esc(desc)}">', s, count=1)
        s = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{esc(t)}">', s, count=1)
        s = re.sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', s, count=1)
        s = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url}">', s, count=1)
        s = s.replace('</head>', f'<script>window.EGUA_FRENTE = {json.dumps(f)};</script>\n</head>', 1)
        d = RAIZ / 'pra-tua-empresa' / f if f else RAIZ / 'pra-tua-empresa'
        d.mkdir(parents=True, exist_ok=True)
        (d / 'index.html').write_text(s)
        urls.append(url)
    return urls

def main():
    urls = [f'{DOM}/']
    for pasta in ('materia', 'conta'):
        if (RAIZ / pasta).exists(): shutil.rmtree(RAIZ / pasta)
    shutil.rmtree(RAIZ / 'img/og', ignore_errors=True)
    mats = json.loads((RAIZ / 'data/materias.json').read_text())['itens']
    contas = json.loads((RAIZ / 'data/contas.json').read_text())['itens']
    capa = {}
    for m in mats:
        if m.get('status') != 'publicada': continue
        arte = m.get('og') or m.get('foto')
        img = og_img(m['slug'], arte)
        capa[m.get('conta')] = img
        urls.append(pagina('materia.html', 'materia', m['slug'], m['titulo'], m.get('linha_fina') or m.get('chamada', ''), img, m.get('publicada_em')))
    for c in contas:
        img = capa.get(c['slug'], f'{DOM}/img/og.png')
        urls.append(pagina('conta.html', 'conta', c['slug'], 'Faz a conta: ' + c['titulo'], c.get('conta', ''), img))
    urls += empresa() + [f'{DOM}/esporte/', f'{DOM}/tv/', f'{DOM}/resolve/']
    hoje = datetime.date.today().isoformat()
    fixas = ['materia.html', 'oportunidade.html', 'servico.html', 'contato.html', 'institucional.html', 'busca.html']
    # /loja/ é página própria desde 25/12/2026; gerar_loja.py (loja antiga) não roda mais aqui
    loja = (RAIZ / 'loja/urls.txt').read_text().split()
    todas = urls + [f'{DOM}/{p}' for p in fixas] + loja
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'  <url><loc>{u}</loc><lastmod>{hoje}</lastmod></url>\n' for u in todas) + '</urlset>\n'
    (RAIZ / 'sitemap.xml').write_text(xml)
    print(f'{len(urls) - 1} páginas geradas; sitemap com {len(todas)} endereços.')
    import versao; versao.main()

if __name__ == '__main__':
    main()
