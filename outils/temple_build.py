# -*- coding: utf-8 -*-
"""Génère /diagnostic/corps/ : le Bilan TEMPLE (moteur assets/js/temple.js, données assets/js/temple-data.js).
Usage : python3 outils/temple_build.py   (depuis la racine du dépôt, après quiz_build.py)"""
import os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from quiz_build import page

TITRE = "Le Bilan TEMPLE · Diagnostic corps, âme et esprit · Thomas Boulet"
DESC = "48 questions, 10 minutes : ton profil, ta carte des 18 facettes, ton niveau, ton cap à 12 semaines et tes 3 premiers pas."
MAIN = '''<section class="sec-tight qz-sec" style="--qc:#E66A28"><div class="wrap qz-wrap">
  <a class="small qz-crumb" href="./../">← Tous les diagnostics</a>
  <div id="temple" class="mt-s" data-base="../../"><noscript><p>Active JavaScript pour faire le Bilan.</p></noscript></div>
</div></section>'''
SCRIPTS = '<script src="../assets/js/temple-data.js?v=1"></script>\n<script src="../assets/js/temple.js?v=1"></script>'

out = page(1, TITRE, DESC, "diagnostic/corps/", "diagnostic", MAIN, SCRIPTS)
out = re.sub(r'(href|src)="\.\./', r'\1="../../', out)
out = out.replace("site.css?v=15", "site.css?v=16")
os.makedirs("diagnostic/corps", exist_ok=True)
open("diagnostic/corps/index.html", "w", encoding="utf-8").write(out)
print("diagnostic/corps/index.html écrit")
