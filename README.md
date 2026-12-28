# MILENIAL MEDIA — web estàtica trilingüe (CA / ES / EN)

Web estàtica sense build: HTML + CSS + JS purs. Es pot allotjar **gratis** i publicar sense pagar res.

## Estructura
- `index.html` — portada amb tria d'idioma
- `ca/`, `es/`, `en/` — portada de cada idioma + articles
  - Codex Seraphinianus: `codex-seraphinianus.html` (CA/ES/EN)
  - Disc de Festo: `disc-de-festo.html` (CA) · `disco-de-festo.html` (ES) · `phaistos-disc.html` (EN)
- `assets/style.css`, `assets/app.js`, `assets/favicon.svg`
- `sitemap.xml`, `robots.txt` (substituïu `milenialmedia.example` pel domini real quan n'hi hagi)

Els articles del Codex i del disc de Festo mostren una caixa «Vídeo properament»: quan es publiqui cada documental, substituïu-la per l'enllaç/incrustació de YouTube.

## Desplegament gratuït (tria una opció)

### Opció A — Cloudflare Pages (recomanada, gratis)
1. Crea un compte gratuït a dash.cloudflare.com.
2. Workers & Pages → Create → Pages → Upload assets.
3. Arrossega **el contingut d'aquesta carpeta `web/`** (o un ZIP del seu contingut).
4. Publica: obtindràs una adreça tipus `milenial-media.pages.dev`, amb HTTPS inclòs.
Per actualitzar: torna a pujar la carpeta. Sense límit pràctic per a una web com aquesta.

### Opció B — GitHub Pages (gratis)
1. Crea un repositori a github.com i puja-hi el contingut de `web/`.
2. Settings → Pages → Deploy from branch → `main` / root.
3. Adreça tipus `usuari.github.io/repositori`. Nota: com que els enllaços interns són absoluts (`/ca/…`), funciona millor amb domini propi o repositori d'usuari (`usuari.github.io`).

### Opció C — Netlify (gratis)
1. Compte gratuït a netlify.com → Add new site → Deploy manually.
2. Arrossega la carpeta `web/`. Adreça tipus `milenial-media.netlify.app`.

## Costos: què és gratis i quan es paga?
- **Allotjament (hosting): 0 €.** Cloudflare Pages / GitHub Pages / Netlify allotgen webs estàtiques gratis, amb HTTPS. Una web d'articles com aquesta no superarà els límits gratuïts en molt de temps (si mai).
- **Subdomini gratuït: 0 €** (`*.pages.dev`, `*.netlify.app`, `*.github.io`).
- **Domini propi (opcional): ~10–15 €/any** (p. ex. `milenialmedia.com` o `.cat`/`.es`). És l'únic pagament recomanable a curt termini, per marca i SEO. Es compra a un registrador (Cloudflare Registrar, Porkbun…) i es connecta gratis a l'allotjament.
- **Quan podria caldre pagar més endavant:**
  - Newsletter amb molts subscriptors (els plans gratuïts solen cobrir els primers centenars/milers).
  - Analítica avançada o sense cookies (hi ha opcions gratuïtes suficients: Cloudflare Web Analytics, Plausible de pagament).
  - Si la web creix moltíssim (milions de visites) o necessita funcions de servidor (comptes d'usuari, comentaris propis, botiga): llavors es valoraria un pla de pagament, però no és el cas ara.
  - Publicitat (AdSense) no costa: és ingrés, quan hi hagi trànsit.
- **Resum:** es pot gestionar tot gratis indefinidament; el primer i únic pagament raonable és el domini propi, ~10–15 €/any, quan vulguis.

## Publicar un article nou
1. Copia una pàgina d'article existent a cada idioma i canvia'n el contingut.
2. Afegeix la targeta a les tres portades (`ca/index.html`, `es/index.html`, `en/index.html`).
3. Afegeix les URL a `sitemap.xml`.
