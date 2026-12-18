"""Manual Pages gate. The receipt must be provisioned independently of this repository."""
import hashlib, json, os, re, subprocess, sys, zipfile
from pathlib import Path
from tempfile import TemporaryDirectory

def need(ok, why):
    if not ok:
        raise ValueError(why)

def authorize(e):
    need(e.get('GITHUB_EVENT_NAME') == 'workflow_dispatch' and
         e.get('GITHUB_REF') == 'refs/heads/main' and e.get('GITHUB_RUN_ATTEMPT') == '1' and
         e.get('GITHUB_REPOSITORY') == 'wangzy0203/fodderax-site', 'manual main only, no reruns')
    need(e.get('PAGES_RECEIPT'), 'NO APPROVED PAGES SOURCE')
    a = json.loads(e['PAGES_RECEIPT'])
    need(a['release'] == e['RELEASE'] and re.fullmatch(r'[A-Za-z0-9._-]{1,80}',a['release']) and
         a['target'] == 'https://wangzy0203.github.io/fodderax-site/' and
         a['dispatch_sha'] == e['GITHUB_SHA'] and a['dispatch_run'] == e['GITHUB_RUN_ID'] and
         all(re.fullmatch('[1-9][0-9]{0,19}',a[k]) for k in ('artifact','run','dispatch_run')) and
         re.fullmatch('[a-f0-9]{40}',a['producer_commit']) and
         re.fullmatch('[a-f0-9]{64}',a['zip_sha256']) and 0 < a['zip_length'] < 150000000,
         'invalid or stale receipt')
    need(subprocess.check_output(['git','rev-parse','HEAD'],text=True).strip() == a['dispatch_sha'],'stale main')
    return a

def unpack(parent,a):
    source = parent/'incoming'
    need(source.resolve(strict=True) == source and [p.name for p in source.iterdir()] == ['pages-static.zip'],'one artifact')
    p = source/'pages-static.zip'
    need(p.resolve(strict=True) == p and p.is_file() and p.stat().st_nlink == 1 and
         p.stat().st_size == a['zip_length'] and hashlib.sha256(p.read_bytes()).hexdigest() == a['zip_sha256'],'wrong artifact')
    dest = parent/'pages-release'
    need(not dest.exists() and not dest.is_symlink(),'dirty target')
    with TemporaryDirectory(dir=parent) as td,zipfile.ZipFile(p) as z:
        root = Path(td)/'site'
        keys = z.namelist()
        need(len(keys) == len(set(k.casefold() for k in keys)) == a['count'] and
             sum(f.file_size for f in z.infolist()) < 250000000 and 'index.html' in keys,'member list')
        for f in z.infolist():
            k = f.filename
            need(all(re.fullmatch(r'[\w-][\w.-]*',s) for s in k.split('/')) and
                 f.external_attr>>16 == 0o100644 and Path(k).suffix.lower() in
                 {'.html','.css','.js','.txt','.xml','.jpg','.jpeg','.webp','.svg','.png','.pdf','.ttf','.woff','.woff2','.ico'},'unsafe member')
            path = root/k
            path.parent.mkdir(parents=True,exist_ok=True)
            path.write_bytes(z.read(f))
        need(a['target'] in (root/'index.html').read_text(),'wrong site')
        root.rename(dest)

if __name__ == '__main__':
    e = os.environ
    a = authorize(e)
    if sys.argv[1] == 'authorize':
        status = f"run={a['run']}\nartifact={a['artifact']}\nproducer={a['producer_commit']}\n"
    else:
        need(sys.argv[1]=='verify','mode')
        unpack(Path(e['RUNNER_TEMP']),a)
        status = 'ready=true\n'
    with open(e['GITHUB_OUTPUT'],'a') as out:
        out.write(status)
