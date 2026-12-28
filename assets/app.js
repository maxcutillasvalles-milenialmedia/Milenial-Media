// Homepage category filter (progressive enhancement; site works without JS)
document.querySelectorAll('.filters button').forEach(function(btn){
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filters button').forEach(function(b){b.setAttribute('aria-pressed','false')});
    btn.setAttribute('aria-pressed','true');
    var f=btn.dataset.filter;
    document.querySelectorAll('#articles .card').forEach(function(card){
      card.style.display=(f==='all'||card.dataset.cat.includes(f))?'':'none';
    });
  });
});
