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
