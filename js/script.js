// Gera planos, grade de aulas, estrutura e horário do dia
const WA='https://wa.me/5579996057626?text=';
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const plans=[['Mensal',70,1],['Trimestral',195,3],['Semestral',360,6],['Anual',660,12]];
document.getElementById('plans').innerHTML=plans.map(([n,v,m])=>{
  const eco=70*m-v,hi=n==='Anual';
  return '<div class="pl'+(hi?' hi':'')+'">'+(hi?'<span class="tagx">Mais econômico</span>':'')+'<h3 class="c">'+n+'</h3><span class="v c'+(hi?' neon':'')+'">R$ '+v+'</span><span class="m">'+(m>1?'equivale a '+brl(v/m)+' por mês':'pago mês a mês')+'</span>'+(eco>0?'<span class="eco">Economia de R$ '+eco+'</span>':'<span class="eco" style="visibility:hidden">-</span>')+'<a class="btn '+(hi?'bg':'bo')+'" target="_blank" href="'+WA+encodeURIComponent('Olá! Quero o plano '+n.toLowerCase()+' da Total Fitness.')+'">Quero esse</a></div>';
}).join('');

const week=[['Segunda',1,[['Step / Jump','19h']]],['Terça',2,[['Step / Jump','06h30'],['Dança','19h30']]],['Quarta',3,[['Funcional','19h']]],['Quinta',4,[['Dança','19h30']]],['Sexta',5,[['Consulte a recepção','']]]];
const d=new Date().getDay();
document.getElementById('week').innerHTML=week.map(([n,i,cl])=>'<div class="trow'+(i===d?' today':'')+'"><div class="dn c">'+n+'</div><div class="cls">'+cl.map(c=>'<div class="cl"><b>'+c[0]+'</b>'+(c[1]?'<span>'+c[1]+'</span>':'')+'</div>').join('')+'</div></div>').join('');

const I={
 mus:'<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
 car:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
 fun:'<circle cx="12" cy="14" r="6"/><path d="M9 8a3 3 0 0 1 6 0"/>',
 bio:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M12 13v4"/>',
 ar:'<path d="M3 7h18M3 12h18M7 17h10"/>',
 arm:'<rect x="4" y="3" width="7" height="18" rx="1"/><rect x="13" y="3" width="7" height="18" rx="1"/>',
 acc:'<circle cx="12" cy="4" r="2"/><path d="M12 7v6h5l2 6M8 10a6 6 0 1 0 7 9"/>',
 ele:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 9l3-3 3 3M9 15l3 3 3-3"/>'
};
const F=[['mus','Musculação'],['car','Área de cardio'],['fun','Funcional, dança, step e jump'],['bio','Balança de bioimpedância'],['ar','Ar-condicionado'],['arm','Armários e chuveiro'],['acc','Banheiro e espaço acessíveis']];
document.getElementById('feat').innerHTML=F.map(f=>'<div class="fi"><svg viewBox="0 0 24 24">'+I[f[0]]+'</svg><span>'+f[1]+'</span></div>').join('');

const H={0:['09–12h','domingo · hoje'],6:['08–12h','sábado · hoje']};
const t=H[d]||['05–22h','horário de hoje'];
document.getElementById('todayH').textContent=t[0];document.getElementById('todayD').textContent=t[1];
document.querySelectorAll('.hr').forEach(r=>{if(r.dataset.d.split(',').includes(String(d)))r.classList.add('on')});
