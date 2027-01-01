/* Todo o conteúdo do site fica aqui. Trocar texto não mexe no desenho.
   demo: true mostra a etiqueta "Demonstração". Datas em AAAA-MM-DD. */
const BYSA='https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br';
const F={
 orc3:['Imirante, 23/12/2026','https://imirante.com/noticias/sao-luis/2026/12/23/ipolitica-prefeitura-sanciona-orcamento-luis-2027'],
 orc1:['Jornal Pequeno, 16/12/2026','https://jornalpequeno.com.br/2026/12/16/prefeitura-de-sao-luis-tera-orcamento-de-r-69-bilhoes-em-2027/'],
 orc2:['Imirante, 15/12/2026','https://imirante.com/noticias/sao-luis/2026/12/15/ipolitica-camara-aprova-orcamento-r-69-bilhoes-luis'],
 pop:['População de 2025, IBGE, em O Imparcial','https://oimparcial.com.br/noticias/2025/08/maranhao-ultrapassa-7-milhoes-de-habitantes/'],
 cal:['IBGE, Censo 2022, tabela 6591','https://apisidra.ibge.gov.br/values/t/6591/n6/2111300/v/allxp/p/2022/c14/200,72271'],
 ouv:['Ouvidoria da Prefeitura','https://www.saoluis.ma.gov.br/ouvidoria---cgm'],
 une:['Unesco, Complexo Cultural do Bumba Meu Boi do Maranhão','https://ich.unesco.org/en/RL/cultural-complex-of-bumba-meu-boi-from-maranhao-01510'],
 cas:['Imirante, 14/05/2026','https://imirante.com/noticias/sao-luis/2026/05/14/dois-casaroes-desabam-no-centro-historico-de-sao-luis'],
 pon1:['Imirante, 09/09/2026','https://m.imirante.com/noticias/sao-luis/2026/09/09/ponte-do-estreito-dos-mosquitos-obra-comeca-nesta-quinta'],
 pon2:['Imirante, 07/10/2026','https://m.imirante.com/noticias/sao-luis/2026/10/07/ipolitica-demolicao-ponte-marcelino-machado-br-135-adiada'],
 pon3:['DNIT, 01/11/2026','https://www.gov.br/dnit/pt-br/assuntos/noticias/dnit-conclui-demolicao-controlada-de-ponte-sobre-o-estreito-dos-mosquitos-na-br-135-ma'],
 pon4:['NSC Total, 15/12/2026','https://www.nsctotal.com.br/infraestrutura/unica-ponte-que-liga-capital-fundada-por-franceses-ao-resto-do-brasil-tera-reconstrucao-de-r-176-mi-apos-demolicao'],
 lit1:['Marco Aurélio D’Eça, 01/12/2026','https://www.marcoaureliodeca.com.br/2026/12/01/brandao-adia-inauguracao-de-novo-trecho-da-litoranea'],
 lit2:['Gilberto Léda, 28/08/2026','https://gilbertoleda.com.br/2026/08/28/brandao-agradece-lula-e-anuncia-conclusao-da-nova-litoranea-ate-o-fim-de-setembro'],
 lit3:['Ed Cícero, junho de 2025','https://edcicero.com.br/prolongamento-da-avenida-litoranea-em-sao-luis-fica-pronto-ate-o-inicio-de-2026/'],
 for1:['Maranhão Hoje, março de 2026','https://mahoje.com.br/268602-2/'],
 for2:['Imirante, 06/11/2026','https://m.imirante.com/noticias/sao-luis/2026/11/06/ipolitica-reprogramado-cronograma-obras-elevado-forquilha-valor-permanece-mesmo'],
 for3:['Jornal Pequeno, 19/11/2026','https://jornalpequeno.com.br/2026/11/19/entrega-do-elevado-da-forquilha-e-adiada-para-2027/'],
 for4:['Prefeitura de São Luís, 22/12/2026','https://www.saoluis.ma.gov.br/portal/noticias/0/3/3991/prefeitura-de-sao-luis-avanca-com-obras-de-construcao-do-elevado-da-forquilha'],
 for:['Imirante, 18/11/2026','https://imirante.com/noticias/sao-luis/2026/11/18/ipolitica-obra-construcao-elevado-forquilha-entrega-adiada'],
 car1:['Jornal Pequeno, 19/12/2026','https://jornalpequeno.com.br/2026/12/19/justica-suspende-criacao-de-955-cargos-e-aumento-de-verba-na-camara-de-sao-luis/'],
 car2:['O Imparcial, dezembro de 2026','https://oimparcial.com.br/sao-luis/o-imparcial/2026/12/justica-suspende-955-cargos-comissionados-e-aumento-de-verba-na-camara-de-sao-luis/'],
 mar:['Imirante, 30/06/2026','https://m.imirante.com/entretenimento/sao-luis/2026/06/30/joao-paulo-vira-palco-da-cultura-popular-com-a-festa-de-sao-marcal'],
 nat:['O Imparcial, dezembro de 2026','https://oimparcial.com.br/entretenimento-e-cultura/2026/12/natal-de-sao-luis-2026-comeca-com-iluminacao-especial-e-programacao-cultural-no-centro-historico/'],
 mus:['Imirante, 17/12/2026','https://m.imirante.com/mirantenews/noticias/sao-luis/2026/12/17/museus-luis-patrimonio-identidade-cultural']
};
/* Blocos do texto: p parágrafo, h intertítulo, barras gráfico, e os quatro tipos que
   nunca se misturam: fato, relato, opiniao, proposta */
