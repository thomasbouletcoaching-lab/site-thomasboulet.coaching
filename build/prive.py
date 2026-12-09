"""Page privée « Mes leads »."""
from lib import head, page

def mes_leads():
    p = "../"
    css = '''<style>
.lead-top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:22px 0}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:8px 0 20px}
.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px}
.stat b{display:block;font:400 30px/1 var(--serif)}.stat span{font-size:13px;color:var(--ink-2)}
.lf{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:18px}
.lf .inp,.lf .sel{min-height:46px;padding:10px 12px;font-size:16px}
.lf .q{grid-column:1/-1}
.lcards{display:grid;gap:12px}
.lc{background:var(--card);border:1px solid var(--line);border-left:5px solid var(--c,var(--line));border-radius:16px;padding:18px}
.lc h3{font:600 19px/1.2 var(--sans);letter-spacing:0}
.lc .m{font-size:14px;color:var(--ink-2);margin-top:4px;overflow-wrap:anywhere}
.lc .r{margin-top:10px;font-size:15px}
.lc .acts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:14px}
.lc .acts a{min-height:44px;display:flex;align-items:center;justify-content:center;border-radius:12px;border:1.5px solid var(--line);text-decoration:none;font-weight:600;font-size:14px;background:var(--paper)}
.lc .acts a[aria-disabled=true]{opacity:.35;pointer-events:none}
.lc .row{display:grid;grid-template-columns:1fr;gap:8px;margin-top:12px}
.lc textarea{min-height:70px;font-size:15px}
.tagc{display:inline-block;font:700 11px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;padding:5px 8px;border-radius:6px;background:var(--paper-2);margin-right:6px}
.st-a_contacter{border-color:#E66A28}.st-contacte{border-color:#C9962F}.st-client{border-color:#2F7A4B}.st-pas_interesse{border-color:#9A968F}
.login{max-width:420px;margin:8vh auto;background:var(--card);border:1px solid var(--line);border-radius:22px;padding:28px}
#out[hidden]{display:none}
.saved{font-size:12px;color:#2F7A4B;min-height:1em}
@media(min-width:900px){.lf{grid-template-columns:2fr repeat(5,minmax(0,1fr))}.lf .q{grid-column:auto}.lcards{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>
'''
    h = head(p, "Mes leads · privé", "Espace privé.", "mes-leads", robots="noindex,nofollow", extra=css)
    h += '''<header class="nav"><div class="wrap"><a class="logo" href="../">Thomas Boulet</a><button class="btn btn-line" id="out" type="button" hidden style="min-height:42px;padding:8px 16px">Déconnexion</button></div></header>
<main id="contenu" class="wrap">
 <section id="login" class="login" hidden>
  <p class="k">Espace privé</p>
  <h1 style="font-size:34px;margin-top:10px">Connexion</h1>
  <p class="small mt-s">Le même compte que dans TB my Coach (compte coach).</p>
  <form id="lform" class="form">
   <div class="field"><label for="le">E-mail</label><input class="inp" id="le" type="email" autocomplete="username" required></div>
   <div class="field"><label for="lp">Mot de passe</label><input class="inp" id="lp" type="password" autocomplete="current-password"></div>
   <p class="err" id="lerr" role="alert"></p>
   <button class="btn btn-ink btn-wide" type="submit">Se connecter</button>
   <button class="btn btn-line btn-wide" type="button" id="magic">Recevoir un lien de connexion par e-mail</button>
  </form>
 </section>
 <section id="app" hidden>
  <div class="lead-top"><h1 style="font-size:clamp(32px,5vw,48px)">Mes leads</h1><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-line" id="csv" type="button">Exporter (CSV)</button><button class="btn btn-ink" id="reload" type="button">Actualiser</button></div></div>
  <div class="stats" id="stats"></div>
  <div class="lf">
   <input class="inp q" id="fq" type="search" placeholder="Chercher un prénom, un e-mail, un numéro…" aria-label="Recherche">
   <select class="sel" id="fu" aria-label="Univers"><option value="">Tous les univers</option><option value="coaching">Coaching</option><option value="ecclesia">Ecclesia</option><option value="piano">Piano</option><option value="general">Général</option></select>
   <select class="sel" id="fr" aria-label="Ressource"><option value="">Toutes les ressources</option></select>
   <select class="sel" id="fs" aria-label="Statut"><option value="">Tous les statuts</option><option value="a_contacter">À contacter</option><option value="contacte">Contacté</option><option value="client">Client</option><option value="pas_interesse">Pas intéressé</option></select>
   <input class="inp" id="fd1" type="date" aria-label="Depuis le">
   <input class="inp" id="fd2" type="date" aria-label="Jusqu'au">
  </div>
  <p class="small" id="nb" aria-live="polite"></p>
  <div class="lcards mt-s" id="list"></div>
 </section>
</main>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
<script src="../assets/js/config.js?v=1"></script>
<script src="../assets/js/leads.js?v=1"></script>
</body></html>
'''
    page("mes-leads/index.html", h)

if __name__ == "__main__":
    mes_leads(); print("ok")
