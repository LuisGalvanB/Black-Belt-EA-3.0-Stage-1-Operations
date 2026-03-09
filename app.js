(function(){
  const root=document.documentElement;
  const switchEl=document.getElementById('theme-switch');
  const btnOff=document.getElementById('btn-official');
  const btnAdj=document.getElementById('btn-adjusted');
  const table=document.getElementById('answers');
  const search=document.getElementById('search');
  const tbody=document.getElementById('answers-body');
  const setTheme=(light)=>{ if(light){root.classList.add('light');} else {root.classList.remove('light');} localStorage.setItem('bb_theme3', light?'light':'dark'); switchEl.checked=light; };
  const setView=(view)=>{ table.classList.remove('view-official','view-adjusted'); table.classList.add(view); localStorage.setItem('bb_view3', view); btnOff.setAttribute('aria-selected', String(view==='view-official')); btnAdj.setAttribute('aria-selected', String(view==='view-adjusted')); };
  const savedTheme=localStorage.getItem('bb_theme3'); if(savedTheme){ setTheme(savedTheme==='light'); } else { setTheme(window.matchMedia('(prefers-color-scheme: light)').matches); }
  const savedView=localStorage.getItem('bb_view3')||'view-official'; setView(savedView);
  switchEl.addEventListener('change', ()=> setTheme(switchEl.checked));
  btnOff.addEventListener('click', ()=> setView('view-official'));
  btnAdj.addEventListener('click', ()=> setView('view-adjusted'));
  const filterRows=()=>{ const q=(search.value||'').trim().toLowerCase(); const rows=[...tbody.querySelectorAll('tr')]; rows.forEach(r=>{ const cells=r.innerText.toLowerCase(); r.style.display = q? (cells.includes(q)?'':'none'):''; }); };
  search.addEventListener('input', filterRows);
})();
