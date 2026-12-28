// Homepage filter + search (progressive enhancement)
(function(){
  var filter='all',query='';
  function apply(){
    document.querySelectorAll('#articles .card').forEach(function(card){
      var okF=(filter==='all'||card.dataset.cat.includes(filter));
      var okQ=(!query||(card.dataset.title||'').includes(query));
      card.style.display=(okF&&okQ)?'':'none';
    });
  }
  document.querySelectorAll('.filters button').forEach(function(btn){
    btn.addEventListener('click',function(){
      document.querySelectorAll('.filters button').forEach(function(b){b.setAttribute('aria-pressed','false')});
      btn.setAttribute('aria-pressed','true');filter=btn.dataset.filter;apply();
    });
  });
  var s=document.getElementById('search');
  if(s)s.addEventListener('input',function(){query=s.value.trim().toLowerCase();apply();});
})();
