#!/usr/bin/env python3
"""Carimba versão nos arquivos CSS/JS de todas as páginas, pra quem visita
ver a atualização na hora, sem esperar o cache de 10 minutos do GitHub Pages.

- Troca site.css, posts.css, site.js, posts.js e js/seu-uca.js por
  site.css?v=<impressão do arquivo>, em todos os .html.
- Escreve versao.txt (impressão do site inteiro) e <meta name="egua-v"> em cada
  página. O site.js compara os dois: se a página guardada no navegador for
  velha, recarrega uma vez sozinha.

Roda sozinho no fim do tools/gerar.py. Depois de mexer à mão em CSS/JS/HTML:
    python3 tools/versao.py
"""
import hashlib, re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ATIVOS = ['site.css', 'posts.css', 'loja.css', 'site.js', 'posts.js', 'js/seu-uca.js', 'js/loja.js']
PULA = {'.git', 'admin', 'node_modules'}

def impressao(b):
    return hashlib.sha1(b).hexdigest()[:10]

def paginas():
    for p in sorted(RAIZ.rglob('*.html')):
        if not PULA & set(p.relative_to(RAIZ).parts):
            yield p

def main():
    v = {a: impressao((RAIZ / a).read_bytes()) for a in ATIVOS if (RAIZ / a).exists()}
    alvo = '|'.join(re.escape(a) for a in v)
    ref = re.compile(r'((?:src|href)="/?)(' + alvo + r')(\?v=[0-9a-f]+)?"')
    meta = re.compile(r'<meta name="egua-v" content="[0-9a-f]*">\n?')
    pags = list(paginas())
    # 1) referências aos ativos
    for p in pags:
        s = p.read_text()
        n = ref.sub(lambda m: f'{m[1]}{m[2]}?v={v[m[2]]}"', s)
        if n != s: p.write_text(n)
    # 2) impressão do site inteiro (HTML + ativos), sem contar o próprio meta
    h = hashlib.sha1()
    for a in ATIVOS:
        if (RAIZ / a).exists(): h.update((RAIZ / a).read_bytes())
    for p in pags:
        h.update(meta.sub('', p.read_text()).encode())
    geral = h.hexdigest()[:10]
    for p in pags:
        s = meta.sub('', p.read_text())
        s = s.replace('<meta charset="utf-8">\n', f'<meta charset="utf-8">\n<meta name="egua-v" content="{geral}">\n', 1)
        p.write_text(s)
    (RAIZ / 'versao.txt').write_text(geral + '\n')
    print('versão', geral)

if __name__ == '__main__':
    main()
