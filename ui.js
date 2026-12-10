const input=document.querySelector('#q')
const cards=[...document.querySelectorAll('article')]
const filters=[...document.querySelectorAll('[data-filter]')]
function filterCards(){
 const terms=input.value.trim().toLowerCase().split(/\s+/)
 const category=filters.find(b=>b.ariaPressed==='true').dataset.filter
 let count=0
 for(const card of cards){
  const text=(card.dataset.search+' '+(card.dataset.alias||'')+' '+card.textContent).toLowerCase()
  card.hidden=(category!=='全部'&&category!==card.dataset.cat)||!terms.every(word=>text.includes(word))
  if(!card.hidden) count++
 }
 document.querySelector('#count').textContent=count+' 项'
 document.querySelector('#empty').hidden=count!==0
}
input?.addEventListener('input',filterCards)
for(const button of filters)button.onclick=()=>{
 for(const item of filters)item.ariaPressed=String(item===button)
 filterCards()
}
document.querySelector('#reset')?.addEventListener('click',()=>{input.value='';filters[0].click()})
for(const button of document.querySelectorAll('[data-copy]')){
  const label=button.textContent
  button.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(button.dataset.copy)
      button.textContent='已复制 ✓'
      setTimeout(()=>button.textContent=label,1800)
    }catch{window.prompt('请手动复制',button.dataset.copy)}
  }
}
