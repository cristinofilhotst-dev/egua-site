"""Puxa os posts do @egua.ma pela API oficial do Instagram e grava data/instagram.json.

Roda sozinho todo dia pelo GitHub Actions (.github/workflows/instagram.yml).
Precisa do segredo IG_TOKEN no repositório (Settings > Secrets and variables > Actions).
As imagens são baixadas para img/ig/<id>/ porque os links da Meta expiram.
Sem IG_TOKEN, não faz nada. Nenhum token é gravado em arquivo.
"""
import json, os, sys, urllib.parse, urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
API = 'https://graph.instagram.com/v21.0'
CAMPOS = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}'


def get(url):
    with urllib.request.urlopen(url, timeout=60) as r:
        return json.loads(r.read())


def baixar(url, destino):
    if destino.exists():
        return
    destino.parent.mkdir(parents=True, exist_ok=True)
    with urllib.request.urlopen(url, timeout=120) as r:
        destino.write_bytes(r.read())


def main():
    token = os.environ.get('IG_TOKEN')
    if not token:
        print('Sem IG_TOKEN: nada a fazer.')
        return
    dados = get(f'{API}/me/media?' + urllib.parse.urlencode({'fields': CAMPOS, 'limit': 24, 'access_token': token}))
    itens = []
    for m in dados.get('data', []):
        midias = m.get('children', {}).get('data') or [m]
        imgs = []
        for k, c in enumerate(midias, 1):
            url = c.get('thumbnail_url') if c.get('media_type') == 'VIDEO' else c.get('media_url')
            if not url:
                continue
            arq = RAIZ / f'img/ig/{m["id"]}/{k:02d}.jpg'
            baixar(url, arq)
            imgs.append(str(arq.relative_to(RAIZ)))
        if imgs:
            itens.append({'id': m['id'], 'permalink': m.get('permalink'), 'legenda': m.get('caption', ''),
                          'data': (m.get('timestamp') or '')[:10], 'tipo': m.get('media_type'), 'imgs': imgs})
    (RAIZ / 'data/instagram.json').write_text(json.dumps(
        {'_leia': 'Gerado sozinho por tools/instagram.py. Não editar à mão.', 'itens': itens}, ensure_ascii=False, indent=1))
    print(f'{len(itens)} posts do Instagram gravados.')


if __name__ == '__main__':
    main()
