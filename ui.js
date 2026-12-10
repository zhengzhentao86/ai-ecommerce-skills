const input=document.querySelector('#q')
const cards=[...document.querySelectorAll('article')]
input?.addEventListener('input',()=>{
  const terms=input.value.toLowerCase().trim().split(/\s+/)
  let count=0
  for(const card of cards){
    const text=(card.dataset.search+card.textContent).toLowerCase()
    card.hidden=!terms.every(word=>text.includes(word))
    if(!card.hidden) count++
  }
  document.querySelector('#count').textContent=String(count).padStart(2,'0')+' SKILLS'
  document.querySelector('#empty').hidden=count!==0
})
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
