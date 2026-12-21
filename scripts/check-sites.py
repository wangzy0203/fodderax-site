"""Check routes and generated text. Build disposable text-only copies without production media."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin,urlsplit,unquote
from tempfile import TemporaryDirectory
import json,sys,os,stat,hashlib,re,subprocess,shutil,zipfile
import xml.etree.ElementTree as ET

repo=Path(__file__).resolve().parents[1]
bases={'main':('https://www.fodderax.com',''),'pages':('https://wangzy0203.github.io','/fodderax-site')}
video='https://media.fodderax.com/explainers'
legacy_pages={
    'ar/index.html',
    'ar/feed-pellet-production-line/index.html',
    'ar/silage-baler-wrapper/index.html',
    'ar/thank-you/index.html',
    'ar/tmr-feed-mixer/index.html',
    'ru/index.html',
    'ru/linii-granulirovaniya-kombikorma/index.html',
    'ru/press-podborshchiki-silosa/index.html',
    'ru/smesiteli-kormorazdatchiki-tmr/index.html',
    'ru/thank-you/index.html',
}

def need(ok,msg):
    if not ok:raise ValueError(msg)
def sha(b):return hashlib.sha256(b).hexdigest()
def stamp(b):return [len(b),sha(b)]
def files(root):
    need(root==root.resolve(strict=True) and root.is_dir(),'bad root')
    for item in sorted(root.iterdir()):
        need(item.name not in ('_archive','.git') and not item.name.endswith('.meta.json'),'excluded name')
        st=item.lstat()
        if stat.S_ISDIR(st.st_mode):
            need(any(item.iterdir()),'empty folder')
            yield from files(item)
        else:
            need(stat.S_ISREG(st.st_mode) and st.st_nlink==1,'non-regular file')
            yield item
def inventory(root):return {p.relative_to(root).as_posix():stamp(p.read_bytes()) for p in files(root)}

class Links(HTMLParser):
    def __init__(self,check):
        super().__init__();self.visit=check
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        for k,v in attrs:
            if not v:continue
            if k in ('href','src','action','poster'):self.visit(v,tag=='form' and k=='action')
            if k=='srcset':
                for part in v.split(','):self.visit(part.strip().split()[0])
        if tag=='meta' and (a.get('property')=='og:image' or a.get('name')=='twitter:image'):
            self.visit(a['content'])

def scan(root,site,c):
    domain,base=bases[site];texts=c['text'][site];known=set(texts)|set(c['media'])
    observed=inventory(root)
    known=set(observed)|set(c['media'])
    normalized=observed.copy()
    need(normalized.keys()==texts.keys(),'text routes or unexpected output '+str(sorted(observed.keys()^texts.keys())[:12]))
    seen=[];movies=set();html=0;legacy=[]
    for name in observed:
        url=domain+base+'/'+name
        def link(ref,form=False):
            q=urlsplit(urljoin(url,ref))
            if q.netloc!=urlsplit(domain).netloc:return
            p=unquote(q.path)
            need(p.startswith(base+'/'),'base path '+name)
            rel=p[len(base)+1:]+('index.html' if p.endswith('/') else '')
            if rel=='service/index.html' and name in legacy_pages and p==base+'/service/':
                legacy.append(name)
                return
            need(rel in known or (form and rel=='api/inquiry.php'),'unknown reference '+name+' '+rel)
            seen.append(rel)
        s=(root/name).read_text('utf8')
        if name not in legacy_pages:
            need('/service/' not in s,'retired URL in '+name)
        if name.endswith('.html'):
            html+=1;parser=Links(link);parser.feed(s);parser.close()
            normalized[name]=stamp(s.encode())
            movies.update(re.findall(r'https://media\.fodderax\.com/[\w./-]+\.mp4',s))
        if name.endswith('.xml'):
            for loc in ET.fromstring(s).iterfind('.//{*}loc'):
                need(loc.text.startswith(domain+base+'/'),'sitemap origin');link(loc.text)
        if name in ('llms.txt','llms-full.txt'):
            for k in c['books']:
                ref=domain+base+'/'+k
                need(s.count(ref)==1,'book links');link(ref)
    want={f'{video}/{i:02d}-{v}p.mp4' for i in range(1,7) for v in (720,1080)} if site=='main' else set()
    need(len(legacy)==19 and set(legacy)==legacy_pages,'legacy locale coverage')
    need(html==99 and movies==want and set(c['books']+c['mill'])<=set(seen),'coverage')
    mismatch=[k for k in texts if texts[k]!=normalized[k]]
    need(not mismatch,'text drift '+str(mismatch[:3]))
    print(json.dumps(dict(site=site,html=html,text=len(texts),references=len(seen),unique=len(set(seen)),form_actions=seen.count('api/inquiry.php'),
        redirects=len(legacy),matching_media_paths=len(set(seen)&set(c['media'])),media_bytes_checked=0,mp4_urls=len(movies),deployable=False)))

def check_text(parent,c):
    # No production build flag can enable this check. Only the throwaway copy omits staging.
    for site,(domain,base) in bases.items():
        with TemporaryDirectory(dir=parent,prefix='text-only-') as td:
            app=Path(td);public=app/'public';public.mkdir()
            for k in ['package.json','package-lock.json','tsconfig.json','astro.config.mjs','public/robots.txt']:
                src=repo/k
                need(src.resolve(strict=True)==src and stamp(src.read_bytes())==c['inputs'][k],'input '+k)
                shutil.copyfile(src,app/k)
            for sub in ['src','scripts']:
                for src in files(repo/sub):
                    key=src.relative_to(repo).as_posix()
                    if key in ('scripts/check-sites.py','scripts/pages.py','scripts/check-inputs.json'):continue
                    need(src.suffix in ('.ts','.astro','.mjs','.css','.json','.py','.js','.md','.d.ts'),'source type')
                    src.read_text('utf8')
                    dst=app/key;dst.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src,dst)
            for k in ['scripts/mill-images.json','scripts/site-assets.mjs','scripts/machine-videos.mjs']:
                need(stamp((app/k).read_bytes())==c['inputs'][k],'asset declaration')
            need(stamp((repo/'public/vendor/cutaway/index.js').read_bytes())==c['inputs']['public/vendor/cutaway/index.js'],'cutaway module')
            config=app/'astro.config.mjs';line='await stageAssets(from, vite.build.outDir);'
            code=config.read_text()
            need(code.count(line)==1,'staging hook')
            gate="if (!approvalFile || Object.keys(films).length !== 8)"
            need(code.count(gate)==1,'machine hook')
            config.write_text(code.replace(gate,"if (Object.keys(films).length !== 0)").replace(line,'/* isolated reference check, no asset bytes */'))
            modules=repo/'node_modules'
            need(modules.resolve()==modules,'modules')
            shutil.copytree(modules,app/'node_modules',symlinks=True,ignore=shutil.ignore_patterns('.astro','.cache','.vite','.vite-temp','_archive','*.meta.json'))
            env=dict(PATH=os.environ['PATH'],HOME=td,TMPDIR=td,LANG='en_US.UTF-8',ASTRO_TELEMETRY_DISABLED='1',
                SITE_URL=domain,BASE_PATH=base or '/',npm_config_offline='true')
            if site=='main':env.update(PUBLIC_VIDEO_BASE_URL=video,VERIFIED_VIDEO_BASE_URL=video)
            subprocess.run(['node','scripts/astro-build.mjs'],cwd=app,env=env,check=True,timeout=240)
            scan(app/'dist',site,c)


if __name__ == '__main__':
    parent=Path(os.environ['RUNNER_TEMP'])
    need(sys.argv[1:]==['check'] and parent.is_absolute() and not parent.is_relative_to(repo),'check only')
    check_text(parent,json.loads((repo/'scripts/check-inputs.json').read_text()))
