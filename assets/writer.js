(()=>{
const $=s=>document.getElementById(s),ids=['postTitle','desc','topic','postDate','cover','video','bodyText'],key='pratik-blog-draft-v1'
const msg=s=>$('status').textContent=s
function idForVideo(value){
 const raw=value.trim(),ok=x=>/^[\w-]{11}$/.test(x||'')
 if(!raw)return ''
 if(ok(raw))return raw
 try{
 const u=new URL(raw.match(/^https?:\/\//i)?raw:'https://'+raw),host=u.hostname.replace(/^(www\.|m\.|music\.)/,'')
 if(!['youtu.be','youtube.com','youtube-nocookie.com'].includes(host))return null
 let id=host==='youtu.be'?u.pathname.split('/')[1]:u.pathname==='/watch'?u.searchParams.get('v'):u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1]
 if(ok(id))return id
 }catch{}
 return null
}
const today=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
$('postDate').value=today()
try{let data=JSON.parse(localStorage.getItem(key)||'{}');for(let id of ids)if(typeof data[id]==='string')$(id).value=data[id]}catch{}
function save(){
 $('draft').hidden=true
 try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(ids.map(id=>[id,$(id).value]))));msg('Draft saved in this browser.')}catch{msg('Browser storage is unavailable. Download your draft before leaving.')}
}
$('composer').oninput=save
function insert(s){let area=$('bodyText');area.setRangeText(s,area.selectionStart,area.selectionEnd,'end');area.focus();save()}
$('table').onclick=()=>insert('\n\n## Results\n\n| Model | Precision | Recall | F1 |\n|:--|--:|--:|--:|\n| Baseline | — | — | — |\n| Candidate | — | — | — |\n\n')
$('code').onclick=()=>insert('\n\n```python\n# Insert your code\n```\n\n')
function make(){
 const id=idForVideo($('video').value)
 if(id===null){msg('Enter a valid YouTube URL or an 11-character video ID.');$('video').focus();return}
 if(!$('composer').reportValidity())return
 let data={title:$('postTitle').value.trim(),summary:$('desc').value.trim(),topic:$('topic').value.trim(),date:$('postDate').value,cover:$('cover').value}
 if(!data.title||!data.topic||!data.summary||!$('bodyText').value.trim()){msg('Complete the title, summary, topic and article.');return}
 if(id)data.youtube=id
 const name=data.date+'-'+(data.title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').slice(0,68).replace(/^-+|-+$/g,'')||'article')+'.qmd'
 const src=['---',...Object.entries(data).map(([k,v])=>k+': '+JSON.stringify(v)),'---','',$('bodyText').value.trim(),''].join('\n')
 return {name,src,id}
}
$('composer').onsubmit=e=>{
 e.preventDefault();const p=make();if(!p)return
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([p.src],{type:'text/plain;charset=utf-8'}));a.download=p.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 msg('Download requested for '+p.name+'. Upload it to posts/ to publish.')
}
$('copy').onclick=async()=>{const p=make();if(!p)return
 try{await navigator.clipboard.writeText(p.src);msg('Source copied. Use posts/'+p.name+' on GitHub.')}catch{msg('Clipboard unavailable. Download the .qmd file instead.')}}
$('clear').onclick=()=>{if(!confirm('Remove this browser’s local draft?'))return;$('composer').reset();$('postDate').value=today();$('draft').hidden=true;try{localStorage.removeItem(key)}catch{}msg('Draft cleared.')}
$('preview').onclick=()=>{
 const el=$('draft');if(!el.hidden){el.hidden=true;return}
 const id=idForVideo($('video').value)
 if(id===null){msg('Please check the YouTube link.');return}
 el.replaceChildren()
 function add(tag,s,parent=el){const a=document.createElement(tag);a.textContent=s;parent.append(a);return a}
 add('span',$('topic').value).className='topic';add('h2',$('postTitle').value||'Untitled')
 let block=null,table=null
 for(let line of $('bodyText').value.split('\n')){
 if(line.startsWith('```')){block=block?null:add('pre','');continue}
 if(block){block.textContent+=line+'\n';continue}
 if(line.trim().startsWith('|')){
 if(/^[:|\s-]+$/.test(line))continue
 const head=!table;table=table||add('table','');let row=add('tr','',table)
 for(let t of line.trim().slice(1).replace(/\|$/,'').split('|'))add(head?'th':'td',t.trim(),row)
 continue}
 table=null
 if(line.trim())add(line.startsWith('## ')?'h3':'p',line.replace(/^## /,''))
 }
 if(id){const frame=add('iframe','');frame.title='Video demo';frame.allowFullscreen=true;frame.src='https://www.youtube-nocookie.com/embed/'+id}
 el.hidden=false;el.scrollIntoView({block:'nearest'});msg('Preview only. Click Preview draft again to close it.')
}
})()
