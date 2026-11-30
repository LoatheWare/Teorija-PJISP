const app=document.getElementById('app');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const fold=s=>s.toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const byCh=i=>PITANJA.filter(q=>q.c===i);

function home(){
  app.innerHTML=`<h1>PJISP – teorija</h1><p class="muted">Priprema za parcijalni iz programskog jezika C. ${PITANJA.length} pitanja u ${POGLAVLJA.length} poglavlja.</p>
  <a class="choice" href="#/rad"><b>Zadaci za rad</b><span>Biraš oblast, zaokružuješ odgovore i na kraju proveriš rezultat.</span></a>
  <a class="choice" href="#/reseno"><b>Rešeni zadaci</b><span>Sva pitanja sa tačnim odgovorom i kratkim obrazloženjem. Ima pretraga.</span></a>`;
}

function rad(){
  app.innerHTML=`<a class="back" href="#/">← Početna</a><h1>Zadaci za rad</h1>
  <div class="sim"><p><b>Simulacija ispita</b><br><span class="muted">Nasumična pitanja iz svih poglavlja.</span></p>
  <select id="n"><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option><option selected>10</option></select>
  <button id="go">Počni</button></div>
  <h2>Po poglavljima</h2>
  ${POGLAVLJA.map((p,i)=>`<a class="row" href="#/rad/${i}"><span>${esc(p)}</span><em>${byCh(i).length}</em></a>`).join('')}`;
  document.getElementById('go').onclick=()=>location.hash='#/ispit/'+document.getElementById('n').value;
}

function quiz(title,items,back,again){
  const qs=items.map(q=>({q,o:shuf(q.o)}));
  app.innerHTML=`<a class="back" href="${back}">← Nazad</a><h1>${esc(title)}</h1><div id="res"></div>
  <form id="f">${qs.map((x,i)=>`<div class="q"><p class="qt"><span class="n">${i+1}.</span> ${esc(x.q.q)}</p>${x.o.map(o=>`<label class="opt"><input type="radio" name="q${i}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}<p class="exp" hidden></p></div>`).join('')}
  <div class="bar"><span class="muted" id="cnt">0 / ${qs.length}</span><button type="submit">Proveri odgovore</button></div></form>`;
  const f=document.getElementById('f');
  f.onchange=()=>document.getElementById('cnt').textContent=f.querySelectorAll('input:checked').length+' / '+qs.length;
  f.onsubmit=e=>{
    e.preventDefault();let ok=0;
    f.querySelectorAll('.q').forEach((card,i)=>{
      const c=qs[i].q.o[0];
      card.querySelectorAll('input').forEach(inp=>{inp.disabled=true;const l=inp.parentElement;if(inp.value===c)l.classList.add('ok');else if(inp.checked)l.classList.add('bad')});
      const ch=card.querySelector('input:checked');if(ch&&ch.value===c)ok++;
      const p=card.querySelector('.exp');if(qs[i].q.e){p.textContent=qs[i].q.e;p.hidden=false}
    });
    f.querySelector('.bar').remove();
    const r=document.getElementById('res');
    r.className='res';r.innerHTML=`<b>Tačno ${ok} od ${qs.length} (${Math.round(ok/qs.length*100)}%)</b><button id="again">${again.label}</button><a class="btn ghost" href="${back}">Nazad</a>`;
    document.getElementById('again').onclick=again.fn;
    window.scrollTo({top:0,behavior:'smooth'});
  };
}

function reseno(){
  let ch=-1,term='';
  app.innerHTML=`<a class="back" href="#/">← Početna</a><h1>Rešeni zadaci</h1>
  <input id="s" type="search" placeholder="Pretraži pitanje, odgovor ili ključnu reč…" autocomplete="off">
  <div class="chips" id="chips"></div><p class="muted" id="info"></p><div id="list"></div>`;
  const chips=document.getElementById('chips');
  chips.innerHTML=['Sva poglavlja',...POGLAVLJA].map((p,i)=>`<button class="chip" data-c="${i-1}">${esc(p)}</button>`).join('');
  const draw=()=>{
    chips.querySelectorAll('.chip').forEach(b=>b.classList.toggle('on',+b.dataset.c===ch));
    const t=fold(term.trim());
    const res=PITANJA.filter(q=>(ch<0||q.c===ch)&&(!t||fold(q.q+' '+q.o[0]+' '+q.e).includes(t)));
    document.getElementById('info').textContent=res.length+' pitanja';
    let h='';
    POGLAVLJA.forEach((p,i)=>{
      const g=res.filter(q=>q.c===i);if(!g.length)return;
      h+=`<h2>${esc(p)} <small>${g.length}</small></h2>`+g.map(q=>`<article class="item"><p class="qt">${esc(q.q)}</p><p class="ans">${esc(q.o[0])}</p>${q.e?`<p class="exp">${esc(q.e)}</p>`:''}</article>`).join('');
    });
    document.getElementById('list').innerHTML=h||'<p class="muted">Nema rezultata.</p>';
  };
  chips.onclick=e=>{if(e.target.dataset.c!==undefined){ch=+e.target.dataset.c;draw()}};
  document.getElementById('s').oninput=e=>{term=e.target.value;draw()};
  draw();
}

function route(){
  const [,a,b]=location.hash.split('/');
  window.scrollTo(0,0);
  if(a==='rad'&&b!==undefined&&POGLAVLJA[+b]){
    const go=()=>quiz(POGLAVLJA[+b],shuf(byCh(+b)),'#/rad',{label:'Ponovi',fn:go});go();
  }else if(a==='ispit'){
    const n=Math.min(+b||10,PITANJA.length);
    const go=()=>quiz('Simulacija ispita',shuf(PITANJA).slice(0,n),'#/rad',{label:'Nova simulacija',fn:go});go();
  }else if(a==='rad')rad();
  else if(a==='reseno')reseno();
  else home();
}
window.addEventListener('hashchange',route);
route();
