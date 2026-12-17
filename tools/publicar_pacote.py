"""Publica no site um post APROVADO da fábrica (ÉGUA! Engine).

Uso, da raiz do site (clone de cristinofilhotst-dev/egua-site):
    python3 tools/publicar_pacote.py <pasta da versão aprovada> [--sem-banner]
    git add -A && git commit -m "Site: <id>" && git push origin main

A pasta é a da versão aprovada no motor, por exemplo
/mnt/project-files/egua-engine/dados/pautas/fac-003-xxx/v2/ , com:
    pacote.json   (headline, subtitle, article, editorial_comment, caption, sources, claims, editorial_category)
    aprovacao.json (sem ela, nada é publicado)
    artes/slide-*.png

O que entra no site:
    - "Saiu no Insta": o carrossel com as artes originais e a legenda (posts.js)
    - matéria própria em /materia/<slug>/ com o texto do pacote, as fontes e o comentário marcado como opinião
    - na faixa "O que tá dando o que falar?" e em "Leituras da Ilha"
    - Faz a Conta: se o pacote tiver o bloco opcional "site.conta", vira conta aberta em /conta/<slug>/
      e, sem --sem-banner, passa a ser o banner "A conta do dia"
    - São Luís que dá certo: entra também na seção de reconhecimento

Nada é inventado: todo texto vem do pacote aprovado. Sem pacote.json ou aprovacao.json, o script para.
Depois de rodar, ele chama tools/gerar.py (endereços fixos, prévias do WhatsApp e sitemap).
"""
import json, os, re, subprocess, sys, unicodedata
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent

EDITORIAS = {
    'faz-a-conta': ('Faz a conta', 'Política e gestão pública'),
    'sao-luis-que-da-certo': ('São Luís que dá certo', 'Educação e cultura'),
    'esporte': ('ÉGUA! no Jogo', 'Esporte'),
    'negocios': ('Rapaz, aqui dá negócio!', 'Economia e negócios'),
}


def slugify(s, limite=60):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:limite].rstrip('-')


def ler(p):
    return json.loads(Path(p).read_text(encoding='utf-8'))


def gravar(p, d):
    Path(p).write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf-8')


def sem_rotulo(c):
    return re.sub(r'^Comentário da ÉGUA! \(opinião\):\s*', '', c or '').strip()


