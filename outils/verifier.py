"""Contrôles de sécurité et de cohérence du site. Aucune dépendance : python3 outils/verifier.py"""
import pathlib
import re
import sys
from html.parser import HTMLParser

RACINE = pathlib.Path(__file__).resolve().parent.parent
SITE = RACINE / 'site'
erreurs = []


def verifier(ok, message):
    if not ok:
        erreurs.append(message)


def lire(p):
    return p.read_text(encoding='utf-8')


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.balises, self.ids = [], []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.balises.append((tag, a))
        if 'id' in a:
            self.ids.append(a['id'])


def directives(csp):
    return {d.split()[0]: d.split()[1:] for d in csp.split(';') if d.strip()}


EXTENSIONS = {'.html', '.css', '.js', '.webp', '.png', '.jpg', '.svg', '.woff2', '.txt'}
fichiers = [p for p in SITE.rglob('*') if p.is_file()]
for p in fichiers:
    nom = p.relative_to(SITE)
    verifier(p.suffix in EXTENSIONS or p.name in {'_headers', '.nojekyll'}, f'{nom} : type de fichier non prévu')
    verifier(p.stat().st_size < 600_000, f'{nom} : fichier trop lourd ({p.stat().st_size // 1024} Ko)')
    brut = p.read_bytes()
    if p.suffix in {'.webp', '.png', '.jpg'}:
        verifier(not re.search(rb'Exif\x00|EXIF|eXIf|http://ns\.adobe\.com/xap', brut), f'{nom} : métadonnées dans la photo')
    if p.suffix in {'.html', '.css', '.js', '.txt', '.svg'} or p.name == '_headers':
        t = brut.decode('utf-8')
        verifier(not re.search(r'(?<!\d)\d{17,20}(?!\d)', t), f'{nom} : ressemble à un ID Discord (le site est public)')
        verifier(not re.search(r'gh[pousr]_\w{30,}|github_pat_\w+|sk-[\w-]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN|discord(app)?\.com/api/webhooks', t), f'{nom} : ressemble à un secret')
        verifier('lorem ipsum' not in t.lower(), f'{nom} : texte provisoire')

csps = []
for nom in ('index.html', '404.html'):
    page = Page()
    page.feed(lire(SITE / nom))
    csp = [a.get('content', '') for t, a in page.balises if a.get('http-equiv') == 'Content-Security-Policy']
    verifier(len(csp) == 1, f'{nom} : CSP absente')
    csps += csp
    verifier(len(page.ids) == len(set(page.ids)), f'{nom} : id en double')
    for tag, a in page.balises:
        for k, v in a.items():
            verifier(not k.startswith('on'), f'{nom} : attribut {k} interdit')
            verifier(k != 'style', f'{nom} : attribut style interdit')
            if k in {'src', 'href'} and v:
                verifier(not re.match(r'(https?:)?//|javascript:|data:', v), f'{nom} : ressource externe {v}')
                if v.startswith('#') and len(v) > 1 and tag == 'a':
                    verifier(v[1:] in page.ids, f'{nom} : lien mort {v}')
                elif not v.startswith('#'):
                    cible = v.split('?')[0].lstrip('/') or 'index.html'
                    verifier((SITE / cible).is_file(), f'{nom} : fichier manquant {v}')
        verifier(tag != 'script' or a.get('src'), f'{nom} : script en ligne')
        verifier(tag != 'style', f'{nom} : style en ligne')
        verifier(tag != 'img' or 'alt' in a, f'{nom} : image sans texte alternatif')

entetes = lire(SITE / '_headers')
m = re.search(r'^\s+Content-Security-Policy:\s*(.+)$', entetes, re.M)
verifier(bool(m), '_headers : CSP absente')
if m and csps:
    http = directives(m.group(1))
    verifier(http.pop('frame-ancestors', None) == ["'none'"], '_headers : frame-ancestors doit valoir none')
    for c in csps:
        verifier(directives(c) == http, 'CSP différente entre _headers et une page')
    verifier(http.get('default-src') == ["'none'"] and http.get('script-src') == ["'self'"], 'CSP affaiblie')
    verifier('unsafe' not in m.group(1), 'CSP : mot-clé unsafe interdit')
for h in ('Strict-Transport-Security', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy', 'Permissions-Policy'):
    verifier(h in entetes, f'_headers : {h} absent')

for p in (SITE / 'assets/js').glob('*.js'):
    t = lire(p)
    verifier(not re.search(r'innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function|import\(|https?://', t), f'{p.name} : API ou adresse interdite')
css = lire(SITE / 'assets/css/main.css')
verifier(not re.search(r'url\(["\']?(https?:)?//|@import', css), 'main.css : ressource externe')

# Données : chaque membre et chaque véhicule doit être complet et valide.
data = lire(SITE / 'assets/js/data.js')
bloc = data[data.index('export const MEMBERS'):data.index('export const VEHICLE_CATEGORIES')]
champ = lambda k: re.findall(rf"\b{k}: '((?:[^'\\]|\\.)*)'", bloc)
noms, ids, rangs, rps, branches = (champ(k) for k in ('name', 'gameId', 'rank', 'rp', 'branch'))
verifier(len(noms) == len(ids) == len(rangs) == len(rps) == len(branches) > 0, 'data.js : un membre est incomplet')
verifier(len(noms) == len(set(noms)), 'data.js : pseudo en double')
connus = [i for i in ids if i]
verifier(len(connus) == len(set(connus)), 'data.js : ID en jeu en double')
verifier(all(i.isdigit() and len(i) < 10 for i in connus), 'data.js : ID en jeu invalide')
verifier(set(rangs) <= {'El Jefe', 'El Segundo', 'Capitán', 'Teniente', 'Soldado', 'Novato'}, 'data.js : rang inconnu')
verifier(set(branches) <= {'', 'direccion', 'gobierno', 'guardia', 'operaciones'}, 'data.js : branche inconnue')
for img in re.findall(r"img: '([^']+)'", data):
    verifier((SITE / f'assets/img/vehiculos/{img}.webp').is_file(), f'data.js : image de véhicule manquante {img}')

if erreurs:
    print('\n'.join(f'✗ {e}' for e in dict.fromkeys(erreurs)))
    sys.exit(1)
print(f'✓ {len(fichiers)} fichiers, {len(noms)} membres, {len(connus)} ID en jeu : tout est conforme')
