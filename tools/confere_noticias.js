// Confere noticias.js antes de cada atualização. Uso: node tools/confere_noticias.js
const fs=require('fs'),vm=require('vm'),D=process.argv[2]||require('path').join(__dirname,'../inicio'),c={console};vm.createContext(c);
const src=['conteudo.js','noticias.js','ilha-dados.js','ilha.js'].map(f=>fs.readFileSync(D+'/'+f,'utf8')).join('\n').replace(/^const /gm,'var ');vm.runInContext(src,c);
const e=[],dt=/^\d{4}-\d\d-\d\d$/,id=new Set(c.LUGARES.map(o=>o.id)),pa=new Set(c.PAUTAS.map(p=>p.id)),url=f=>Array.isArray(f)&&f[0]&&/^https?:\/\//.test(f[1]);
const uni=(l,n)=>{const s=new Set;for(const x of l){if(s.has(x.id))e.push(`${n}: id repetido ${x.id}`);s.add(x.id)}};uni(c.NOTICIAS,'notícia');uni(c.PROMESSAS,'promessa');
for(const n of c.NOTICIAS){if(!dt.test(n.data)||n.data>c.ATUALIZADO)e.push(n.id+': data');if(!n.fontes?.length||!n.fontes.every(url))e.push(n.id+': fonte');if(!n.titulo||!n.fina||!n.texto?.length)e.push(n.id+': texto');for(const b of n.bairros)if(!id.has(b))e.push(n.id+': bairro '+b)}
for(const p of c.PROMESSAS){if(!dt.test(p.ordem)||!dt.test(p.entregue||p.prazo||''))e.push(p.id+': datas');if(!url(p.fonte))e.push(p.id+': fonte');if(!id.has(p.bairro))e.push(p.id+': bairro');if(p.pauta&&!pa.has(p.pauta))e.push(p.id+': pauta');if(p.dias&&Math.round((Date.parse(p.prazo)-Date.parse(p.ordem))/864e5)!==p.dias)e.push(p.id+': a conta do prazo não bate')}
const no=new Set(c.NOTICIAS.map(n=>n.id));for(const i of[c.EDICAO.manchete,...c.EDICAO.notas])if(!no.has(i))e.push('edição: notícia '+i);if(c.EDICAO.notas.length!==2)e.push('edição: são duas notas');if(!/^\d{1,2}h\d\d$/.test(c.HORA))e.push('hora da edição');
for(const f of c.FISCALIZA){if(!pa.has(f.pauta))e.push('fiscaliza: pauta '+f.pauta);if(!f.certo||!f.falta||!url(f.fonte))e.push('fiscaliza: falta campo em '+f.pauta);if(f.volta&&!dt.test(f.volta))e.push('fiscaliza: volta '+f.pauta)}
for(const h in c.HIST)if(!id.has(h)||!(url(c.HIST[h].fonte)))e.push('bairro '+h);
console.log(e.length?e.join('\n'):`ok: ${c.NOTICIAS.length} notícias, ${c.PROMESSAS.length} promessas, ${Object.keys(c.HIST).length} bairros`);process.exit(e.length?1:0);
