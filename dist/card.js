(() => {
 const stage=document.querySelector('.card-stage');
 if(!stage)return;
 const content={physical:{index:'01 / NO DIA A DIA',title:'Presença em cada escolha.',text:'Leve a Pipoupay com você nas compras do dia a dia e acompanhe os gastos na carteira, conforme os recursos habilitados no seu programa.',label:'Mockup ilustrativo do cartão físico Pipoupay, em ameixa escura com detalhes amarelos'},virtual:{index:'02 / NAS COMPRAS ONLINE',title:'Sua carteira também é digital.',text:'A versão virtual foi pensada para suas compras online, com acesso pelo app e os gastos junto da sua vida financeira. Recursos sujeitos à habilitação.',label:'Demonstração ilustrativa de um celular com o cartão virtual Pipoupay na carteira digital'}};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const fine=matchMedia('(hover: hover) and (pointer: fine)');
 document.querySelectorAll('[data-card-view]').forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.cardView;const view=content[key];
  if(!view)return;
  stage.dataset.view=key;stage.setAttribute('aria-label',view.label);
  document.querySelectorAll('[data-card-view]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  document.querySelector('#card-index').textContent=view.index;
  document.querySelector('#card-detail-title').textContent=view.title;
  document.querySelector('#card-detail-text').textContent=view.text;
  const detail=document.querySelector('.card-detail');detail.classList.remove('is-changing');
  if(!reduced.matches)requestAnimationFrame(()=>detail.classList.add('is-changing'));
 }));
 let frame=0;let pointer;
 stage.addEventListener('pointermove',event=>{
  if(reduced.matches||!fine.matches||document.documentElement.classList.contains('motion-stopped'))return;
  pointer={x:event.clientX,y:event.clientY};
  if(frame)return;
  frame=requestAnimationFrame(()=>{const rect=stage.getBoundingClientRect();const x=(pointer.x-rect.left)/rect.width;const y=(pointer.y-rect.top)/rect.height;stage.style.setProperty('--card-x',`${(y-.5)*-12}deg`);stage.style.setProperty('--card-y',`${(x-.5)*16}deg`);stage.style.setProperty('--pointer-x',`${x*100}%`);stage.style.setProperty('--pointer-y',`${y*100}%`);frame=0;});
 });
 stage.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);frame=0;stage.style.setProperty('--card-x','0deg');stage.style.setProperty('--card-y','0deg');stage.style.setProperty('--pointer-x','50%');stage.style.setProperty('--pointer-y','50%');});
})();