def main(pasta, banner=True):
    pasta = Path(pasta)
    if not (pasta / 'pacote.json').exists():
        sys.exit(f'Sem pacote.json em {pasta}')
    if not (pasta / 'aprovacao.json').exists():
        sys.exit('Versão sem aprovacao.json: não publico no site o que a Cris não aprovou.')
    p = ler(pasta / 'pacote.json')
    sid = p['story_id']
    site = p.get('site') or {}
    ja = [m['slug'] for m in ler(RAIZ / 'data/materias.json')['itens'] if m.get('post') == sid]
    slug = site.get('slug') or (ja[0] if ja else slugify(p['headline']))
    ed_nome, categoria = EDITORIAS.get(p.get('editorial_category'), ('Matéria', 'Cotidiano da Ilha'))
    categoria = site.get('categoria') or categoria
    data = (p.get('approved_at') or ler(pasta / 'aprovacao.json').get('quando') or '')[:10] or p.get('event_date')

    # 1. artes -> webp
    from PIL import Image
    destino = RAIZ / 'img/insta' / sid
    destino.mkdir(parents=True, exist_ok=True)
    for velho in destino.glob('*.webp'):
        velho.unlink()
    imgs = []
    for a in sorted((pasta / 'artes').glob('slide-*.png')):
        n = a.stem + '.webp'
        Image.open(a).convert('RGB').save(destino / n, 'WEBP', quality=84)
        imgs.append(f'img/insta/{sid}/{n}')
    if not imgs:
        sys.exit('Sem artes/slide-*.png na pasta.')
    capa = imgs[0]
    (RAIZ / 'img/materias').mkdir(parents=True, exist_ok=True)
    im = Image.open(RAIZ / capa)
    w, h = im.size
    im.crop((0, 0, w, int(w / 1.5))).resize((1080, 720)).save(RAIZ / f'img/materias/{slug}.webp', 'WEBP', quality=84)

    # 2. post do Insta
    pj = (RAIZ / 'posts.js').read_text(encoding='utf-8')
    i = pj.index('window.EGUA_POSTS = ') + len('window.EGUA_POSTS = ')
    j = pj.index('];', i) + 1
    posts = [x for x in json.loads(pj[i:j]) if x['id'] != sid]
    posts.insert(0, {'id': sid, 'tipo': 'carrossel', 'quadro': ed_nome, 'titulo': p['headline'],
                     'legenda': p.get('caption', ''), 'imgs': imgs, 'materia': slug, 'data': data,
                     **({'url': site['instagram_url']} if site.get('instagram_url') else {})})
    (RAIZ / 'posts.js').write_text(pj[:i] + json.dumps(posts, ensure_ascii=False, indent=1) + pj[j:], encoding='utf-8')

    # 3. matéria
    fontes = [{'nome': s['nome'], 'data': s.get('data_fonte', ''), 'url': s['url']} for s in p.get('sources', []) if s.get('url')]
    corpo = [x.strip() for x in (p.get('article') or '').split('\n\n') if x.strip()]
    com = sem_rotulo(p.get('editorial_comment'))
    if com:
        corpo += ['## Comentário da ÉGUA! (opinião)', com[0].upper() + com[1:]]
    fatos = [c['texto'] + '.' for c in p.get('claims', []) if c.get('status') == 'confirmado_fontes_independentes']
    mats = ler(RAIZ / 'data/materias.json')
    antigo = next((m for m in mats['itens'] if m['slug'] == slug), {})
    mats['itens'] = [m for m in mats['itens'] if m['slug'] != slug]
    mats['itens'].insert(0, {**{k: antigo[k] for k in ('conta', 'perguntas', 'fatos') if antigo.get(k)}, **{
        'slug': slug, 'titulo': p['headline'], 'linha_fina': p.get('subtitle', ''), 'editoria': ed_nome,
        'categoria': categoria, 'status': 'publicada', 'publicada_em': data, 'atualizada_em': data,
        'autor': 'Redação ÉGUA!', 'chamada': '', 'corpo': corpo, **({'fatos': fatos} if fatos else {}),
        **({'perguntas': site['perguntas']} if site.get('perguntas') else {}), 'fontes': fontes, 'post': sid,
        'foto': f'img/materias/{slug}.webp', 'foto_credito': f'Arte: {ed_nome} — ÉGUA!', 'og': capa,
        **({'conta': slug} if site.get('conta') else {})}})
    gravar(RAIZ / 'data/materias.json', mats)

    # 4. conta aberta + banner
    if site.get('conta'):
        contas = ler(RAIZ / 'data/contas.json')
        c = dict(site['conta'], slug=slug, titulo=p['headline'], fontes=fontes, materia=slug)
        if com and not c.get('interpretacao'):
            c['interpretacao'] = com[0].upper() + com[1:]
        if banner and site.get('banner'):
            c['banner'] = site['banner']
            for velha in contas['itens']:
                velha.pop('banner', None)
        contas['itens'] = [c] + [x for x in contas['itens'] if x['slug'] != slug]
        gravar(RAIZ / 'data/contas.json', contas)

    # 5. faixa do topo
    at = ler(RAIZ / 'data/atualidades.json')
    link = f'materia/{slug}/'
    at['itens'] = [{'categoria': ed_nome, 'titulo': site.get('chamada_curta') or p['headline'], 'link': link}] + \
                  [x for x in at['itens'] if x['link'] != link]
    at['itens'] = at['itens'][:5]
    gravar(RAIZ / 'data/atualidades.json', at)

    # 6. São Luís que dá certo
    if p.get('editorial_category') == 'sao-luis-que-da-certo':
        dc = ler(RAIZ / 'data/dacerto.json')
        dc['itens'] = [{'bairro': site.get('bairro', ''), 'titulo': p['headline'], 'resumo': p.get('subtitle', ''), 'link': link}] + \
                      [x for x in dc['itens'] if x.get('link') != link]
        gravar(RAIZ / 'data/dacerto.json', dc)

    subprocess.run([sys.executable, str(RAIZ / 'tools/gerar.py')], check=True)
    print(f'Publicado no site: {sid} -> /materia/{slug}/')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    main(sys.argv[1], banner='--sem-banner' not in sys.argv)
