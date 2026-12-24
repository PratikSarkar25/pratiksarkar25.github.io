"""Build the portable site. Quarto renders posts, Python supplies navigation and listings."""
from pathlib import Path
import json, yaml, subprocess, shutil, datetime, re, html, math
from xml.sax.saxutils import escape
base=Path(__file__).resolve().parent
import os
os.chdir(base)
out=Path('dist')
out.mkdir(exist_ok=True)
for p in out.glob('*.html'):p.unlink()
shutil.copytree('assets',out/'assets',dirs_exist_ok=True)
gh='https://github.com/PratikSarkar25'
website='https://pratiksarkar25.github.io'
brand="Pratik’s AI Blog"
icons={
'github':'<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.63 22.41c.58.1.79-.25.79-.56v-2.2c-3.21.69-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.47.11-3.06 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.77 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.24 2.77.12 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.06.78 2.14v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z"/>',
'moon':'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
'find':'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
'menu':'<path d="M2 5h20M2 12h20M2 19h20"/>','close':'<path d="m5 5 14 14M5 19 19 5"/>'}
def icon(key):return '<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[key]+'</svg>'
def esc(s):return html.escape(str(s))
def url(p):return 'post-'+p['slug']+'.html'
def art(p):return f'<div class="art"><canvas aria-hidden="true" data-art="{p["cover"]}"></canvas></div>'
def meta(p,author=False):
    return '<div class="meta">'+('<span>Pratik Sarkar</span>' if author else '')+f'<span>{p["date"]:%b %d, %Y}</span><span>{p["mins"]} min read</span></div>'
def card(p):
    return f'<a class="card" data-topic="{esc(p["topic"])}" href="{url(p)}">{art(p)}<div class="topic">{esc(p["topic"])}</div><h3>{esc(p["title"])}</h3><p>{esc(p["summary"])}</p>{meta(p)}</a>'
def grid(ps):return '<div class="grid">'+''.join(map(card,ps))+'</div>'
def intro(title):return f'<div class="intro"><h1 class="headline">{esc(title)}</h1></div>'
def video(v):
    if not v:return ''
    if not re.fullmatch(r'[a-zA-Z0-9_-]{11}',v):raise ValueError('Use an eleven-character YouTube video ID')
    return f'<h2>Video demo</h2><iframe loading="lazy" title="Video demonstration" src="https://www.youtube-nocookie.com/embed/{v}" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe><a href="https://youtu.be/{v}">Watch on YouTube</a>'
def render(f):
    if shutil.which('quarto'):
        return (Path('_rendered')/f.with_suffix('.html')).read_text(encoding="utf-8")
    return subprocess.check_output(['pandoc','--from=markdown','--to=html5','--mathml','--no-highlight',str(f)],text=True)
if shutil.which('quarto'):subprocess.run(['quarto','render'],check=True)
else:print('Quarto unavailable. Using Pandoc for Markdown and math.')
posts=[]
for f in sorted(Path('posts').glob('*.qmd')):
    _,front,body=re.split(r'^---[ 	]*$',f.read_text(encoding='utf-8-sig'),maxsplit=2,flags=re.M)
    p=yaml.safe_load(front)
    if p.get('draft'):continue
    assert re.fullmatch('[a-z0-9-]+',f.stem)
    p.update(slug=f.stem,mins=max(1,math.ceil(len(body.split())/190)),body=render(f),date=datetime.date.fromisoformat(str(p['date'])))
    if p.get('cover') not in ('video','cluster','threshold','signal'):p['cover']='signal'
    posts.append(p)
posts.sort(key=lambda p:(p['date'],p['slug']),reverse=True)
featured=next((p for p in posts if p.get('featured')),posts[0])
index=[dict(url=url(p),title=p['title'],topic=p['topic'],body=re.sub('<[^>]*>',' ',p['body'])) for p in posts]
index+= [dict(url='projects.html',title='Projects',topic='Portfolio',body='Claim Lens VideoChat3 Distributed Llama Log Analysis'),dict(url='about.html',title='About Pratik Sarkar',topic='About',body='GitHub')]
def page(slug,title,content,tab='',desc='Pratik Sarkar writes about AIOps, deep learning and computer vision.'):
    nav=''.join('<a href="'+s.lower()+'.html"'+(' class="current" aria-current="page"' if s==tab else '')+'>'+s+'</a>' for s in ['Articles','Projects','Experiments','About'])
    htmlpage=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{esc(title)}{'' if slug=='index' else ' | '+brand}</title><meta name="description" content="{esc(desc)}"><link rel="icon" href="assets/favicon.svg"><link rel="alternate" type="application/rss+xml" href="feed.xml" title="{brand}"><link rel="stylesheet" href="assets/blog.css"><script>try{{document.documentElement.dataset.theme=localStorage.getItem('pratik-theme')||'light'}}catch{{}}</script></head>
