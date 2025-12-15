document.addEventListener('DOMContentLoaded',function(){
  // Set current year in footer
  const y=document.getElementById('year');
  if(y) y.textContent=new Date().getFullYear();

  // Learn more button scrolls to About
  const btn=document.getElementById('moreBtn');
  if(btn){
    btn.addEventListener('click',()=>{
      document.getElementById('about').scrollIntoView({behavior:'smooth'});
    });
  }
});
