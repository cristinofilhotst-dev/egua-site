/* Égua TV: a pessoa escolhe o bairro do primeiro episódio e a caixa amarela vai até ele */
{const daqui=LUGARES.filter(o=>o.c===0),campoB=$('#ep-bairro'),aviso=$('#ep-e');
 $('#ep-lista').innerHTML=[...new Set(daqui.map(o=>o.nome))].sort((a,b)=>a.localeCompare(b,'pt')).map(n=>`<option value="${esc(n)}">`).join('');
 $('#ep-mapa').innerHTML=`<svg viewBox="70 215 740 760" aria-hidden="true"><path d="${ILHA.s}" fill="#F6F5EF"/><g class="ep-cx" style="transform:translate(430px,560px)"><path d="M-75 -48L82 -70L58 56L-75 75Z" fill="#EDFF00" stroke="#111" stroke-width="6" stroke-linejoin="round"/><text x="-4" y="44" text-anchor="middle" transform="rotate(-8)">?</text></g></svg>`;
 const caixa=$('.ep-cx'),acha=()=>daqui.find(o=>semAcento(o.nome)===semAcento(campoB.value.trim()));
 const leva=()=>{const o=acha();if(!o)return;aviso.textContent='';caixa.style.transform=`translate(${o.x}px,${o.y}px)`;$('#t-ep').textContent=o.nome+'?';$('#ep-mapa').setAttribute('aria-label','Mapa da Ilha com a interrogação em '+o.nome)};
 campoB.addEventListener('input',()=>{if(!campoB.value.trim())$('#t-ep').textContent='Qual bairro?';leva()});
 $('#ep-form').addEventListener('submit',e=>{e.preventDefault();const b=campoB.value.trim();if(!b){aviso.textContent='Diz o bairro primeiro.';campoB.focus();return}
  aviso.textContent='O e-mail abriu com '+b+'. Falta só enviar.';location.href=escrever('Ilha por Dentro: '+b,'Eu quero ver no primeiro episódio: '+b+'\nPor quê:\n')})}
