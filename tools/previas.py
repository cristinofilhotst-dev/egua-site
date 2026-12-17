import re, os
R='/home/user/egua-site'
s=open(f'{R}/index.html').read()
i=s.index('<section class="banner"'); j=s.index('</section>',i)+len('</section>')
UCA='''<a class="uca" id="uca" href="conta/camara-955-cargos/" aria-label="Seu Uçá pergunta: Éééégua… tu já viu quanto custou isso aqui? Abrir a conta da Câmara"><img src="img/seu-uca.webp" alt="" width="491" height="737"></a>'''
CSS_COMUM='''
.bx{position:relative;overflow:hidden}
.bx .uca{position:absolute;display:block;z-index:2}
.bx .uca>img{position:absolute;right:10%;bottom:0;height:92%;width:auto}
.bx .uca svg{filter:drop-shadow(0 16px 16px rgba(0,0,0,.25))}
.bx .ant{font-family:Anton,Impact,sans-serif;font-weight:400;line-height:.95;text-transform:uppercase}
.bx .tg{align-self:flex-start;display:inline-block;background:#111;color:var(--y);font:400 18px/1 Anton,Impact,sans-serif;letter-spacing:.04em;padding:8px 12px;text-transform:uppercase}
.previa-aviso{position:fixed;left:12px;bottom:12px;z-index:50;background:#111;color:#fff;font:700 13px/1.3 Inter,sans-serif;padding:10px 14px;border-radius:10px}
'''
B={}
B['a']=('A conta do dia','''<section class="bx ba" aria-label="A conta do dia">
  <div class="t">
    <span class="tg">Faz a conta · 001</span>
    <p class="k">Câmara de São Luís · 15/12/2026</p>
    <h1 class="ant n">R$ 38,85 mi<small>a mais por ano?</small></h1>
    <p class="s">955 cargos comissionados e reembolso dos vereadores de R$ 20 mil para R$ 35 mil. A gente fez a conta, com fonte.</p>
    <div class="bts"><a class="btn y" href="conta/camara-955-cargos/">Ver a conta inteira</a><a class="lnk" href="#canal" data-canal>Receber no WhatsApp</a></div>
    <p class="fx">Fontes: Imirante, Jornal Pequeno e Portal R92.</p>
  </div>
  <div class="mural"></div>
  '''+UCA+'''
</section>''','''
.ba{background:var(--bb);color:#fff;min-height:min(80vh,640px);display:grid;grid-template-columns:minmax(0,1fr) 36%}
.ba .t{padding:clamp(36px,5vw,64px) 0 70px max(20px,7vw);position:relative;z-index:3;display:flex;flex-direction:column;gap:14px}
.ba .k{margin:0;font:800 14px/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--y)}
.ba .n{font-size:clamp(64px,10.5vw,148px);color:var(--y);margin:0}.ba .n small{display:block;font-size:.4em;color:#fff;margin-top:12px}
.ba .s{margin:0;font-size:clamp(16px,1.5vw,19px);max-width:44ch;opacity:.92}
.ba .bts{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center;margin-top:6px}
.ba .fx{position:absolute;bottom:22px;font-size:13px;opacity:.7;margin:0}
.ba .mural{background:#F4F1EA var(--az) 0 0/clamp(64px,7vw,92px) repeat;box-shadow:inset 18px 0 30px -18px rgba(0,0,0,.35)}
.ba .uca{right:1%;bottom:0;top:4%;width:52%}
@media(max-width:820px){.ba{grid-template-columns:1fr}.ba .mural{height:380px;order:-1}.ba .uca{top:0;height:380px;width:100%;right:0}.ba .t{padding-top:28px}}
''',"'-600 -880 1040 940'","'-570 -880 950 940'")
B['b']=('Placar da semana','''<section class="bx bb2" aria-label="ÉGUA! São Luís">
  <div class="t">
    <h1 class="ant">Rapaz, alguém precisava <span>falar disso!</span></h1>
    <div class="bts"><a class="btn k" href="#canal" data-canal>Receber no WhatsApp</a><a class="btn w" href="#faz-a-conta">Ver as contas</a></div>
  </div>
  '''+UCA+'''
  <div class="placa">
    <p class="hd ant">A conta da semana</p>
    <a class="c d" href="conta/camara-955-cargos/"><small>Câmara de São Luís</small><b class="ant">R$ 38,85 mi</b><span>a mais por ano, com 955 cargos e reembolso maior.</span></a>
    <a class="c" href="conta/orcamento-2027/"><small>Orçamento 2027</small><b class="ant">R$ 6.358</b><span>por pessoa no ano. Previsto, não gasto.</span></a>
    <a class="c" href="conta/dias-341/"><small>Carnaval 2027</small><b class="ant">341 dias</b><span>sem festa. Quem sustenta o comércio?</span></a>
  </div>
</section>''','''
.bb2{background:var(--y);color:#111;min-height:min(82vh,660px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 300px;gap:24px;padding:clamp(28px,4vw,52px) max(20px,7vw)}
.bb2::before{content:"";position:absolute;inset:0;background:var(--az) 0 0/96px repeat;opacity:.07}
.bb2 .t{position:relative;z-index:3;display:flex;flex-direction:column;justify-content:space-between;gap:24px}
.bb2 h1{font-size:clamp(54px,6.6vw,92px);margin:0;max-width:9ch}.bb2 h1 span{color:var(--bb)}
.bb2 .bts{display:flex;flex-wrap:wrap;gap:12px}
.bb2 .btn.k{background:#111;color:#fff}.bb2 .btn.w{background:#fff;color:#111;border:3px solid #111}
.bb2 .uca{left:26%;width:52%;top:0;bottom:0}
.bb2 .placa{grid-column:3;position:relative;z-index:3;display:grid;gap:12px;align-content:start}
.bb2 .hd{margin:0;font-size:22px}
.bb2 .c{display:block;background:#fff;color:#111;border:3px solid #111;padding:14px 16px;box-shadow:5px 5px 0 #111;text-decoration:none}
.bb2 .c small{font:800 12px/1 Inter,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:var(--bb)}
.bb2 .c b{display:block;font-size:42px;margin:8px 0 4px}.bb2 .c span{font-size:14px;font-weight:600}
.bb2 .c.d{background:var(--bb);color:#fff}.bb2 .c.d small{color:var(--y)}
@media(max-width:1000px){.bb2{grid-template-columns:1fr}.bb2 .uca{position:relative;left:auto;width:100%;height:380px;top:auto}.bb2 .placa{grid-column:auto}}
''',"'-600 -880 1040 940'","'-570 -880 950 940'")
B['c']=('Parede e calculadora','''<section class="bx bc" aria-label="ÉGUA! São Luís">
  <div class="t">
    <h1 class="ant">Rapaz, alguém precisava <span>falar disso!</span></h1>
    <p class="s">Humor, opinião e inteligência sobre São Luís. Negócios, cultura e oportunidades.</p>
    <div class="bts"><a class="btn y" href="#canal" data-canal>Receber no WhatsApp</a><a class="lnk" href="#falar">ou ler agora ↓</a></div>
  </div>
  '''+UCA+'''
  <a class="carimbo" href="conta/camara-955-cargos/"><small>Na calculadora hoje</small><b class="ant">R$ 38.852.616</b><small>Câmara de São Luís, por ano →</small></a>
</section>''','''
.bc{background:#F4F1EA var(--az) 0 0/clamp(72px,8vw,104px) repeat;color:#fff;min-height:min(82vh,660px)}
.bc::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(24,60,166,.97) 0 44%,rgba(24,60,166,0) 64%);z-index:0}
.bc .t{position:relative;z-index:3;padding:clamp(36px,5vw,60px) 0 50px max(20px,7vw);max-width:620px;display:flex;flex-direction:column;gap:20px}
.bc h1{font-size:clamp(54px,7vw,96px);margin:0;max-width:9ch}.bc h1 span{color:var(--y)}
.bc .s{margin:0;font-size:clamp(16px,1.5vw,19px);max-width:36ch;opacity:.92}
.bc .bts{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center}
.bc .uca{right:3%;top:3%;bottom:0;width:58%}
.bc .carimbo{position:absolute;right:38%;bottom:7%;z-index:3;background:#fff;color:#111;border:3px solid #111;padding:10px 14px;transform:rotate(-4deg);box-shadow:5px 5px 0 #111;text-decoration:none}
.bc .carimbo b{display:block;font-size:34px;color:var(--bb)}.bc .carimbo small{font:800 12px/1.2 Inter,sans-serif;text-transform:uppercase}
@media(max-width:820px){.bc::after{background:linear-gradient(180deg,rgba(24,60,166,.97) 0 55%,rgba(24,60,166,.2) 75%)}.bc .uca{position:relative;width:100%;height:380px;right:0;top:auto;display:block}.bc .carimbo{right:auto;left:20px;bottom:20px}}
''',"'-600 -880 1040 940'","'-570 -880 950 940'")
os.makedirs(f'{R}/previa',exist_ok=True)
for k,(nome,html,css,vbl,vbs) in B.items():
    p=s[:i]+html+s[j:]
    p=p.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="/">\n<meta name="robots" content="noindex">',1)
    p=p.replace('</head>',f'<style>{CSS_COMUM}{css}</style>\n</head>',1)
    p=re.sub(r"viewBox: largo \? '[^']*' : '[^']*'",f"viewBox: largo ? {vbl} : {vbs}",p)
    p=p.replace('</body>',f'<div class="previa-aviso">Prévia {k.upper()}: {nome}. Não é o site no ar.</div>\n</body>',1)
    os.makedirs(f'{R}/previa/{k}',exist_ok=True); open(f'{R}/previa/{k}/index.html','w').write(p)
print('ok')
