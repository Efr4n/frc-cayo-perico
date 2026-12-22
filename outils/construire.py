"""Expand image tokens in index.src.html into responsive <picture> markup."""
import hashlib, html, json, pathlib, re

ICI = pathlib.Path(__file__).resolve().parent
SITE = ICI.parent / 'site'

M = json.loads((ICI / 'images.json').read_text(encoding='utf-8'))
SRC = (ICI / 'index.src.html').read_text(encoding='utf-8')
A = lambda s: html.escape(s, quote=True)


def srcset(name):
    return ', '.join(f'assets/img/{name}-{w}.webp {w}w' for w, h in M[name]['sizes'])


def img_tag(name, alt, sizes, cls, opts):
    w, h = M[name]['sizes'][0]
    small = M[name]['sizes'][-1][0]
    attrs = [
        f'src="assets/img/{name}-{small}.webp"',
        f'srcset="{srcset(name)}"',
        f'sizes="{A(sizes)}"',
        f'width="{w}" height="{h}"',
        f'alt="{A(alt)}"',
        'decoding="async"',
        'loading="eager"' if 'eager' in opts else 'loading="lazy"',
    ]
    if 'high' in opts:
        attrs.append('fetchpriority="high"')
    if cls:
        attrs.insert(0, f'class="{A(cls)}"')
    if 'parallax' in opts:
        attrs.append('data-parallax')
    return '<img ' + ' '.join(attrs) + '>'


def pic(m):
    parts = m.group(1).split('|')
    name, alt, sizes = parts[0], parts[1], parts[2]
    cls = parts[3] if len(parts) > 3 else ''
    opts = parts[4].split() if len(parts) > 4 else []
    if alt == '""':
        alt = ''
    portrait = next((o.split('=', 1)[1] for o in opts if o.startswith('portrait=')), None)
    tag = img_tag(name, alt, sizes, cls, opts)
    if not portrait:
        return f'<picture>{tag}</picture>'
    return (f'<picture><source media="(orientation: portrait) and (max-width: 900px)" '
            f'srcset="{srcset(portrait)}" sizes="100vw">{tag}</picture>')


def gal(m):
    name, full, alt, cap = m.group(1).split('|')
    fw, fh = M['full-' + full]['sizes'][0]
    ratio = M[name]['ratio']
    shape = 'wide' if ratio >= 1.9 else 'tall' if ratio < 0.9 else 'square' if ratio < 1.1 else 'land'
    tag = img_tag(name, alt, '(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw', '', [])
    return (f'<li class="gallery__cell gallery__cell--{shape}"><button class="gallery__item" type="button" '
            f'data-full="assets/img/full-{full}-{fw}.webp" data-w="{fw}" data-h="{fh}" '
            f'data-caption="{A(cap)}" aria-haspopup="dialog" aria-label="Agrandir : {A(cap)}">'
            f'{tag}<span class="gallery__cap">{html.escape(cap)}</span></button></li>')


out = re.sub(r'\{\{pic ([^}]+)\}\}', pic, SRC)
out = re.sub(r'\{\{gal ([^}]+)\}\}', gal, out)
assert '{{' not in out, 'unexpanded token'


def empreinte(chemin):
    return hashlib.sha256(chemin.read_bytes()).hexdigest()[:10]


# Versionne data.js dans main.js, puis main.js et main.css dans les pages.
JS, CSS = SITE / 'assets/js', SITE / 'assets/css'
mj = (JS / 'main.js').read_text(encoding='utf-8')
mj = re.sub(r"from '\./data\.js(\?v=[0-9a-f]+)?'", f"from './data.js?v={empreinte(JS / 'data.js')}'", mj)
(JS / 'main.js').write_text(mj, encoding='utf-8')


def versionner(page):
    page = re.sub(r'(assets/css/main\.css)(\?v=[0-9a-f]+)?"', rf'\1?v={empreinte(CSS / "main.css")}"', page)
    page = re.sub(r'(assets/js/data\.js)(\?v=[0-9a-f]+)?"', rf'\1?v={empreinte(JS / "data.js")}"', page)
    return re.sub(r'(assets/js/main\.js)(\?v=[0-9a-f]+)?"', rf'\1?v={empreinte(JS / "main.js")}"', page)


(SITE / 'index.html').write_text(versionner(out), encoding='utf-8')
p404 = SITE / '404.html'
p404.write_text(versionner(p404.read_text(encoding='utf-8')), encoding='utf-8')
print('index.html', len(out), 'caractères')
