const input=document.querySelector('.finder input');
const cards=Array.from(document.querySelectorAll('.tool'));
const matches=document.querySelector('#matches');
input.parentElement.hidden=false;
function filterTools(){
 const words=input.value.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
 let found=0;
 for(const card of cards){
  const description=(card.textContent+' '+card.dataset.tags).toLowerCase();
  card.hidden=!words.every(word=>description.includes(word));
  if(!card.hidden)found++;
 }
 matches.textContent=found===0?'No matching tools. Try “steel”, “pipe” or “bolt”.':'';
}
input.addEventListener('input',filterTools);
document.querySelector('#we-menu a[href="/#tools"]').addEventListener('click',()=>{
 input.value='';
 filterTools();
});
window.addEventListener('pageshow',filterTools);
