/* =====================================================================
   MOTEUR : score, chronomètre, sauvegarde, professeur, sons,
   glisser-déposer et transitions. Ne contient aucun texte de cours.
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const melanger = t => { const a = [...t]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const echapper = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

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
  const partitions = {
    juste: () => { note(587, 0, .25, "triangle"); note(880, .09, .4, "triangle"); }, erreur: () => { note(170, 0, .22, "triangle", .1); note(130, .1, .3, "triangle", .1); },
    clic: () => note(420, 0, .06, "square", .025), pique: () => { note(1500, 0, .05, "triangle"); note(210, .04, .12); }, coupe: () => { note(2600, 0, .04, "square", .02); note(1900, .06, .05, "square", .02); },
    papier: () => { for (let i = 0; i < 6; i++) note(240 + Math.random() * 200, i * .06, .09, "triangle", .03); }, tampon: () => note(75, 0, .4, "sine", .4)
  };
  function bruit(n) { if (!son) return; try { audio ??= new AudioContext(); if (audio.state === "suspended") audio.resume(); partitions[n](); } catch { /* sans audio */ } }

  /* --------------------------------------------------------- Professeur */
  let frappe, complet = "", suite = null;
  function finirPhrase() { clearInterval(frappe); $("#profTexte").textContent = complet; $("#prof").classList.remove("parle"); }
  function dire(texte, humeur = "neutre") {
    clearInterval(frappe); suite = null; complet = texte; let i = 0;
    $("#prof").dataset.humeur = humeur; $("#profVoix").textContent = texte;
    if (calme) return finirPhrase();
    $("#prof").classList.add("parle");
    frappe = setInterval(() => { i += 2; $("#profTexte").textContent = texte.slice(0, i); if (i >= texte.length) finirPhrase(); }, 28);
  }
  function monologue(lignes, i = 0) { dire(lignes[i]); if (i + 1 < lignes.length) suite = () => monologue(lignes, i + 1); }
  $(".bulle").addEventListener("click", () => { if ($("#prof").classList.contains("parle")) finirPhrase(); else if (suite) suite(); });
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

  /* ------------------------------------------------ Rouleau et navigation */
  function apres(ms, f) { const j = jeton; setTimeout(() => j === jeton && f(), calme ? Math.min(ms, 300) : ms); }
  function dessinerPapier() {
    const bord = (y, s) => { let p = ""; for (let x = 0; x <= 1000; x += 12) p += `L${x} ${(y + s * (Math.random() * 5 + (Math.random() < .05 ? 11 : 0))).toFixed(1)}`; return p; };
    const bas = bord(594, -1).split("L").filter(Boolean).reverse().map(p => "L" + p).join("");
    const nuage = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="#8a7352" stroke-width="2.5" opacity=".28"><path d="M0 60H190Q222 58 216 32T176 14Q164-20 126-10T84 8Q50-14 32 14T0 60"/><path d="M126 34q-4-18 14-18t18 18-20 16M50 44q-6-20 12-22t18 16-16 12M20 74H150M70 86H210"/></g>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 600" preserveAspectRatio="none"><defs><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".012 .4" numOctaves="3"/><feColorMatrix values="0 0 0 0 .35 0 0 0 0 .25 0 0 0 0 .14 0 0 0 .5 -.14"/><feComposite in2="SourceGraphic" operator="in"/></filter><radialGradient id="v"><stop offset=".6" stop-color="#8a6a3c" stop-opacity="0"/><stop offset="1" stop-color="#7a5530" stop-opacity=".22"/></radialGradient></defs><path id="p" d="M0 6${bord(6, 1)}${bas}Z" fill="#ece2cd"/><path d="M0 14H1000V586H0Z" filter="url(#g)" opacity=".45"/>${nuage(700, 482, 1)}${nuage(110, 26, .8)}${nuage(330, 500, .7)}<path d="M0 6H1000V594H0Z" fill="url(#v)"/></svg>`;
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
    $("#portrait").innerHTML = DESSINS.professeur; $("#profNom").textContent = a.professeur;
    $("#listeEtapes").innerHTML = CONTENU.etapes.map(e => `<li title="${e.titre}">${e.numeral}<span>${e.court}</span></li>`).join("");
    dessinerPapier();
    $("#bSon").addEventListener("click", () => { son = !son; $("#bSon").textContent = son ? "Son activé" : "Son coupé"; $("#bSon").setAttribute("aria-pressed", son); bruit("clic"); });
    $("#bRecommencer").addEventListener("click", () => $("#confirmation").showModal());
    $("#cNon").addEventListener("click", () => $("#confirmation").close());
    $("#cOui").addEventListener("click", () => { $("#confirmation").close(); recommencer(); });
    monter(0);
  }
  return { get etat() { return etat; }, get signal() { return controle.signal; }, tache, bilan, progression, dire, monologue, definirIndice, bruit, deplacable, depots, deposerChoix, activer, pointSVG, curseur, apres, aller, demarrer, reprendre, recommencer, memoire, initialiser };
})();
