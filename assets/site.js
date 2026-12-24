const one=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const root=document.documentElement
function apply(t){root.dataset.theme=t;one('#mode').setAttribute('aria-label','Switch to '+(t==='dark'?'light':'dark')+' theme');one('#mode').innerHTML=one(t==='dark'?'#sun':'#moon').innerHTML}
apply(root.dataset.theme)
one('#mode').onclick=()=>{apply(root.dataset.theme==='dark'?'light':'dark');try{localStorage.setItem('pratik-theme',root.dataset.theme)}catch{}}
one('#menu').onclick=e=>{e.currentTarget.setAttribute('aria-expanded',one('nav').classList.toggle('open'))}
const dlg=one('dialog'),input=one('#query')
function search(){
 const results=one('#results'),words=input.value.toLowerCase().trim().split(/\s+/)
 results.replaceChildren()
 const items=JSON.parse(one('#index').textContent)
 for(let item of items.filter(v=>words.every(w=>(v.title+' '+v.topic+' '+v.body).toLowerCase().includes(w)))){
 const a=document.createElement('a'),span=document.createElement('small')
 a.href=item.url;a.textContent=item.title;span.textContent=item.topic;a.append(span);results.append(a)}
 if(!results.children.length)results.textContent='No matches. Try a topic or a shorter phrase.'
}
function openSearch(){dlg.showModal();search();input.focus();input.select()}
one('#find').onclick=openSearch
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Escape'){one('nav').classList.remove('open');one('#menu').setAttribute('aria-expanded','false')}})
one('#close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg&&(e.clientX<dlg.getBoundingClientRect().left||e.clientX>dlg.getBoundingClientRect().right||e.clientY<dlg.getBoundingClientRect().top||e.clientY>dlg.getBoundingClientRect().bottom))dlg.close()}
input.oninput=search
input.onkeydown=e=>{if(e.key==='Enter')one('#results a')?.click()}
all('.filters button').forEach(b=>b.onclick=()=>{
 all('.filters button').forEach(a=>{a.classList.toggle('chosen',a===b);a.setAttribute('aria-pressed',a===b)})
 all('.grid a').forEach(a=>a.hidden=b.innerText!=='All'&&b.innerText!==a.dataset.topic)
})