<body><header><div class="shell bar"><a href="index.html" class="wordmark"><span class="mark" aria-hidden="true"><i></i><i></i><i></i></span>{brand}</a><nav>{nav}</nav>
<div class="actions"><button id="find" aria-label="Search posts" title="Search (Ctrl+K)">{icon('find')}</button><button id="mode" aria-label="Switch theme">{icon('moon')}</button><a href="{gh}" aria-label="Pratik on GitHub">{icon('github')}</a><button id="menu" aria-expanded="false" aria-label="Navigation">{icon('menu')}</button></div></div></header>
<main class="shell">{content}</main>
<footer><div class="shell row"><span>© 2026 Pratik Sarkar</span><div><a href="{gh}">GitHub</a><a href="feed.xml">RSS</a><a href="write.html">Write a post</a></div></div></footer>
<dialog aria-labelledby="searchlabel"><div class="row"><h2 id="searchlabel">Search</h2><button aria-label="Close search" id="close">{icon('close')}</button></div><input type="search" id="query" placeholder="Search articles and projects" aria-label="Search articles and projects"><div id="results"></div></dialog>
<template id="sun">{icon('sun')}</template><template id="moon">{icon('moon')}</template>
<script id="index" type="application/json">{json.dumps(index).replace('<',chr(92)+'u003c')}</script>
<script src="assets/site.js"></script><script src="assets/art.js"></script></body></html>'''
    (out/(slug+'.html')).write_text(htmlpage,encoding='utf-8')
p=featured
others=[a for a in posts if a!=p][:3]
page('index',brand,f'''<section class="hero"><div><div class="tagline">Featured article</div><h1><a href="{url(p)}">{esc(p['title'])}</a></h1><p class="summary">{esc(p['summary'])}</p>{meta(p,True)}<a class="button" href="{url(p)}">Read article</a></div><a href="{url(p)}" aria-label="Read {esc(p['title'])}" class="art"><canvas aria-hidden="true" data-art="{p['cover']}"></canvas></a></section>
<section class="section"><div class="row"><h2>Latest articles</h2><a class="all" href="articles.html">View all articles</a></div>{grid(others)}</section>''')
filters=''.join(f'<button aria-pressed="false">{esc(t)}</button>' for t in sorted(set(p['topic'] for p in posts)))
page('articles','Articles',intro('Articles')+'<div class="filters"><button class="chosen" aria-pressed="true">All</button>'+filters+'</div>'+grid(posts),'Articles')
page('experiments','Experiments',intro('Experiments')+grid([p for p in posts if p['topic']=='Experiments']),'Experiments')
for p in posts:
    repo=f'<a class="button" href="{gh}/{esc(p["repo"])}">{icon("github")} View project on GitHub</a>' if p.get('repo') else ''
    page('post-'+p['slug'],p['title'],f'''<article class="prose"><div class="topic">{esc(p['topic'])}</div><h1 class="headline">{esc(p['title'])}</h1>{meta(p,True)}{art(p)}{p['body']}{video(p.get('youtube'))}{repo}</article>''','Articles',p['summary'])
projectinfo=[('LLM Log Analyzer','log-analysis','A system for answering questions about logs using direct lookup, Drain parsing, semantic clustering, and context retrieval.'),('VideoChat3','video-understanding','A joint course project with Rik Halder exploring video question answering through a Gradio interface and pretrained multimodal models.'),('Distributed Llama','distributed-inference','An investigation of model partitioning, quantization and network communication across low-resource devices.'),('Claim Lens',None,'A vehicle damage assessment project exploring how to connect damage localization with repair recommendations.')]
projecthtml=''
for name,slug,desc in projectinfo:
    p=next((x for x in posts if x['slug']==slug),None)
    repo=p.get('repo','') if p else 'Claim-Lens-Autonomous-Damage-Evaluator' if not slug else ''
    links=(f'<a href="{url(p)}">Read article</a>' if p else '')+(f'<a href="{gh}/{repo}">GitHub repository</a>' if repo else '')
    projecthtml+=f'<section class="project"><h2>{name}</h2><div><p>{desc}</p>{links}</div></section>'
page('projects','Projects',intro('Projects')+projecthtml,'Projects')
page('about','Pratik Sarkar',f'''<article class="prose"><h1 class="headline">Hi, I’m Pratik Sarkar.</h1><p>I’m pursuing an MS in Data Science and Artificial Intelligence at RKMVERI. I also hold an MSc in Mathematics, with a specialization in biomathematics.</p><p>I write about how AI systems behave in practice. Which log entries help explain an outage? Can a model tell which action happened first in a video? How much time does a network transfer add to inference?</p><p>On this blog I share <a href="projects.html">my projects</a>, <a href="experiments.html">reproducible experiments</a> and <a href="articles.html">technical notes</a>. You can follow new posts via <a href="feed.xml">RSS</a>.</p><a class="button" href="{gh}">{icon('github')} PratikSarkar25</a></article>''','About')
page('write','Write a post',Path('writer.html').read_text(encoding="utf-8"))
feed=''.join(f'<item><title>{escape(p["title"])}</title><link>{website}/{url(p)}</link><guid>{website}/{url(p)}</guid><description>{escape(p["summary"])}</description></item>' for p in posts)
(out/'feed.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>{brand}</title><link>{website}/</link><description>Articles by Pratik Sarkar</description>{feed}</channel></rss>', encoding='utf-8')
print('Rendered',len(posts),'articles')
