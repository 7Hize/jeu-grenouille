/* =====================================================================
   MOTEUR : score, chronomètre, sauvegarde, professeur, sons,
   glisser-déposer et transitions. Ne contient aucun texte de cours.
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const melanger = t => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const echapper = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* =====================================================================
   REGISTRE : les résultats des élèves, gardés par la page Claude de
   l'atelier. Chacun écrit sa propre fiche ; seul le maître les lit toutes.
   Hors de cette page (fichier, GitHub Pages), rien n'est envoyé.
   ===================================================================== */
const Registre = (() => {
  let db = null, uid = null;
  const pret = (async () => {
    for (let i = 0; i < 40 && !window.claude?.use; i++) await new Promise(r => setTimeout(r, 250));
    if (!window.claude?.use) return;
    try { db = await claude.use("db"); const u = await claude.use("user"); uid = u ? await u.id() : null; } catch { db = null; }
  })();
  async function enregistrer(r) {
    await pret; if (!db || !uid) return false;
    try { await db.doc("resultats/" + uid).set({ ...r, nom: String(r.nom).slice(0, 40), quand: new Date().toISOString() }); return true; } catch { return false; }
  }
  async function lire() {
    await pret; if (!db) return null;
    try { const s = await db.collection("resultats").orderBy("quand", "desc").limit(300).get(); return s.docs.map(d => d.data()); } catch { return null; }
  }
  /* Le bouton « Registre » n'apparaît que pour qui peut tout lire (le maître). */
  async function brancher() {
    const liste = await lire(); if (!liste) return;
    const b = document.createElement("button"); b.type = "button"; b.id = "bRegistre"; b.textContent = "Registre";
    $(".reglages").prepend(b);
    b.addEventListener("click", async () => {
      Jeu.bruit("clic"); const l = await lire() || [];
      const ligne = r => `<tr><td>${echapper(r.nom)}</td><td>${Number(r.pct) || 0} %</td><td>${echapper(r.appreciation || "")}</td><td>${echapper(r.temps || "")}</td><td>${Number(r.erreurs) || 0}</td><td>${r.quand ? new Date(r.quand).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : ""}</td></tr>`;
      const moy = l.length ? Math.round(l.reduce((s, r) => s + (Number(r.pct) || 0), 0) / l.length) : 0;
      Jeu.rouleau({ titre: "Registre de l'atelier", kanji: "録", large: true,
        html: l.length ? `<p class="p-resume"><b class="rouge">${l.length}</b> dossier${l.length > 1 ? "s" : ""} versé${l.length > 1 ? "s" : ""} · moyenne <b class="rouge">${moy} %</b></p><div class="p-table"><table><thead><tr><th>Élève</th><th>Résultat</th><th>Appréciation</th><th>Durée</th><th>Erreurs</th><th>Versé le</th></tr></thead><tbody>${l.map(ligne).join("")}</tbody></table></div>`
          : `<p class="p-resume">Aucun dossier n'a encore été versé au registre.</p>`,
        note: l.length ? "Chaque élève n'a qu'une fiche : la plus récente remplace l'ancienne." : "" });
    });
  }
  return { enregistrer, lire, brancher };
})();