const PAUTAS=[
{id:'orcamento-2027',fato:'2026-12-22',serie:'Faz a Conta',data:'2026-12-23',lugar:'São Luís',bairros:['centro'],
 titulo:'Os R$ 6,9 bilhões de 2027 já viraram lei. Falta gastar.',curto:'Os R$ 6,9 bilhões de 2027 já viraram lei. Falta gastar.',
 fina:'De cada R$ 100, quase R$ 49 vão pra saúde e educação. Pra investimento, são R$ 5,53.',
 texto:[
 ['p','A Câmara aprovou em 15 de dezembro, sem emendas. A Prefeitura sancionou, e a Lei 8.168/2026 saiu no dia 22. São R$ 6,925 bilhões. Dividido por morador, dá R$ 6.358 no ano.'],
 ['barras','De cada R$ 100 previstos',[['Saúde',25.05,'R$ 25,05'],['Educação',23.69,'R$ 23,69'],['Todo o resto',51.26,'R$ 51,26']]],
 ['p','A terceira maior área é a previdência, com mais de R$ 1 bilhão.'],
 ['h','Previsto é uma coisa. Gasto é outra.'],
 ['comparar','Previsto pra 2027','R$ 6,925 bi','Gasto em 2027','O ano ainda não começou'],
 ['p','A lei também deixa a Prefeitura remanejar até 25% do total, cerca de R$ 1,731 bilhão, durante o ano. É esse pedaço que vale acompanhar.'],
 ['proposta','Publicar, todo mês e numa página só, o previsto e o gasto de cada área. Quem paga a conta consegue ler.']],
 metodo:'R$ 6.925.000.000 ÷ 1.089.215 moradores (estimativa do IBGE para 2025) = R$ 6.358 por pessoa no ano. “Todo o resto” é 100 menos os percentuais de saúde e educação.',
 fontes:['orc3','orc1','orc2','pop'],acao:['Tem gasto que tu quer ver na conta?','Mandar uma pauta','#participar']},
{id:'calcada',serie:'ÉGUA! Pergunta',data:'2026-12-23',lugar:'São Luís',bairros:['centro','joao-paulo','forquilha'],
 titulo:'Cadê a calçada, São Luís?',curto:'Cadê a calçada, São Luís?',foto:'calcada',
 fina:'De cada 100 moradores pesquisados, só 6 vivem em rua com calçada sem obstáculo. Diz onde a tua acaba.',
 texto:[
 ['numero','6 em 100','moradores de São Luís vivem em via com calçada livre de obstáculo, segundo o Censo 2022.'],
 ['fato','São 60.684 pessoas entre 1.020.216 pesquisadas: 5,95%.'],
 ['proposta','Começar pelos trechos perto de escola, posto e parada de ônibus. Com o endereço de cada trecho, a lista vira mapa, e o mapa vira pedido.'],
 ['p','Pra pedir reparo pelo caminho oficial, a Ouvidoria da Prefeitura recebe reclamação e pedido de providência pelo e-OUV.']],
 metodo:'60.684 ÷ 1.020.216 = 5,95%. O Censo observa a face da rua onde a pessoa mora.',
 fontes:['cal','ouv'],acao:['Onde a calçada acaba no teu bairro?','Mandar meu trecho','#participar']},
{id:'bordado-do-boi',serie:'Cultura da Ilha',data:'2026-12-23',lugar:'São Luís',bairros:['joao-paulo'],foto:'boi',
 titulo:'O bordado do boi',curto:'O bordado do boi conta história em miçanga.',
 fina:'Todo ano o couro ganha desenho novo, ponto por ponto.',
 texto:[
 ['p','O couro é a pele bordada que cobre o boi. De perto, é miçanga, canutilho e paetê. De longe, no arraial, é uma cena inteira que dança.'],
 ['fato','Os grupos renovam todo ano as músicas, as comédias, os bordados do couro e as roupas de quem brinca, segundo a Unesco. O bumba meu boi do Maranhão é Patrimônio Cultural Imaterial da Humanidade desde 2019.'],
 ['opiniao','Bordado de boi merece assinatura. Se a gente sabe o nome do amo e do cantador, dá pra saber o nome de quem bordou.']],
 fontes:['une'],acao:['Conhece quem borda? Conta pra gente.','Indicar uma pessoa','#participar']},
{id:'casaroes',serie:'Ilha por Dentro',data:'2026-12-23',lugar:'Centro',bairros:['centro'],foto:'casarao',legenda:'Desenho ilustrativo. Não é um imóvel específico.',
 titulo:'O Centro tem 79 casarões em estado crítico',curto:'79 casarões em estado crítico no Centro.',
 fina:'A Defesa Civil acompanha 130 imóveis. Em maio, dois desabaram na Rua da Saúde.',
 texto:[
 ['fato','Foram 36 desabamentos em dez anos. Os dois da Rua da Saúde caíram em 13 de maio de 2026, sem feridos.'],
 ['p','Atrás de cada fachada tem uma pergunta simples: quem é dono, quem fiscaliza e quem pode usar.'],
 ['proposta','Abrir a lista dos imóveis críticos, com endereço, dono e prazo. Sabendo onde estão, dá pra proteger quem passa e chamar quem quer ocupar.']],
 fontes:['cas'],acao:['Tem casarão caindo na tua rua?','Mandar o endereço','#participar']},
{id:'ponte-do-estreito',serie:'Prometeu, Tá Anotado',data:'2026-12-23',lugar:'Estreito dos Mosquitos',bairros:[],foto:'ponte',estado:['Em obra','A ponte nova foi prometida pra 2027. Falta o dia.','2026-12-15'],
 legenda:'O amarelo é a ponte que foi demolida. Foto de 13/12/2020: <a href="https://commons.wikimedia.org/wiki/File:Estreito_dos_Mosquitos.jpg" target="_blank" rel="noopener">Meneses Barros</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br" target="_blank" rel="noopener">CC BY-SA 4.0</a>, recortada e tratada.',
 titulo:'A ponte nova da entrada da Ilha foi prometida pra 2027',curto:'Ponte do Estreito dos Mosquitos',
 fina:'A antiga foi demolida em 1º de novembro. Falta dizer o dia da entrega.',
 texto:[
 ['comparar','Quanto custa','R$ 176,7 mi','Quando entrega','2027'],
 ['fato','A obra é do DNIT e começou em 10 de setembro de 2026, com o Consórcio Ponte Estreito Maranhão, formado pela Construtora A. Gaspar e pela Arteleste.'],
 ['p','A ponte antiga estava fechada desde abril. Quem entra e quem sai da Ilha pela BR-135 usa a ponte do lado, que segue aberta.'],
 ['proposta','Publicar o mês da entrega e, a cada mês, quanto da obra está pronto. Quem passa ali todo dia consegue acompanhar.']],
 fontes:['pon1','pon2','pon3','pon4'],acao:['Tu passa por essa ponte?','Contar como está','#participar']},
{id:'nova-litoranea',serie:'Prometeu, Tá Anotado',data:'2026-12-23',lugar:'Olho d’Água',bairros:['olho-d-agua'],estado:['Adiada','Era 12 de dezembro. Agora não tem data.','2026-12-01'],
 titulo:'Nova Litorânea: era antes do Carnaval. Agora, sem data.',curto:'Nova Litorânea',
 fina:'São 7 km entre o Olho d’Água e o Araçagi, por mais de R$ 300 milhões. A obra é do Governo do Estado.',
 texto:[
 ['h','As datas que já foram ditas'],
 ['fato','Em junho de 2025, a previsão era entregar antes do Carnaval de 2026.'],
 ['fato','Em agosto de 2026, virou fim de setembro. A obra estava 84% pronta, segundo o Governo.'],
 ['fato','Depois, 12 de dezembro. No dia 1º, a inauguração foi adiada sem data nova.'],
 ['proposta','Dizer o que falta nos últimos 16%, quanto custa e o novo dia. Quem mora do lado da obra precisa se programar.']],
 fontes:['lit1','lit2','lit3'],acao:['Tu mora perto da obra?','Contar como está','#participar']},
{id:'elevado-da-forquilha',serie:'Prometeu, Tá Anotado',data:'2026-12-23',lugar:'Forquilha',bairros:['forquilha'],estado:['Atrasou','Entrega passou de 25/11/2026 pra 25/05/2027. A gente volta em 25 de janeiro.','2026-11-18'],
 titulo:'Elevado da Forquilha: a entrega ficou pra maio de 2027',curto:'Elevado da Forquilha',foto:'elevado',
 fina:'Era 25 de novembro de 2026. Virou 25 de maio de 2027.',
 texto:[
 ['fato','O contrato é de R$ 67.333.486,21 e o valor não mudou com o adiamento. A obra é da Semosp, com a Construtora Cidade.'],
 ['proposta','Placa na obra com o prazo antigo, o novo e o motivo. Cabe tudo em três linhas.']],
 /* acompanhamento público: só entra data conferida e resposta recebida de verdade */
 acompanha:{comeco:'2026-03-07',prometido:'2026-11-25',checado:'2026-12-24',volta:'2027-01-25',prazo:'2027-05-25',
  achado:'A obra andou, mas a Prefeitura não disse quanto está pronto. Vale maio de 2027.',vaiver:'Pra ver se o prazo segue de pé e o que mudou na obra.',
  procurados:[['Semosp, dona da obra',''],['Construtora Cidade, quem executa','']],
  perguntas:['Por que a entrega atrasou seis meses?','Quanto da obra está pronto hoje?','O que falta pra liberar o trânsito em maio?'],
  diario:[['2026-12-23','A gente checou. Nenhuma notícia nova sobre o prazo.',''],['2026-12-22','A Prefeitura diz que está na última etapa da concretagem da laje de baixo. A drenagem na Estrada de Ribamar começa em 4 de janeiro.','for4'],['2026-11-18','A entrega passa de 25 de novembro pra 25 de maio. O motivo não foi informado.','for'],['2026-11-06','A ordem de algumas etapas muda. O prazo continua o mesmo.','for2'],['2026-03-07','A obra começa. A estimativa divulgada é de 12 meses.','for1']]},
 fontes:['for','for3','for2','for1'],acao:['Tu passa por lá todo dia?','Contar como está','#participar']},
{id:'cargos-da-camara',serie:'Câmara SLZ',data:'2026-12-23',lugar:'Centro',bairros:['centro'],estado:['Suspenso','A Justiça suspendeu a criação dos 955 cargos. Cabe recurso.','2026-12-19'],
 titulo:'955 cargos na Câmara: a Justiça suspendeu',fato:'2026-12-19',curto:'955 cargos na Câmara: a Justiça suspendeu',foto:'cargos',
 fina:'A decisão é de 18 de dezembro, em primeira instância. Cabe recurso.',
 texto:[
 ['fato','A decisão, da Vara de Interesses Difusos e Coletivos, também suspende o aumento da verba dos vereadores, de R$ 20 mil pra R$ 35 mil, e 103 nomeações.'],
 ['p','Não é o fim da história: a Câmara pode recorrer. A gente atualiza aqui quando mudar.']],
 fontes:['car1','car2'],acao:['Viu novidade sobre isso?','Mandar pra gente','#participar']}
];
const SERIES=['Serviço','Transporte','Obras','Saúde','Educação','Esporte','Ilha por Dentro','Gente da Ilha','Faz a Conta','ÉGUA! Pergunta','Cultura da Ilha','Câmara SLZ','Ilha em Jogo','Prometeu, Tá Anotado'];
const OUV=['Ouvidoria da Prefeitura','Reclamação, pedido de providência e acesso à informação. (98) 99150-3337, segunda a quinta das 9h às 18h, sexta das 9h às 14h.','ouv'];
/* Meu Bairro: o que a gente já tem de cada um. O resto dos nomes vem de ilha-dados.js */
const BAIRRO={
 'centro':{perguntas:['Quem é dono do casarão fechado da tua rua?'],servicos:[['Museu do Reggae','Rua da Estrela, 124. Entrada grátis.','mus'],['Cafua das Mercês','Rua Jacinto Maia, 54. Segunda a sexta, das 9h às 18h, grátis. Precisa marcar antes.','mus']]},
 'joao-paulo':{perguntas:['Como tu quer que seja a centésima São Marçal?'],servicos:[]}
};
/* Uma história por lugar. tema: obra (o que prometeram), cultura, gente, cuidado (água, saúde, segurança).
   Cada uma tem fonte e data. pauta: abre a matéria inteira. */
