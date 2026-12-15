(()=> {
 const bar=document.getElementById('workshop-nav');
 const toggle=bar.querySelector('button');
 const tools=bar.querySelector('details');
 const expanded=()=>toggle.getAttribute('aria-expanded')==='true';
 function close(){
   tools.open=false;
   toggle.setAttribute('aria-expanded','false');
 }
 toggle.addEventListener('click',()=>{
   if(expanded())close();
   else {toggle.setAttribute('aria-expanded','true');tools.open=true;}
 });
 document.addEventListener('click',e=>{
   if(!bar.contains(e.target)||e.target.closest('a'))close();
   else if(!tools.contains(e.target)&&!toggle.contains(e.target))tools.open=false;
 });
 document.addEventListener('keydown',e=>{
   if(e.key!=='Escape')return;
   if(expanded()){close();toggle.focus();}
   else if(tools.open){close();tools.querySelector('summary').focus();}
 });
 bar.addEventListener('focusout',e=>{if(e.relatedTarget&&!bar.contains(e.relatedTarget))close()});
 matchMedia('(max-width:900px)').addEventListener('change',close);
})();