const Jeu = (() => {
  const CLE = "fil-et-aiguilles-partie";
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vierge = () => ({ nom: "", etape: 0, temps: 0, erreurs: 0, taches: [] });
  let etat = vierge(), chrono = false, jeton = 0, controle = new AbortController(), indice = null, son = true;

  /* ------------------------------------------------ Mesures et sauvegarde */
  const somme = (l, k) => l.reduce((t, x) => t + x[k], 0);
  const points = () => Math.round(somme(etat.taches, "points"));
  const formatTemps = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  function ecrire(id, v) {
    const el = $("#" + id); if (el.textContent === String(v)) return;
    el.textContent = v;
    if (id !== "mTemps") { el.parentNode.classList.remove("choc"); void el.offsetWidth; el.parentNode.classList.add("choc"); }
  }
  function mesures() { ecrire("mTemps", formatTemps(etat.temps)); ecrire("mPoints", points()); ecrire("mReussites", etat.taches.filter(t => !t.ratee).length); ecrire("mErreurs", etat.erreurs); }
  setInterval(() => { if (chrono && !document.hidden) { etat.temps++; mesures(); } }, 1000);
  function progression(part) {
    const p = Math.round(Math.min(1, (etat.etape + part) / 6) * 100);
    $("#fil").style.setProperty("--p", `calc(${p}% - ${p * .3}px)`); $("#fil").setAttribute("aria-valuenow", p);
  }
  const memoire = {
    lire() { try { return JSON.parse(localStorage.getItem(CLE)); } catch { return null; } },
    ecrire() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* navigation privée */ } },
    effacer() { try { localStorage.removeItem(CLE); } catch { /* idem */ } }
  };

  /* Une tâche notée : le gain baisse à chaque erreur ou indice. */
  function tache(libelle, competence, max = 10) {
    let essais = 0, finie = false;
    const gain = () => max * CONTENU.bareme[Math.min(essais, CONTENU.bareme.length - 1)];
    return {
      erreur() { essais++; etat.erreurs++; mesures(); bruit("erreur"); },
      indice() { essais++; },
      reussir() { if (finie) return; finie = true; etat.taches.push({ libelle, competence, max, points: gain() }); mesures(); bruit("juste"); },
      rater() { if (finie) return; finie = true; etat.erreurs++; etat.taches.push({ libelle, competence, max, points: 0, ratee: true }); mesures(); bruit("erreur"); }
    };
  }
  function bilan() {
    const max = somme(etat.taches, "max") || 1, pct = Math.round(somme(etat.taches, "points") / max * 100);
    const parCompetence = Object.entries(CONTENU.competences).map(([id, nom]) => {
      const l = etat.taches.filter(t => t.competence === id), m = somme(l, "max");
      return { nom, pct: m ? Math.round(somme(l, "points") / m * 100) : 0 };
    });
    return { pct, points: points(), max, temps: formatTemps(etat.temps), erreurs: etat.erreurs, reussites: etat.taches.filter(t => !t.ratee).length, parCompetence,
      aRevoir: etat.taches.filter(t => t.points < t.max * .5).map(t => t.libelle), appreciation: CONTENU.appreciations.find(a => pct >= a.min) };
  }

  /* --------------------------------------------------------------- Sons */
  let audio;
  function note(f, t, d, type = "sine", v = .07) {
    const o = audio.createOscillator(), g = audio.createGain(), n = audio.currentTime + t;
    o.type = type; o.frequency.setValueAtTime(f, n); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0001, n + d);
    o.connect(g).connect(audio.destination); o.start(n); o.stop(n + d);
  }
  /* Bruits de la salle : verre, métal, papier, goutte. Rien de joyeux. */
  function souffle(t, d, v, f = 900) { const n = audio.currentTime + t, b = audio.createBuffer(1, Math.ceil(audio.sampleRate * d), audio.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length);
    const s = audio.createBufferSource(), fl = audio.createBiquadFilter(), g = audio.createGain(); s.buffer = b; fl.type = "bandpass"; fl.frequency.value = f; fl.Q.value = .8; g.gain.value = v; s.connect(fl).connect(g).connect(audio.destination); s.start(n); }
  const partitions = {
    juste: () => { note(1760, 0, .5, "sine", .025); note(2637, .015, .35, "sine", .012); },
    erreur: () => { note(98, 0, .35, "sine", .12); souffle(0, .12, .05, 300); },
    clic: () => souffle(0, .07, .05, 1800),
    pique: () => { note(3100, 0, .05, "sine", .03); note(180, .02, .1, "sine", .05); },
    coupe: () => { souffle(0, .09, .06, 4200); souffle(.08, .07, .04, 3600); },
    papier: () => { souffle(0, .35, .07, 1400); souffle(.12, .25, .05, 2600); },
    tampon: () => { note(62, 0, .35, "sine", .35); souffle(0, .05, .08, 500); },
    goutte: () => { const n = audio.currentTime, o = audio.createOscillator(), g = audio.createGain(); o.frequency.setValueAtTime(1300, n); o.frequency.exponentialRampToValueAtTime(420, n + .12); g.gain.setValueAtTime(.05, n); g.gain.exponentialRampToValueAtTime(.0001, n + .2); o.connect(g).connect(audio.destination); o.start(n); o.stop(n + .22); }
  };
  function bruit(n) { if (!son) return; try { audio ??= new AudioContext(); if (audio.state === "suspended") audio.resume(); partitions[n](); } catch { /* sans audio */ } }

  /* --------------------------------------------------------- Professeur */
  let frappe, complet = "", suite = null;
  function finirPhrase() { clearInterval(frappe); $("#profTexte").textContent = complet; $("#prof").classList.remove("parle"); }
  /* Aide discrète : un rond dans le coin. Rien ne s'ouvre seul ; une pastille signale un nouveau conseil. */
  let fermeture = null, attente = null;
  const ouverte = () => !$("#bulleAide").hidden;
  function ouvrirAide(v) {
    $("#bulleAide").hidden = !v; $("#bAide").setAttribute("aria-expanded", v); clearTimeout(fermeture);
    if (v) { $("#prof").classList.remove("nouveau", "bloque", "alerte"); finirPhrase(); fermeture = setTimeout(() => ouvrirAide(false), 9000); }
  }
  function veiller() { clearTimeout(attente); $("#prof").classList.remove("bloque"); attente = setTimeout(() => $("#prof").classList.add("bloque"), 25000); }
  ["pointerdown", "keydown"].forEach(t => addEventListener(t, veiller, { passive: true }));
  function dire(texte, humeur = "neutre") {
    clearInterval(frappe); suite = null; complet = texte; let i = 0;
    $("#prof").dataset.humeur = humeur; $("#profVoix").textContent = texte;
    if (!ouverte()) { $("#prof").classList.add("nouveau"); if (humeur === "severe") { const p = $("#prof"); p.classList.remove("alerte"); void p.offsetWidth; p.classList.add("alerte"); } }
    else { clearTimeout(fermeture); fermeture = setTimeout(() => ouvrirAide(false), 9000); }
    if (calme || !ouverte()) return finirPhrase();
    $("#prof").classList.add("parle");
    frappe = setInterval(() => { i += 2; $("#profTexte").textContent = texte.slice(0, i); if (i >= texte.length) finirPhrase(); }, 28);
  }
  function monologue(lignes, i = 0) { dire(lignes[i]); if (i + 1 < lignes.length) suite = () => monologue(lignes, i + 1); }
  $("#bAide").addEventListener("click", () => { bruit("clic"); ouvrirAide(!ouverte()); });
  $("#bulleAide").addEventListener("click", e => { if (e.target.closest("#bIndice")) return; if ($("#prof").classList.contains("parle")) finirPhrase(); else if (suite) suite(); else ouvrirAide(false); });
  addEventListener("pointerdown", e => { if (ouverte() && !e.target.closest("#prof")) ouvrirAide(false); });
  function definirIndice(f) { indice = f; $("#bIndice").disabled = !f; }
  $("#bIndice").addEventListener("click", () => { bruit("clic"); indice?.(); });

  /* ----------------------------------- Glisser-déposer (souris et tactile)
     Alternative au glisser : cliquer l'objet, puis cliquer la destination. */
  let choisi = null, surDepot = null;
  function choisir(el) { choisi?.classList.remove("choisi"); choisi = el; el?.classList.add("choisi"); }
  function deplacable(el) {
    let glisse = false;
    el.addEventListener("pointerdown", d => {
      if (el.disabled || d.button) return;
      const r = el.getBoundingClientRect(), s = new AbortController(); let f = null, sous = null; glisse = false;
      const cibleDe = e => document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-depot]");
      const fin = () => { f?.remove(); sous?.classList.remove("survol"); s.abort(); };
      addEventListener("pointermove", e => {
        if (!f && Math.hypot(e.clientX - d.clientX, e.clientY - d.clientY) < 7) return;
        if (!f) { glisse = true; choisir(null); f = el.cloneNode(true); f.classList.add("fantome"); f.style.width = r.width + "px"; f.style.height = r.height + "px"; document.body.append(f); }
        f.style.left = r.left + e.clientX - d.clientX + "px"; f.style.top = r.top + e.clientY - d.clientY + "px";
        const c = cibleDe(e); if (c !== sous) { sous?.classList.remove("survol"); c?.classList.add("survol"); sous = c; }
      }, { signal: s.signal });
      addEventListener("pointerup", e => { const c = glisse && cibleDe(e); fin(); if (c) surDepot?.(el, c); }, { signal: s.signal });
      addEventListener("pointercancel", fin, { signal: s.signal });
    });
    el.addEventListener("click", () => { if (glisse) { glisse = false; return; } bruit("clic"); choisir(choisi === el ? null : el); });
  }
  function depots(f) { surDepot = f; choisir(null); }
  function deposerChoix(cible) { if (!choisi) return false; const el = choisi; choisir(null); surDepot?.(el, cible); return true; }

  /* Clic et clavier unifiés, y compris sur les éléments SVG. */
  function activer(racine, selecteur, f) {
    racine.addEventListener("click", e => { const c = e.target.closest(selecteur); if (c) f(c, e); }, { signal: controle.signal });
    racine.addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; const c = e.target.closest(selecteur); if (c && !(c instanceof HTMLButtonElement)) { e.preventDefault(); f(c, e); } }, { signal: controle.signal });
  }
  function pointSVG(svg, e) { return new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); }

  /* --------------------------------------------------- Curseur-instrument */
  function curseur(outil) { const c = $("#curseur"); c.innerHTML = outil ? DESSINS.outil(outil) : ""; c.dataset.outil = outil || ""; if (!outil) c.classList.remove("actif"); }
  addEventListener("pointermove", e => { const c = $("#curseur"); if (!c.dataset.outil) return; c.classList.toggle("actif", e.pointerType === "mouse" && !!e.target.closest?.(".vue")); c.style.transform = `translate(${e.clientX + 10}px, ${e.clientY + 8}px)`; });

  /* ------------------------------------------------ Décor du village
     assets/fond.jpg est utilisé s'il existe ; sinon, le village peint. */
  function decor() {
    $("#decorPeint").innerHTML = DESSINS.village; $("#decorSalle").innerHTML = DESSINS.salle;
    const img = new Image(); img.onload = () => { $("#decorPhoto").style.backgroundImage = `url("assets/fond.jpg")`; $("#decor").classList.add("avec-photo"); }; img.src = "assets/fond.jpg";
    if (calme) return;
    let cx = 0, cy = 0, tx = 0, ty = 0;
    addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; }, { passive: true });
    const plans = $$("#decorPeint .plan");
    (function boucle() { cx += (tx - cx) * .05; cy += (ty - cy) * .05; plans.forEach(p => { const k = +p.dataset.p; p.setAttribute("transform", `translate(${(-cx * k).toFixed(2)} ${(-cy * k * .5).toFixed(2)})`); }); $("#decorPhoto").style.transform = `scale(1.04) translate(${(-cx * 10).toFixed(1)}px, ${(-cy * 6).toFixed(1)}px)`; requestAnimationFrame(boucle); })();
  }
  /* Le spécimen tressaille parfois, rarement. */
  let tic = null;
  function tressaillement() { clearTimeout(tic); if (calme) return; tic = setTimeout(() => { const g = $(".grenouille.endormie, #table .grenouille"); if (g) { g.classList.add("tressaille"); setTimeout(() => g.classList.remove("tressaille"), 700); } tressaillement(); }, 22000 + Math.random() * 26000); }

  /* ------------------------------------------------ Le rouleau d'explication
     Se déroule, l'encre se trace, puis le sceau s'imprime. Un clic passe l'animation. */
  function rouleau({ titre, kanji = "", dessin = "", colonnes = [], note = "", html = "", large = false, fermer = "Refermer le rouleau" }) {
    $("#parchemin")?.remove(); bruit("papier");
    const r = document.createElement("div"); r.id = "parchemin"; r.className = "parchemin-voile" + (large ? " large" : "");
    r.innerHTML = `<div class="parchemin" role="dialog" aria-label="${echapper(titre)}"><div class="p-roule" aria-hidden="true"></div>
      <div class="p-feuille">${dessin ? `<div class="p-planche">${dessin}</div>` : ""}
        <div class="p-texte"><div class="p-cadre"><h2 class="p-titre">${titre}${kanji ? `<span class="p-kanji" aria-hidden="true">${kanji}</span>` : ""}</h2>
          ${html || `<div class="p-colonnes">${colonnes.map(([t, x]) => `<section><h3>${t}</h3><p>${x}</p></section>`).join("")}</div>`}
          ${note ? `<p class="p-note">${note}<span>— Ja Sôken</span></p>` : ""}</div>
          <button type="button" class="p-fermer">${fermer}</button></div></div>
      <div class="p-sceau" aria-hidden="true">検</div><div class="p-corde" aria-hidden="true"></div></div>`;
    document.body.append(r);
    const passer = () => r.classList.add("fini");
    if (calme) passer(); else setTimeout(() => { bruit("tampon"); }, 2300);
    r.addEventListener("click", e => { if (e.target.closest(".p-fermer") || e.target === r) { r.classList.add("ferme"); bruit("papier"); setTimeout(() => r.remove(), calme ? 0 : 450); return; } passer(); });
    addEventListener("keydown", function k(e) { if (e.key === "Escape" && r.isConnected) { r.querySelector(".p-fermer").click(); removeEventListener("keydown", k); } });
    r.querySelector(".p-fermer").focus({ preventScroll: true });
    return r;
  }

  /* Nom au survol des organes annexes (pancréas, rate, corps adipeux) et précisions */
  addEventListener("pointermove", e => {
    const n = $("#nomSurvol"), a = e.target.closest?.(".annexe[data-nom]");
    if (!a) { n.classList.remove("visible"); return; }
    n.textContent = a.dataset.nom; n.classList.add("visible"); n.style.transform = `translate(${e.clientX + 14}px, ${e.clientY - 30}px)`;
  }, { passive: true });
  /* Le curseur-instrument s'anime quand on appuie : le scalpel tranche, les ciseaux se ferment, la pince serre. */
  addEventListener("pointerdown", () => { const c = $("#curseur"); if (c.dataset.outil) c.classList.add("appui"); });
  addEventListener("pointerup", () => $("#curseur").classList.remove("appui"));

  /* ------------------------------------------------ Rouleau et navigation */
  function apres(ms, f) { const j = jeton; setTimeout(() => j === jeton && f(), calme ? Math.min(ms, 300) : ms); }
  function dessinerPapier() {
    const bord = (y, s) => { let p = ""; for (let x = 0; x <= 1000; x += 12) p += `L${x} ${(y + s * (Math.random() * 5 + (Math.random() < .05 ? 11 : 0))).toFixed(1)}`; return p; };
    const bas = bord(594, -1).split("L").filter(Boolean).reverse().map(p => "L" + p).join("");
    const nuage = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="#8a7352" stroke-width="2.5" opacity=".28"><path d="M0 60H190Q222 58 216 32T176 14Q164-20 126-10T84 8Q50-14 32 14T0 60"/><path d="M126 34q-4-18 14-18t18 18-20 16M50 44q-6-20 12-22t18 16-16 12M20 74H150M70 86H210"/></g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600" preserveAspectRatio="none"><defs><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".012 .4" numOctaves="3"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .14 0 0 0 .5 -.14"/><feComposite in2="SourceGraphic" operator="in"/></filter><radialGradient id="v"><stop offset=".6" stop-color="#8a6a3c" stop-opacity="0"/><stop offset="1" stop-color="#5a3e22" stop-opacity=".38"/></radialGradient></defs><path id="p" d="M0 6${bord(6, 1)}${bas}Z" fill="#cdb994"/><path d="M0 14H1000V586H0Z" filter="url(#g)" opacity=".45"/>${nuage(700, 482, 1)}${nuage(110, 26, .8)}${nuage(330, 500, .7)}<path d="M0 6H1000V594H0Z" fill="url(#v)"/></svg>`;
    $("#papier").style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }
  function animerRouleau(ferme) {
    if (calme) return;
    const l = $("#rouleau").clientWidth / 2 - 14, o = { duration: 520, easing: "cubic-bezier(.6,0,.3,1)", fill: "forwards", direction: ferme ? "normal" : "reverse" };
    $("#papier").animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 50% 0 50%)" }], o);
    $(".gauche").animate([{ transform: "none" }, { transform: `translateX(${l}px)` }], o); $(".droite").animate([{ transform: "none" }, { transform: `translateX(${-l}px)` }], o);
  }
  function nettoyer() { jeton++; controle.abort(); controle = new AbortController(); definirIndice(null); depots(null); curseur(null); $$(".fantome").forEach(f => f.remove()); }
  function monter(n) {
    const scene = $("#scene"); scene.className = "scene"; scene.innerHTML = "";
    $$("#listeEtapes li").forEach((li, i) => { li.className = i < n ? "faite" : i === n ? "active" : ""; li.toggleAttribute("aria-current", i === n); });
    progression(0); ETAPES[n](scene); scene.focus({ preventScroll: true });
    tressaillement();
  }
  function aller(n) {
    nettoyer(); etat.etape = n; if (n > 0 && n < 6) memoire.ecrire(); if (n >= 6) { chrono = false; memoire.effacer(); }
    const e = CONTENU.etapes[n] || { numeral: "印", titre: "Dossier médical" };
    bruit("papier"); animerRouleau(true);
    $("#intertitre").innerHTML = `<b>${e.numeral}</b><span>${e.titre}</span>`; apres(300, () => $("#intertitre").classList.add("visible"));
    apres(620, () => { $("#scene").innerHTML = ""; });
    apres(1500, () => { $("#intertitre").classList.remove("visible"); animerRouleau(false); bruit("papier"); monter(n); });
  }
  function demarrer(nom) { etat = vierge(); etat.nom = nom; chrono = true; mesures(); aller(1); }
  function reprendre(partie) { etat = partie; chrono = true; mesures(); aller(etat.etape); }
  function recommencer() { nettoyer(); $("#intertitre").classList.remove("visible"); [$("#papier"), $(".gauche"), $(".droite")].forEach(x => x.getAnimations().forEach(a => a.cancel())); etat = vierge(); chrono = false; memoire.effacer(); mesures(); monter(0); }

  function initialiser() {
    const a = CONTENU.atelier;
    $("#embleme").innerHTML = DESSINS.embleme; $("#nomProjet").textContent = a.projet; $("#nomAtelier").textContent = `${a.titre}, village de ${a.village}`;
    $("#profNom").textContent = a.professeur; veiller(); decor();
    $("#listeEtapes").innerHTML = CONTENU.etapes.map(e => `<li title="${e.titre}">${e.numeral}<span>${e.court}</span></li>`).join("");
    dessinerPapier();
    $("#bSon").addEventListener("click", () => { son = !son; $("#bSon").textContent = son ? "Son activé" : "Son coupé"; $("#bSon").setAttribute("aria-pressed", son); bruit("clic"); });
    $("#bRecommencer").addEventListener("click", () => $("#confirmation").showModal());
    $("#cNon").addEventListener("click", () => $("#confirmation").close());
    $("#cOui").addEventListener("click", () => { $("#confirmation").close(); recommencer(); });
    monter(0);
  }
  return { rouleau, get etat() { return etat; }, get signal() { return controle.signal; }, tache, bilan, progression, dire, monologue, definirIndice, bruit, deplacable, depots, deposerChoix, activer, pointSVG, curseur, apres, aller, demarrer, reprendre, recommencer, memoire, initialiser };
})();
