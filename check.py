from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree
import json
class Check(HTMLParser):
    def handle_starttag(self,tag,attrs):
        d=dict(attrs)
        if tag=='h1':self.heads+=1
        for k in ('href','src'):
            v=d.get(k,'')
            if v and not v.startswith(('https://','http://','#','mailto:','data:')):
                assert (out/v.split('#')[0]).is_file(),(f,v)
        if tag=='iframe': assert v.startswith('https://www.youtube-nocookie.com/embed/'),v
out=Path('dist')
for f in out.glob('*.html'):
    s=f.read_text(encoding='utf-8')
    p=Check()
    p.heads=0
    p.feed(s)
    assert p.heads>=1 and 'Pratik Sarkar' in s,f
    assert 'Rik’s AI Lab' not in s
    for row in json.loads(s.split('id="index" type="application/json">')[1].split('</script>')[0]):
        assert (out/row['url']).is_file(),row['url']
assert len(ElementTree.parse(out/'feed.xml').findall('./channel/item'))==len(list(out.glob('post-*.html')))
print('Checked pages, search index, local links, author and RSS.')
