# Site da ÉGUA! — eguama.com.br

Site estático (HTML, CSS e JS). Todo o conteúdo editável fica em `data/*.json` e em `posts.js`.

**Publicação automática:** qualquer mudança enviada para a branch `main` vai ao ar sozinha em 1 ou 2 minutos.

- Matérias: `data/materias.json`
- Faz a conta: `data/contas.json`
- Faixa "O que tá dando o que falar?": `data/atualidades.json`
- Saiu no Insta: `posts.js` + artes em `img/insta/<id>/`
- Configurações (WhatsApp, canal, e-mail, GA4): `data/config.json`

Não coloque senhas ou tokens neste repositório.

## Depois de mexer em matérias ou contas

Rodar `python3 tools/gerar.py` antes de enviar. Ele cria o endereço fixo de cada matéria (`/materia/<slug>/`) e conta (`/conta/<slug>/`), a imagem de prévia do WhatsApp e o `sitemap.xml`.

Só entra no site o que tem `status: "publicada"`. Pautas em apuração ficam em `data/rascunhos.json`, que o site não lê.

## Publicação automática

- **Fábrica → site:** depois que a Cris aprova uma versão na ÉGUA! Engine, rodar
  `python3 tools/publicar_pacote.py <pasta da versão aprovada>` e enviar para a `main`.
  O bloco opcional `site` no pacote.json controla slug, conta aberta, banner "A conta do dia", bairro e link do Instagram.
- **Instagram → site:** `.github/workflows/instagram.yml` roda de hora em hora e grava `data/instagram.json`
  com o segredo `IG_TOKEN`. Posts que já estão no `posts.js` não repetem.

## Cache e versão
O GitHub Pages guarda as páginas por até 10 minutos no navegador. Por isso `tools/versao.py`
carimba `?v=` nos CSS/JS e escreve `versao.txt`; o `site.js` recarrega a página uma vez quando
ela está velha. Roda sozinho no fim do `tools/gerar.py` e no gancho de commit
(`.git/hooks/pre-commit`, que é local: num clone novo, rode `python3 tools/versao.py` antes de commitar).
