/* O desenho da ÉGUA!: linha cheia é o que existe, linha tracejada é o que falta.
   Tudo é feito aqui, em traço, sem foto e sem imagem de terceiros. */
const TRACO=(()=>{
 const M='#F6F5EF',P='#111',A='#032AE3',Y='#EDFF00',CH=440;
 const l=(d,w=5,f='none',c='')=>`<path d="${d}" stroke-width="${w}" fill="${f}"${c?` class="${c}"`:''}/>`;
 const r=(x,y,w,h,f=M,e=5,c='')=>l(`M${x} ${y}h${w}v${h}h${-w}Z`,e,f,c);
 const o=(x,y,q,f='none',e=5,c='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke-width="${e}"${c?` class="${c}"`:''}/>`;
 /* vão em arco abatido, como nas portas do Centro */
 const arco=(x,y,w,h,f=P,e=5,c='')=>l(`M${x} ${y+h}V${y+w*.3}Q${x} ${y} ${x+w/2} ${y}T${x+w} ${y+w*.3}V${y+h}Z`,e,f,c);
 const caixilho=(x,y,w,h)=>`<path d="M${x+w/2} ${y+4}V${y+h-3}M${x+4} ${y+h*.42}H${x+w-4}M${x+4} ${y+h*.7}H${x+w-4}" stroke="${M}" stroke-width="2.5"/>`;
 const janela=(x,y,w,h)=>arco(x,y,w,h)+caixilho(x,y,w,h);
 const sacada=(x,y,w)=>{let s='';for(let i=x+8;i<x+w-3;i+=9)s+=`M${i} ${y-30}V${y}`;return l(`M${x} ${y-31}H${x+w}V${y}H${x}Z`,4,M)+l(s,2.5)+l(`M${x-5} ${y+2}H${x+w+5}`,7)};
 /* telhado de beiral, com a sombra das telhas */
 const telhado=(x,y,w,h=34)=>{let s='';for(let i=x+14;i<x+w;i+=17)s+=`M${i} ${y-3}l${(x+w/2-i)*.09} ${-h+7}`;return l(`M${x-16} ${y}L${x+14} ${y-h}H${x+w-14}L${x+w+16} ${y}Z`,5,M)+l(s,2.5)+l(`M${x-18} ${y+3}H${x+w+18}`,9)};
 const poste=(x,h=190)=>l(`M${x} ${CH}V${CH-h}`,6)+l(`M${x-9} ${CH}v-26h18v26`,5,P)+l(`M${x-15} ${CH-h-34}l5 34h20l5 -34Z`,4,Y)+l(`M${x-19} ${CH-h-35}h38l-12 -13h-14Z`,4,P);
 const defs=`<defs><pattern id="azulejo" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="${M}" stroke="none"/><path d="M13 3L23 13L13 23L3 13Z" fill="none" stroke="${A}" stroke-width="3"/><path d="M0 -4L4 0L0 4L-4 0ZM26 -4L30 0L26 4L22 0ZM0 22L4 26L0 30L-4 26ZM26 22L30 26L26 30L22 26Z" fill="${A}" stroke="none"/><rect x="11" y="11" width="4" height="4" fill="${A}" stroke="none"/></pattern></defs>`;
 const pessoa=(x,y,h=1,extra='')=>`<g transform="translate(${x} ${y}) scale(${h})">${extra}</g>`;
 const onibus=(x,y,c='')=>`<g class="${c}"><g transform="translate(${x} ${y})">${l('M0 -18V-104Q0 -112 8 -112H196L210 -58V-18Z',5,A)}${[12,54,96].map(i=>r(i,-98,34,36,M,4)).join('')}${l('M140 -98H190L200 -58H140Z',4,M)}${l('M4 -44H206',4)}${o(44,-16,16,P,5)}${o(44,-16,5,M,0)}${o(164,-16,16,P,5)}${o(164,-16,5,M,0)}</g></g>`;
 const carro=(x,y,f=M)=>`<g transform="translate(${x} ${y})">${l('M0 -12V-34L18 -40L36 -62H82L100 -38L118 -32V-12Z',5,f)}${l('M42 -40L50 -54H60V-40ZM68 -40V-54H78L88 -40Z',3,M)}${o(28,-11,11,P,4)}${o(92,-11,11,P,4)}</g>`;
 const c={};
 c.sobrado=()=>{let s=r(60,150,340,CH-150,'url(#azulejo)');s+=l(`M60 ${CH}V150M400 150V${CH}`,14)+r(60,346,340,94,M);
  s+=r(178,38,104,78)+janela(196,58,26,58)+janela(238,58,26,58)+telhado(178,38,104,22);s+=telhado(60,150,340);
  for(const x of[84,162,240,318]){s+=r(x-6,172,70,64,M,0)+janela(x+4,178,50,58)+sacada(x-2,238,62);s+=r(x-6,264,70,76,M,0)+janela(x+4,268,50,70)+sacada(x-2,342,62);s+=x===162?arco(x,360,58,80,Y)+l(`M${x+29} 362V440`,3):arco(x,360,58,80)}return s};
 c.meia=()=>r(400,300,210,CH-300)+l('M392 298H618M400 282H610V298H400Z',6,M)+l('M440 282l14 -18h102l14 18',5,M)+arco(424,336,48,104,A)+l('M448 338V440',3)+janela(496,342,40,62)+janela(554,342,40,62)+l('M488 408h54M546 408h54',6);
 /* o casarão que a cidade tá perdendo: de pé até a quebra, tracejado dali pra frente */
 c.casarao=()=>{let s=l('M640 440V150H640Z',5);s+=`<g class="falta">${l(`M730 156H920V${CH}H730`,5,'var(--luz,none)')}${l('M716 150L742 118H908L936 150',5)}${[748,832].map(x=>arco(x+4,182,48,70,'none',4)+arco(x+2,346,54,94,'none',4)).join('')}${l('M742 262h166',4)}</g>`;
  s+=l(`M640 ${CH}V150H716L728 172L712 196L742 222L722 258L752 292L734 330L760 352L744 390L772 414L764 ${CH}Z`,5,M)+l('M622 152H722',9)+l('M624 150L654 116H706L716 132L710 150',5,M)+l('M662 146l4 -26M682 146l2 -26M700 146l1 -26',2.5);
  s+=janela(658,178,46,66)+l('M650 250h70',6)+arco(658,346,54,94,P)+janela(658,268,46,56);
  s+=l('M728 172l-22 6M742 222l-20 -8M752 292l-26 -4M760 352l-20 4',3);s+=l('M776 440l18 -20 14 9 16 -14 20 25Z',5,P)+l('M846 440l8 -11 12 11Z',4,M);
  return s+l(`M596 ${CH}L640 300`,6)};
 c.calcada=()=>{let s=l(`M1046 ${CH}V262H1240V${CH}Z`,5,M)+telhado(1046,262,194,30)+janela(1068,300,42,66)+arco(1126,296,50,144,Y)+l('M1151 298V440',3);
  s+=`<g class="falta">${l('M1262 440H1478V462H1262Z',5,'var(--luz,none)')}${l('M1306 440v22M1350 440v22M1394 440v22M1438 440v22',4)}</g>`;
  /* o meio-fio que existe acaba aqui */
  s+=l('M985 440H1262V462H985',5,M)+l('M1030 440v22M1076 440v22M1122 440v22M1168 440v22M1214 440v22',3);
  /* quem empurra a cadeira de rodas para na beira */
  s+=`<g class="gente" transform="translate(6 0)">${l('M1206 356V398H1236L1244 430H1254',9)}${l('M1206 370L1230 380',8)}${o(1207,336,14,P,0)}${l('M1190 352V404H1232',5)}${o(1204,412,27,'none',5)}${o(1204,412,4,P,0)}${o(1241,433,6,P,3)}${l('M1190 356H1178',5)}</g>`;
  s+=l(`M1494 ${CH+20}V120`,9)+l('M1456 146H1532M1464 166H1524',6)+l('M1464 140v-10M1494 124v-8M1524 140v-10',5);
  return s};
 c.elevado=()=>{let s='';
  s+=`<g class="falta">${l('M1786 226Q1900 208 2014 226V258Q1900 240 1786 258Z',5,'var(--luz,none)')}${l('M1880 246V440M1924 246V440',5)}${l('M1786 206Q1900 188 2014 206',4)}</g>`;
  s+=l(`M1500 ${CH}Q1620 270 1786 226V258Q1662 296 1584 ${CH}Z`,5,M)+l(`M2300 ${CH}Q2180 270 2014 226V258Q2138 296 2216 ${CH}Z`,5,M);
  s+=l('M1552 366Q1650 238 1786 206M2248 366Q2150 238 2014 206',4)+l('M1590 318v20M1640 270v22M1700 234v24M1750 215v22M2210 318v20M2160 270v22M2100 234v24M2050 215v22',3);
  s+=l('M1786 226l12 8 -10 8 12 8 -14 8M2014 226l-12 8 10 8 -12 8 14 8',4,M);
  s+=l(`M1722 278V${CH}H1762V264M2078 278V${CH}H2038V264`,5,M)+l('M1712 280H1772M2028 280H2088',7);
  return s+onibus(1800,462)+carro(2024,462,Y)+carro(2160,462)+carro(1660,462)};
 c.maternidade=()=>{let s=`<g class="falta">${l(`M2400 ${CH}V230H2700V${CH}`,5,'var(--luz,none)')}${l('M2400 300H2700M2400 368H2700',4)}${[2422,2478,2534,2590,2646].map(x=>r(x,248,34,36,'none',4)+r(x,316,34,36,'none',4)).join('')}${l('M2522 440V386H2578V440M2550 386V440',4)}${l('M2618 230V180H2678V230M2648 190v30M2633 205h30',5)}</g>`;
  s+=l(`M2744 ${CH}V96M2768 ${CH}V96`,5);let z='M2744 440';for(let y=440,i=0;y>110;y-=28,i++)z+=`L${i%2?2744:2768} ${y-28}`;s+=l(z,3)+l('M2480 96H2830M2480 74H2744',5)+l('M2756 44L2500 74M2756 44L2824 96M2744 96V60L2756 44L2768 60V96',4)+r(2800,96,30,32,P)+l('M2510 96V150',3)+l('M2498 150h24v16h-24Z',4,Y);
  return s+[2392,2432,2472].map(x=>r(x,398,40,42,M,4)).join('')+r(2640,398,40,42,M,4)+r(2680,398,40,42,M,4)};
 c.terminal=()=>{let s='';for(const x of[2920,3060,3200,3340])s+=l(`M${x-7} ${CH}V268H${x+7}V${CH}`,5,M)+l(`M${x-34} 262L${x} 296L${x+34} 262`,5,M);
  s+=`<g class="falta">${l('M3078 236H3184V262H3078Z',5,'var(--luz,none)')}${l('M3100 214H3166',4)}</g>`;
  s+=l('M2876 236H3078l-8 9 10 8 -8 9H2876ZM3392 236H3184l8 9 -10 8 8 9H3392Z',5,M)+l('M2890 214H3064M3200 214H3378M2920 214v22M3030 214v22M3230 214v22M3340 214v22',4);
  s+=l('M3096 318l12 -9 8 12ZM3150 352l10 -7 6 10ZM3112 440l14 -14 18 14Z',4,P);
  for(const[x,h]of[[2960,1],[2996,.9],[3024,1.05]])s+=`<g transform="translate(${x} 440) scale(${h})">${l('M-13 -56H13L17 -24H-17Z',0,P)+l('M-7 -26V0M7 -26V0',7)}${o(0,-74,11,P,0)}</g>`;
  return s+onibus(3216,462)};
 c.tua=()=>`<g class="falta">${l(`M3520 ${CH}V262H3760V${CH}Z`,5,'var(--luz,none)')}${l('M3502 262L3540 216H3740L3778 262Z',5)}${arco(3546,318,52,122,'none',4)}${arco(3630,318,44,66,'none',4)}${arco(3700,318,44,66,'none',4)}</g>`+
  /* a ilha acaba na água */
  l(`M3850 ${CH}l28 46`,5)+`<g class="barco"><path d="M3946 440H4086L4066 474H3968Z" stroke-width="5" fill="${M}"/><path d="M4010 440V196" stroke-width="6"/><path d="M4018 214Q4120 300 4110 420H4018Z" stroke-width="5" fill="${Y}"/><path d="M4002 252L3936 420H4002Z" stroke-width="5" fill="${A}"/></g>`+
  l('M3878 486q18 -14 36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0',5)+l('M3920 508q18 -14 36 0t36 0t36 0t36 0t36 0t36 0',4);
 /* o que costura tudo: chão, fios e aves */
 c.chao=()=>l(`M-400 440H985M1478 462V440H3850`,6)+l('M-400 492H3872',4)+l('M20 476h70M190 476h70M360 476h70M530 476h70M700 476h70M870 476h70M1040 480h70M1210 480h70M1380 480h70M2340 476h70M2510 476h70M2680 476h70M2850 476h70',0)+
  l('M1464 130Q1350 196 1224 236M1524 130Q1690 86 1860 60T2744 96',3);
 c.aves=()=>`<g class="aves">${[[1090,96,1],[1138,74,.8],[1176,104,.7],[2130,90,1],[2182,68,.8]].map(([x,y,e])=>`<path d="M${x} ${y}q${14*e} ${-18*e} ${26*e} 0q${12*e} ${-18*e} ${26*e} 0" stroke-width="5" fill="none"/>`).join('')}</g>`;
 const cenas=['chao','aves','sobrado','meia','casarao','elevado','maternidade','terminal','tua','calcada'];
 const cru=n=>`<g class="cn cn-${n}">${c[n]()}</g>`;
 const base='fill="none" stroke="#111" stroke-linejoin="miter" stroke-miterlimit="3"';
 const cidade=()=>`<svg viewBox="0 0 4160 520" class="cidade" ${base} role="img" aria-label="Desenho de São Luís em traço: casarões do Centro, uma calçada que acaba, o Elevado da Forquilha, a maternidade da Cidade Operária, um terminal de ônibus e um lote vazio na beira da água. O que falta aparece tracejado.">${defs}<g>${poste(985,190)}</g>${cenas.map(cru).join('')}</svg>`;
 /* o boi, visto de lado: o couro é onde fica o bordado */
 c.boi=()=>{let s=l('M96 208Q90 120 176 112H330Q392 112 398 176L404 330H96Z',5,P);for(let y=0;y<4;y++)for(let x=0;x<6;x++){const X=128+x*46,Y0=146+y*44;s+=`<path d="M${X} ${Y0-14}L${X+14} ${Y0}L${X} ${Y0+14}L${X-14} ${Y0}Z" fill="${(x+y)%3===0?Y:'none'}" stroke="${(x+y)%3===1?M:Y}" stroke-width="3.5"/>`}
  let f='';for(let x=96;x<404;x+=14)f+=`M${x} 330v44`;s+=l(f,4)+l('M96 330H404',8);
  s+=l('M96 170Q58 190 66 280',5)+l('M58 280l8 26 10 -26Z',4,P);
  s+=l('M372 128L402 92H470L486 172L456 206H412L388 178Z',5,M)+l('M404 94Q372 70 384 34Q398 62 428 78M462 92Q500 70 490 34Q474 62 446 78',5,M)+l('M386 118l-34 -4 26 26Z',4,M)+o(426,132,5,P,0)+l('M440 98l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1Z',3,Y)+l('M456 190h20',5);
  return s};
 c.pandeirao=()=>{let s=o(250,190,132,M,5)+o(250,190,112,'none',3.5);s+=(()=>{let p='';for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,q=i%2?38:78;p+=(i?'L':'M')+(250+q*Math.cos(a)).toFixed(1)+' '+(182+q*Math.sin(a)).toFixed(1)}return l(p+'Z',5,Y)+o(250,182,16,M,5)})();for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=l(`M${250+118*Math.cos(a)} ${190+118*Math.sin(a)}L${250+128*Math.cos(a)} ${190+128*Math.sin(a)}`,8)}
  return s+l('M96 400L150 268Q164 246 182 262L176 292 140 400ZM404 400L350 268Q336 246 318 262L324 292 360 400Z',5,P)};
 c.cargos=()=>{let s='';for(let y=0;y<3;y++)for(let x=0;x<5;x++){const X=34+x*92,Y0=40+y*122;s+=l(`M${X} ${Y0}H${X+44}V${Y0+46}H${X}Z`,4)+l(`M${X-8} ${Y0+52}H${X+52}V${Y0+66}H${X-8}Z`,4)+l(`M${X} ${Y0+66}V${Y0+96}M${X+44} ${Y0+66}V${Y0+96}`,4)}return`<g class="falta">${s}</g>`};
 const JAN={casarao:[560,75,460,385,'Casarão pela metade: a parte que caiu aparece tracejada.'],calcada:[1016,200,466,282,'Pessoa em cadeira de rodas parada onde a calçada acaba. O resto da calçada aparece tracejado.'],elevado:[1480,150,840,305,'Elevado com o vão do meio tracejado e trânsito embaixo.'],maternidade:[2350,30,500,425,'Prédio tracejado ao lado de um guindaste.'],terminal:[2830,196,636,262,'Terminal de ônibus com um pedaço da cobertura faltando.'],boi:[30,10,480,380,'Boi com o couro bordado, em traço.'],pandeirao:[60,30,380,370,'Duas mãos erguem um pandeirão, em traço.'],cargos:[8,14,478,360,'Quinze cadeiras tracejadas.']};
 /* um pedaço do desenho, pra acompanhar cada pauta */
 const pedaco=n=>{const[x,y,w,h,alt]=JAN[n];return`<svg class="pedaco p-${n}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMax meet" ${base} role="img" aria-label="${alt}">${['boi','pandeirao','cargos'].includes(n)?'':l(`M${x+6} 440H${x+w-6}`,6)}${c[n]()}</svg>`};
 /* a conta: um casarão com cem janelas, uma pra cada real */
 const janelas=()=>{let s='';const W=37,H=52;for(let i=0;i<100;i++){const x=22+(i/5|0)*W,y=92+(i%5)*H,g=i<25?'sau':i<49?'edu':'res';s+=`<g class="j ${g}" style="--i:${i/5|0}"><path d="M${x} ${y+38}V${y+8}Q${x} ${y} ${x+11.5} ${y}T${x+23} ${y+8}V${y+38}Z" stroke-width="2.4" stroke-dasharray="5 3.4"/>${g==='res'?'':`<path class="v" d="M${x+4} ${y+34}V${y+10}Q${x+4} ${y+4} ${x+11.5} ${y+4}T${x+19} ${y+10}V${y+34}Z" stroke="none"/>`}</g>`}
  return`<svg class="janelas" viewBox="-14 28 806 358" ${base} aria-hidden="true">${l('M8 380V82H770V380',5)}${telhado(8,82,762,46)}${l('M0 380H778',7)}${s}</svg>`};
 return{cidade,pedaco,janelas,JAN}})();