const HIST={
 'joao-paulo':{tema:'cultura',fala:'A próxima São Marçal é a de número cem.',texto:'A festa do dia 30 de junho chegou à 99ª edição em 2026, na Avenida João Pessoa.',foto:'pandeirao',fonte:F.mar,pede:'Como tu quer a centésima?'},
 'centro':{tema:'cuidado',fala:'79 casarões em estado crítico.',texto:'A Defesa Civil acompanha 130 imóveis. Em maio, dois desabaram na Rua da Saúde.',foto:'casarao',pauta:'casaroes',fonte:F.cas,pede:'Tem casarão caindo na tua rua?'},
 'forquilha':{foto:'elevado',tema:'obra',fala:'O elevado ficou pra maio de 2027.',texto:'Era 25 de novembro de 2026. Virou 25 de maio de 2027.',pauta:'elevado-da-forquilha',fonte:F.for,pede:'Tu passa por lá todo dia?'},
 'cohab':{foto:'terminal',tema:'obra',fala:'A cobertura do terminal preocupa o Tribunal de Contas.',texto:'A vistoria de 15 de dezembro achou corrosão e concreto solto. O relatório não confirma risco imediato de queda. A Justiça deu 30 dias pros consertos urgentes.',fonte:['Jornal Pequeno, 22/12/2026','https://jornalpequeno.com.br/2026/12/22/tce-aponta-problemas-estruturais-em-quatro-terminais-de-integracao-de-sao-luis/'],pede:'Tu pega ônibus lá? Conta como tá.'},
 'cidade-operaria':{foto:'maternidade',tema:'obra',fala:'A maternidade nova vai ter 100 leitos. Falta dizer quando.',texto:'Em novembro, a Prefeitura trocou a equipe que fiscaliza a obra. A publicação não informa prazo nem valor.',fonte:['Imirante, 13/11/2026','https://m.imirante.com/noticias/sao-luis/2026/11/13/ipolitica-equipe-vai-fiscalizar-obras-maternidade-cidade-operaria'],pede:'Como tá a obra hoje?'},
 'habitacional-turu':{tema:'obra',fala:'Mais de 30 ruas ganharam asfalto em outubro.',texto:'A Prefeitura entregou a obra no dia 21 de outubro, pelo programa Asfalto Novo.',fonte:['O Imparcial, 22/10/2026','https://oimparcial.com.br/noticias/2026/10/habitacional-turu-recebe-obras-de-pavimentacao-em-mais-de-30-ruas/'],pede:'A tua rua entrou?'},
 'cohama':{tema:'obra',fala:'Na José Candidato Moraes, o carro não para de pular.',texto:'Foi o que motoristas disseram em fevereiro: buraco, ondulação e bueiro fora do nível.',fonte:['Imirante, 24/02/2026','https://imirante.com/noticias/sao-luis/2026/02/24/buracos-e-ondulacoes-no-asfalto-causam-riscos-e-transtornos-em-rua-da-cohama'],pede:'Já arrumaram?'},
 'vila-embratel':{tema:'cuidado',fala:'A Justiça mandou levar água e esgoto pra Vila Embratel II.',texto:'A decisão contra a Caema e o Município saiu em janeiro de 2026 e dava seis meses pra construir a rede.',fonte:['Tribunal de Justiça do Maranhão, 20/01/2026','https://www.tjma.jus.br/midia/cgj/noticia/520277/caema-e-municipio-de-sao-luis-devem-construir-rede-de-agua-e-esgotos-na-vila-embratel-ii'],pede:'A água chegou aí?'},
 'renascenca':{tema:'cuidado',fala:'Disseram que o esgoto da Lagoa da Jansen acabou. A vistoria achou mais.',texto:'O governador anunciou o fim dos despejos clandestinos em 9 de novembro. No mesmo dia, uma vistoria técnica encontrou ligações irregulares na rede de drenagem.',fonte:['Imirante, 09/11/2026','https://m.imirante.com/noticias/sao-luis/2026/11/09/ipolitica-carlos-brandao-elimina-esgoto-irregular-lagoa-jansen'],pede:'Tá com cheiro hoje?'},
 'monte-castelo':{tema:'cuidado',fala:'Três vans da PM pra três bairros.',texto:'Monte Castelo, Liberdade e Alemanha dividem as bases móveis lançadas em 27 de novembro, com câmera de reconhecimento facial.',fonte:['Jornal Pequeno, 28/11/2026','https://jornalpequeno.com.br/2026/11/28/liberdade-monte-castelo-e-alemanha-terao-novo-modelo-de-policiamento-comunitario-em-sao-luis/'],pede:'Mudou alguma coisa na tua rua?'},
 'liberdade':{tema:'gente',fala:'Aqui é quilombo, no meio da cidade.',texto:'O Quilombo Liberdade é certificado pela Fundação Palmares desde 2019. Tem reggae, boi, tambor de crioula e Festa do Divino.',fonte:['O Imparcial, 26/09/2025','https://oimparcial.com.br/noticias/2025/09/maranhao-reconhece-quilombo-liberdade-como-patrimonio-cultural/'],pede:'Quem a gente precisa ouvir aí?'},
 'bairro-de-fatima':{tema:'gente',fala:'O bairro quer ser reconhecido como quilombo.',texto:'O movimento está na fase de pesquisa de campo, pra guardar a história das famílias que vieram da Baixada.',fonte:['Imirante, 27/11/2026','https://imirante.com/mirantenews/noticias/sao-luis/2026/11/27/bairro-fatima-busca-titulo-quilombo-urbano-luis'],pede:'Tua família é das primeiras?'},
 'coroadinho':{tema:'gente',fala:'51.050 pessoas moram aqui.',texto:'É a oitava maior favela do Brasil em população, segundo o Censo 2022.',fonte:['O Imparcial, 08/11/2024','https://oimparcial.com.br/noticias/2024/11/coroadinho-cidade-olimpica-e-gapara-estao-entre-as-maiores-favelas-do-brasil/'],pede:'O que falta contar do Coroadinho?'},
 'cidade-olimpica':{tema:'gente',fala:'27.326 pessoas moram aqui.',texto:'É a 18ª maior favela do Brasil em população, segundo o Censo 2022.',fonte:['O Imparcial, 08/11/2024','https://oimparcial.com.br/noticias/2024/11/coroadinho-cidade-olimpica-e-gapara-estao-entre-as-maiores-favelas-do-brasil/'],pede:'O que falta contar da Cidade Olímpica?'},
 'anjo-da-guarda':{tema:'cultura',fala:'A Via Sacra fez 45 edições na rua.',texto:'Em 2026, mais de 1.800 pessoas do bairro ajudaram a costurar, montar e construir o espetáculo do Grupo Grita.',fonte:['O Imparcial, 02/04/2026','https://oimparcial.com.br/noticias/2026/04/via-sacra-do-anjo-da-guarda-completa-45-anos-como-simbolo-de-fe-e-cultura-em-sao-luis/'],pede:'Tu já fez parte?'},
 'madre-deus':{tema:'cultura',fala:'Dia 1º, o Carnaval sai da Madre Deus.',texto:'O Fuzileiros da Fuzarca, bloco de 1936, se junta às 15h na Rua Afrânio Peixoto. A Máquina de Descascar Alho, às 16h, no Morro do Querosene.',fonte:['Jornal Pequeno, 29/12/2026','https://jornalpequeno.com.br/2026/12/29/fuzileiros-da-fuzarca-abre-carnaval-de-2027-com-cortejo-na-madre-deus/'],pede:'Qual bloco a gente não pode perder?'},
 'maracana':{tema:'cultura',fala:'Outubro é mês de juçara.',texto:'A Festa da Juçara nasceu em 1970, da ideia da professora Rosa Mochel, e chegou à 56ª edição em 2025.',fonte:['O Imparcial, outubro de 2025','https://oimparcial.com.br/noticias/2025/10/56a-festa-da-jucara-celebra-tradicao-e-inovacao-no-maracana/'],pede:'Com farinha ou com camarão?'},
 'porto-do-itaqui':{tema:'gente',fala:'16,5 milhões de toneladas em seis meses.',texto:'Mais da metade era soja. É o movimento do porto no primeiro semestre de 2026.',fonte:['DatamarNews, 20/07/2026','https://datamarnews.com/noticias/port-of-itaqui-handles-16-5-million-tonnes-in-first-half-of-2026/'],pede:'O que fica pra quem mora perto?'},
};
const TSE=['TSE, eleitorado por local de votação, 1º turno de 2026','https://dadosabertos.tse.jus.br/dataset/eleitorado-2026'];
const CONECTA=[
{id:'gestores-escolares',tipo:'Vaga',titulo:'Direção de escola municipal: seleção pra até 350 nomes',org:'Prefeitura de São Luís, pela Fundação Sousândrade',onde:'São Luís',ate:'2026-12-30',quando:'Inscrição até 30/12/2026, às 17h',detalhe:'É grátis. Forma um banco pra diretor e diretor-adjunto, sem vaga imediata. Pede licenciatura e três anos de magistério.',link:['Ver edital','https://1393.sousandrade.org.br'],fonte:['O Maranhense, 18/12/2026','https://omaranhense.com/prefeitura-de-sao-luis-abre-inscricoes-para-selecao-de-gestores-escolares-da-rede-municipal/']},
{id:'ufma-professor',tipo:'Vaga',titulo:'Concurso da UFMA: 20 vagas de professor em São Luís',org:'UFMA',onde:'São Luís',ate:'2027-01-06',quando:'Inscrição até 06/01/2027',detalhe:'Edital 400/2026. São 10 vagas em Exatas e Tecnologia, 8 em Ciências Humanas e 2 em Ciências Sociais. A taxa é de R$ 300, e o prazo pra pedir isenção já passou.',link:['Ver edital','https://www.ufma.br/portalUFMA/edital/pFsQIe2Fs7Tn1Go.pdf'],fonte:['UFMA, Edital 400/2026','https://www.ufma.br/portalUFMA/edital/pFsQIe2Fs7Tn1Go.pdf']},
{id:'senac-seletivo',tipo:'Vaga',titulo:'Seletivo do Senac: 6 vagas em São Luís',org:'Senac Maranhão, pelo IEL',onde:'São Luís',ate:'2027-01-04',quando:'Inscrição até 04/01/2027, às 23h59',detalhe:'O prazo aumentou. Salários de R$ 3.185,86 a R$ 7.289,03. A taxa é de R$ 70 no nível médio e R$ 110 no superior. Edital 008/2026.',link:['Ver edital','https://sistemas.fiema.org.br/seletivos'],fonte:['Imirante, 28/12/2026','https://imirante.com/noticias/sao-luis/2026/12/28/iel-prorroga-ate-401-inscricoes-seletivo-senac']},
{id:'concurso-do-estado',tipo:'Vaga',titulo:'Concurso do Estado: 2.317 oportunidades',org:'Governo do Maranhão, prova pela FCC',onde:'Maranhão',ate:'2027-01-29',quando:'Inscrição até 29/01/2027, às 23h59',detalhe:'O número inclui cadastro reserva. Prova em 04/04/2027.',link:['Ver página do concurso','https://www.concursosfcc.com.br/concursos/seadm226/index.html'],fonte:['Imirante, 18/11/2026','https://imirante.com/servicos/sao-luis/2026/11/18/ma-abre-concurso-publico-2-mil-vagas-veja']},
{id:'receita-federal',tipo:'Vaga',titulo:'Concurso da Receita Federal: 146 vagas, com prova em São Luís',org:'Receita Federal, prova pela FGV',onde:'Brasil, com prova em São Luís',ate:'2027-02-04',quando:'Inscrição até 04/02/2027, às 16h',detalhe:'São 30 vagas de auditor, com salário de R$ 22.921,71, e 116 de analista, com R$ 12.735,99. Prova em 21/03/2027. A notícia não diz quantas vagas são daqui.',link:['Ver página do concurso','https://conhecimento.fgv.br/concursos/rfb26'],fonte:['O Imparcial, 01/01/2027','https://oimparcial.com.br/cidades/2027/01/concursos-abertos-maranhao-2027/']},
{id:'fuzileiros-madre-deus',tipo:'Evento',titulo:'Fuzileiros da Fuzarca abre o Carnaval',org:'Fuzileiros da Fuzarca',onde:'Rua Afrânio Peixoto, Madre Deus',ate:'2027-01-01',quando:'Sexta, 01/01/2027, às 15h',detalhe:'O bloco é de 1936. No mesmo dia, a Máquina de Descascar Alho se concentra às 16h, no Morro do Querosene.',link:['Ver a notícia','https://jornalpequeno.com.br/2026/12/29/fuzileiros-da-fuzarca-abre-carnaval-de-2027-com-cortejo-na-madre-deus/'],fonte:['Jornal Pequeno, 29/12/2026','https://jornalpequeno.com.br/2026/12/29/fuzileiros-da-fuzarca-abre-carnaval-de-2027-com-cortejo-na-madre-deus/']},
{id:'noite-de-reis',tipo:'Evento',titulo:'Noite de Reis e Queimação de Palhinhas',org:'Natal de São Luís',onde:'Largo do Carmo, Centro',ate:'2027-01-10',quando:'Domingo, 10/01/2027',detalhe:'É o encerramento do Natal no Centro. Confere o horário na programação antes de sair de casa.',link:['Ver programação',F.nat[1]],fonte:F.nat},
{id:'preto-real',tipo:'Evento',titulo:'Exposição Preto Real, de graça',org:'Fotos de Ribamar Carvalho',onde:'Procuradoria-Geral de Justiça, Av. Carlos Cunha, 3261, Calhau',ate:'2027-02-19',quando:'De segunda a sexta, das 8h às 15h, até 19/02/2027',detalhe:'São 18 retratos de crianças e jovens do Cajueiro, vestidos como a realeza de impérios africanos. Confere antes o horário da semana do Ano-Novo.',link:['Ver a notícia','https://agenciabrasil.ebc.com.br/cultura/noticia/2026-12/exposicao-fotografica-em-sao-luis-faz-homenagem-aos-imperios-africanos'],fonte:['Agência Brasil, 20/12/2026','https://agenciabrasil.ebc.com.br/cultura/noticia/2026-12/exposicao-fotografica-em-sao-luis-faz-homenagem-aos-imperios-africanos']},
{id:'senai-cursos',tipo:'Curso',titulo:'Cursos grátis no Senai: 55 vagas',org:'Senai Maranhão',onde:'Monte Castelo, presencial',ate:'2026-10-19',quando:'Inscrição foi até 19/10/2026',detalhe:'Operador de Computador e Eletricista Industrial.',link:['Ver publicação','https://www.fiema.org.br/noticia/6259/senai-ma-abre-55-vagas-para-cursos-gratuitos-de-qualificacao-profissional-em-sao-luis'],fonte:['Fiema','https://www.fiema.org.br/noticia/6259/senai-ma-abre-55-vagas-para-cursos-gratuitos-de-qualificacao-profissional-em-sao-luis']}
];
