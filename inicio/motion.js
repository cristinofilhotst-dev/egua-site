/* Movimento da capa. Com "reduzir movimento" ligado, nada disto roda e a página fica parada e completa. */
(()=>{const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,raiz=document.documentElement;
const SAI='cubic-bezier(.6,0,.1,1)',CHEGA='cubic-bezier(.16,1,.3,1)';
const larga=()=>innerWidth>=900;
if(calmo)return;
raiz.classList.add('mov');
const estica=(els,d)=>els.forEach(e=>e.style.transform=`translate(${d}px,${-.1405*d}px)`);
/* ---------- o que entra uma vez, quando aparece ---------- */
const ve=(el,f,t=.35)=>{if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();f(el)}},{threshold:t});o.observe(el)};
/* promessas: a linha anda da ordem até hoje */
ve($('#prometeu'),e=>e.querySelectorAll('.ln').forEach((x,i)=>x.animate([{clipPath:'inset(-8px 100% -8px 0)'},{clipPath:'inset(-8px 0 -8px 0)'}],{duration:900,delay:i*70,easing:SAI,fill:'backwards'})),.15);
/* diz!: a caixa chega com a palavra e a exclamação assenta por último, sem quicar */
ve($('.uca-diz'),e=>{const s=e.querySelector('svg'),p=e.querySelector('.pt');s.animate([{transform:'translateX(-130%)'},{transform:'none'}],{duration:650,easing:CHEGA,fill:'backwards'});
 p.animate([{transform:'translate(150px,-560px)'},{transform:'none'}],{duration:450,delay:380,easing:CHEGA,fill:'backwards'})},.4);
/* linhas do Conecta puxam da esquerda, um atrás do outro */
for(const c of['#conecta-home'])ve($(c),e=>[...e.children].forEach((x,i)=>x.animate([{clipPath:'inset(0 100% 0 0)',transform:'translateX(-28px)'},{clipPath:'inset(0 0 0 0)',transform:'none'}],{duration:450,delay:i*60,easing:CHEGA,fill:'backwards'})),.2);
/* ---------- rolagem ---------- */
/* manifesto: a caixa se estende de "égua…" até o "!" enquanto a pessoa rola */
const man=$('#man'),faixaQ=$('.man-faixa svg'),[caixaQ,...restoQ]=faixaQ.children,ondeQ=restoQ.map(e=>{const b=e.getBBox();return b.x+b.width});restoQ.forEach(e=>e.style.transition='opacity .25s');
let laco=0;
function quadro(){laco=0;if(!document.body.classList.contains('na-capa'))return;
 if(larga()){const r=faixaQ.getBoundingClientRect(),u=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.45))),e=1-Math.pow(1-u,2);estica([caixaQ],-(1-e)*3300);restoQ.forEach((m,i)=>m.style.opacity=+(4395-(1-e)*3300>=ondeQ[i]))}
}
const pede=()=>{if(!laco)laco=requestAnimationFrame(quadro)};
addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);addEventListener('hashchange',()=>setTimeout(pede,60));pede();
})();
