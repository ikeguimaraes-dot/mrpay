const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('open',open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menu')}));
const currency=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const earned=document.querySelector('#earned');
earned.addEventListener('input',()=>{document.querySelector('#earned-value').textContent=currency.format(Number(earned.value));document.querySelector('#available').textContent=currency.format(Math.max(0,Number(earned.value)*.5-150));earned.setAttribute('aria-valuetext',currency.format(Number(earned.value)))});
const dialog=document.querySelector('#participation');
document.querySelector('#open-dialog').addEventListener('click',()=>{dialog.showModal();document.body.classList.add('dialog-open')});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>document.body.classList.remove('dialog-open'));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.querySelector('#copy-message').addEventListener('click',async()=>{const status=document.querySelector('.copy-status');try{await navigator.clipboard.writeText(document.querySelector('#rh-message').textContent);status.textContent='Mensagem copiada. Envie pelo canal que você usa com o RH.'}catch{const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(document.querySelector('#rh-message'));selection.removeAllRanges();selection.addRange(range);status.textContent='Selecione e copie a mensagem para enviar ao RH.'}});
document.querySelector('#year').textContent=new Date().getFullYear();

// Curated examples only: this preview never sends financial data to a service.
const demos={
 gastos:{question:'Quanto gastei com alimentação?',answer:'Neste exemplo, foram <strong>R$ 640 em alimentação</strong> no mês. Vamos olhar mais de perto?',rows:[['Mercado','R$ 420',66],['Restaurantes e delivery','R$ 220',34]],tip:'Um novo olhar para suas escolhas do dia a dia.'},
 agenda:{question:'O que vence nos próximos dias?',answer:'Na nossa agenda de exemplo, há <strong>duas contas previstas para esta semana.</strong> Deixe cada compromisso à vista.',rows:[['Internet · dia 12','R$ 100',40],['Energia · dia 15','R$ 150',60]],tip:'Lembretes para você se organizar, no seu tempo.'},
 metas:{question:'Quero juntar para uma viagem.',answer:'Vamos transformar esse “um dia” em um plano? Neste exemplo, a meta é <strong>R$ 3.000 em 10 meses.</strong>',rows:[['Guardar por mês','R$ 300',10],['Meta da viagem','R$ 3.000',100]],tip:'Exemplo sem considerar rendimentos. Adapte a meta à sua realidade.'}
};
document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',()=>{
 const demo=demos[button.dataset.demo];
 document.querySelectorAll('[data-demo]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
 document.querySelector('#demo-question').textContent=demo.question;
 document.querySelector('#demo-answer').innerHTML=demo.answer;
 const insight=document.querySelector('#demo-insight');
 insight.replaceChildren();
 demo.rows.forEach(([label,value,width],index)=>{
  const row=document.createElement('div');const name=document.createElement('span');const amount=document.createElement('strong');name.textContent=label;amount.textContent=value;row.append(name,amount);
  const bar=document.createElement('div');bar.className='insight-bar'+(index?' secondary':'');const fill=document.createElement('i');fill.style.width=width+'%';bar.append(fill);insight.append(row,bar);
 });
 document.querySelector('#demo-tip').textContent=demo.tip;
}));
