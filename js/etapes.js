/* =====================================================================
   ÉTAPES : une fonction par écran, dans l'ordre du tableau ETAPES.
   Les textes viennent tous de contenu.js.
   ===================================================================== */
const svgEl = s => { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.innerHTML = s; return g.firstElementChild; };
const refuser = el => { el.classList.remove("refus"); void el.getBoundingClientRect(); el.classList.add("refus"); };
const signaler = el => { if (!el) return; el.classList.remove("appel"); void el.getBoundingClientRect(); el.classList.add("appel"); setTimeout(() => el.classList.remove("appel"), 3000); };
const suivant = (n, texte) => `<div><button type="button" class="principal" data-suite="${n}">${texte}</button></div>`;

/* ------------------------------------------------------------ 1. Accueil */
function etapeAccueil(scene) {
  const A = CONTENU.atelier, C = CONTENU.accueil, partie = Jeu.memoire.lire();
  const valide = partie && partie.etape > 0 && partie.etape < 6 && Array.isArray(partie.taches);
  scene.classList.add("accueil");
  scene.innerHTML = `<div class="vue">${DESSINS.laboratoire}</div>
    <div class="carnet"><div><h1>${A.titre}</h1><p class="sujet">${A.sujetDuJour}</p></div>
      <p class="consigne"><strong>${A.professeur}</strong><br>${A.fonctionProf}</p>
      <div>${C.panneaux.map((p, i) => `<details name="mission" ${i ? "" : "open"}><summary>${p.titre}</summary><ul>${p.points.map(x => `<li>${x}</li>`).join("")}</ul></details>`).join("")}</div>
      <label class="champ">Nom de l'élève<input id="nomEleve" maxlength="28" autocomplete="off" placeholder="Votre nom de ninja"></label>
      <div class="actions"><button type="button" class="principal" id="bCommencer">Commencer l'expérience</button>${valide ? `<button type="button" class="secondaire" id="bReprendre">Reprendre l'étape ${partie.etape + 1}</button>` : ""}</div></div>`;
  Jeu.monologue(C.dialogues);
  Jeu.activer(scene, "[data-curiosite]", el => {
    const id = el.dataset.curiosite; Jeu.bruit("clic"); Jeu.dire(C.curiosites[id]);
    if (id === "lanterne") $(".labo").classList.toggle("eteinte");
    if (id === "planche") { const g = $(".grenouille", el); g.classList.add("bouche-ouverte"); Jeu.apres(1200, () => g.classList.remove("bouche-ouverte")); }
  });
  const go = () => Jeu.demarrer($("#nomEleve").value.trim() || "Élève anonyme");
  $("#bCommencer").addEventListener("click", go);
  $("#nomEleve").addEventListener("keydown", e => e.key === "Enter" && go());
  $("#bReprendre")?.addEventListener("click", () => Jeu.reprendre(partie));
}

/* ----------------------------------------------------------- 2. Matériel */
function etapeMateriel(scene) {
  const M = CONTENU.materiel, O = CONTENU.outils; let places = 0;
  scene.classList.add("materiel");
  scene.innerHTML = `<div class="vue"><div class="etabli">${melanger(Object.keys(O)).map(id => `<button type="button" class="outil" data-outil="${id}">${DESSINS.outil(id)}<span>${O[id].nom}</span></button>`).join("")}</div></div>
    <div class="carnet"><h1>Préparez le plateau</h1><p class="consigne">Glissez chaque instrument sur sa fonction, ou cliquez l'un puis l'autre.</p>
    <div class="logements">${melanger(M.emplacements).map(e => `<button type="button" class="logement" data-depot="${e.outil}"><span></span><span>${e.fonction}</span></button>`).join("")}</div></div>`;
  Jeu.dire(M.intro);
  const taches = Object.fromEntries(M.emplacements.map(e => [e.outil, Jeu.tache(`Fonction : ${O[e.outil].nom.toLowerCase()}`, "instruments")]));
  $$(".outil", scene).forEach(Jeu.deplacable);
  Jeu.depots((el, cible) => {
    const id = el.dataset.outil, e = M.emplacements.find(x => x.outil === cible.dataset.depot);
    if (cible.classList.contains("plein")) return;
    if (id !== e.outil) {
      taches[e.outil].erreur(); refuser(el); refuser(cible);
      return Jeu.dire(O[id].intrus ? O[id].indice : `${O[id].nom} : cet instrument sert à ${O[id].role}. Pour cette ligne, ${e.indice[0].toLowerCase()}${e.indice.slice(1)}`, "severe");
    }
    taches[id].reussir(); places++; el.disabled = true; cible.classList.add("plein");
    cible.innerHTML = `${DESSINS.outil(id)}<span><strong>${O[id].nom}</strong>${e.fonction}</span>`;
    Jeu.dire(e.bravo, "content"); Jeu.progression(places / 7);
    if (places === M.emplacements.length) {
      Jeu.definirIndice(null);
      Jeu.apres(1800, () => { Jeu.dire(M.fin, "content"); $(".carnet", scene).insertAdjacentHTML("afterbegin", suivant(2, "Passer à l'observation")); $(".carnet", scene).scrollTop = 0; });
    }
  });
  Jeu.activer(scene, ".logement:not(.plein)", c => { if (!Jeu.deposerChoix(c)) Jeu.dire("Choisissez d'abord un instrument sur la table, puis cette ligne."); });
  Jeu.activer(scene, "[data-suite]", b => Jeu.aller(+b.dataset.suite));
  Jeu.definirIndice(() => {
    const c = $(".logement:not(.plein)", scene), e = M.emplacements.find(x => x.outil === c.dataset.depot);
    taches[e.outil].indice(); refuser(c); Jeu.dire(`« ${e.fonction} » : ${e.indice}`);
  });
}

/* -------------------------------------------------------- 3. Observation */
function etapeObservation(scene) {
  const B = CONTENU.observation, ids = Object.keys(B.zones), vues = new Set(); let phase = "explorer", q = 0, t = null;
  scene.innerHTML = `<div class="vue"><svg viewBox="-150 0 1100 750">${DESSINS.defs}${DESSINS.grenouille()}<g id="zones">${Object.entries(DESSINS.zonesExternes).map(([id, f]) => DESSINS.zone(id, f, `Région ${Object.keys(DESSINS.zonesExternes).indexOf(id) + 1}`)).join("")}</g><g id="notes"></g></svg></div>
    <div class="carnet"><h1>Anatomie externe</h1><p class="consigne" id="cq">Cliquez sur les régions du corps pour les examiner.</p><p class="compte" id="cc"></p><div id="cf"></div></div>`;
  const compte = () => { $("#cc").textContent = phase === "explorer" ? `${vues.size} régions examinées sur ${ids.length}` : `Question ${Math.min(q + 1, B.enigmes.length)} sur ${B.enigmes.length}`; };
  compte(); Jeu.dire(B.intro);
  function poser() { const e = B.enigmes[q]; t = Jeu.tache(e.question, "observation"); compte(); $("#cq").textContent = e.question; Jeu.dire(e.question); }
  const indiceExplorer = () => { const id = ids.find(i => !vues.has(i)); signaler($(`[data-depot=${id}]`, scene)); Jeu.dire("Regardez la région qui s'illumine. Celui-ci est gratuit."); };
  Jeu.definirIndice(indiceExplorer);
  Jeu.activer(scene, ".zone", el => {
    const id = el.dataset.depot, z = B.zones[id], g = $(".grenouille", scene);
    if (id === "bouche" && phase !== "fin") { g.classList.toggle("bouche-ouverte"); Jeu.bruit("clic"); }
    if (phase === "explorer") {
      Jeu.bruit("clic");
      if (!vues.has(id)) { vues.add(id); $("#notes").append(svgEl(DESSINS.annotation(z.lignes, z.point, z.label))); }
      $("#cf").innerHTML = `<article class="fiche"><h2>${z.nom}</h2><p>${z.texte}</p><p class="note">${z.note}</p></article>`;
      compte(); Jeu.progression(vues.size / ids.length * .5);
      if (vues.size === ids.length) {
        Jeu.definirIndice(null);
        $("#cq").innerHTML = "Les sept régions sont annotées. Relisez-les, puis répondez au professeur.";
        if (!$("#bQuestion")) { $("#cc").insertAdjacentHTML("afterend", `<div><button type="button" class="principal" id="bQuestion">Répondre au professeur</button></div>`);
          $("#bQuestion").addEventListener("click", () => {
            $("#bQuestion").parentNode.remove(); phase = "questions"; $("#notes").innerHTML = ""; $("#cf").innerHTML = ""; g.classList.remove("bouche-ouverte");
            poser(); Jeu.dire(`${B.transition} ${B.enigmes[0].question}`);
            Jeu.definirIndice(() => { if (!t) return; t.indice(); Jeu.dire(B.enigmes[q].indice); });
          }); }
      }
    } else if (phase === "questions" && t) {
      const e = B.enigmes[q];
      if (id !== e.zone) { t.erreur(); refuser(el); return Jeu.dire(`Vous montrez : ${z.nom.toLowerCase()}. ${e.indice}`, "severe"); }
      t.reussir(); t = null; q++; $("#notes").append(svgEl(DESSINS.annotation(z.lignes, z.point, z.label)));
      Jeu.dire(e.bravo, "content"); Jeu.progression(.5 + q / B.enigmes.length * .5);
      if (q < B.enigmes.length) Jeu.apres(2600, poser);
      else { phase = "fin"; Jeu.definirIndice(null); Jeu.apres(2600, () => { Jeu.dire(B.fin, "content"); $("#cq").textContent = "Observation terminée."; $("#cf").innerHTML = suivant(3, "Passer à la dissection"); }); }
    }
  });
  Jeu.activer(scene, "[data-suite]", b => Jeu.aller(+b.dataset.suite));
}

/* --------------------------------------------- Outils communs aux volets */
const LARGEUR_VOLET = 138, OUVERTURE = 1.6;               /* 1 → fermé, -0.6 → ouvert */
function placerVolet(cote, p) {
  const g = $("#volet" + cote), pivot = cote === "G" ? 262 : 538, s = 1 - p * OUVERTURE;
  g.setAttribute("transform", `translate(${pivot} 0) scale(${Math.abs(s) < .02 ? .02 : s} 1) translate(${-pivot} 0)`);
  g.classList.toggle("retourne", s < 0);
}
const PIQUES = { membres: [[130, 246], [670, 246], [102, 664], [698, 664]], volets: [[196, 350], [604, 350], [196, 530], [604, 530]] };

/* --------------------------------------------------------- 4. Dissection */
function etapeDissection(scene) {
  const D = CONTENU.dissection, O = CONTENU.outils, M = D.manipulations; let i = 0, phase = "", t = null, m = null;
  const mainNue = (x, s) => `<g class="main-nue" data-main tabindex="0" role="button" aria-label="Enfiler un gant" transform="translate(${x} 150) scale(${s} 1)"><path class="peau-main" stroke="#2a1c3d" stroke-width="5" d="M30 400V300C-10 270 -50 220 -62 180C-66 158 -40 150 -28 170L10 214L4 60C4 36 38 36 40 60L48 170L54 24C56 0 90 0 90 26L92 168L106 44C110 22 142 26 140 50L134 182L156 96C164 76 192 84 188 108L172 250C168 290 154 300 150 310V400Z"/><g class="revers"><rect x="20" y="318" width="140" height="70" rx="10" fill="#54397d"/><path d="M30 352H150" stroke="#d8c6f2" stroke-width="4" stroke-dasharray="9 7"/></g></g>`;
  scene.innerHTML = `<div class="vue"><svg id="table" viewBox="0 0 800 750">${DESSINS.defs}<g id="mains">${mainNue(200, 1)}${mainNue(600, -1)}</g><g id="fond" style="display:none">${DESSINS.plateau}${DESSINS.silhouette}</g><g id="sujet" style="display:none">${DESSINS.grenouille()}</g><g id="piques"></g><g id="guide"></g></svg></div>
    <div class="carnet"><h1 id="dt"></h1><p class="compte" id="dc"></p><p class="consigne" id="dq"></p><div id="df"></div><div class="trousse">${CONTENU.materiel.emplacements.map(e => `<button type="button" class="outil" data-outil="${e.outil}">${DESSINS.outil(e.outil)}<span>${O[e.outil].nom.replace(/ (de|anat).*/, "")}</span></button>`).join("")}</div></div>`;
  const svg = $("#table"), guide = $("#guide"), piques = $("#piques");
  $(".grenouille", svg).classList.add("endormie");
  const outils = $$(".trousse .outil", scene), verrou = v => outils.forEach(b => b.disabled = v);

  function commencer() {
    m = M[i]; guide.innerHTML = ""; $("#df").innerHTML = ""; outils.forEach(b => b.classList.remove("choisi")); Jeu.curseur(null);
    $("#dt").textContent = m.nom; $("#dc").textContent = `Manipulation ${i + 1} sur ${M.length}`;
    Jeu.dire(m.but);
    if (!m.outil) return faireGeste();
    phase = "outil"; verrou(false); $("#dq").textContent = "Choisissez l'instrument adapté.";
    t = Jeu.tache(`Instrument pour : ${m.nom.toLowerCase()}`, "instruments");
    Jeu.definirIndice(() => { t.indice(); Jeu.dire(m.indiceOutil); });
  }
  Jeu.activer(scene, ".trousse .outil", b => {
    if (phase !== "outil" || b.disabled) return;
    const id = b.dataset.outil;
    if (id !== m.outil) { t.erreur(); refuser(b); return Jeu.dire(`${O[id].nom} : cela sert à ${O[id].role}. Pas maintenant. ${m.indiceOutil}`, "severe"); }
    t.reussir(); b.classList.add("choisi"); verrou(true); Jeu.curseur(id);
    m.zone ? demanderZone() : faireGeste();
  });
  function demanderZone() {
    phase = "zone"; t = Jeu.tache(m.questionZone, "observation"); $("#dq").textContent = m.questionZone; Jeu.dire(m.questionZone);
    guide.innerHTML = `<g class="zones-visibles">${Object.entries(DESSINS.zonesDissection).map(([id, f]) => DESSINS.zone(id, f, D.zones[id])).join("")}</g>`;
    Jeu.definirIndice(() => { t.indice(); Jeu.dire(m.indiceZone); });
  }
  Jeu.activer(scene, ".zone", z => {
    if (phase !== "zone") return;
    if (z.dataset.depot !== m.zone) { t.erreur(); refuser(z); return Jeu.dire(`Vous désignez ${D.zones[z.dataset.depot]}. ${m.indiceZone}`, "severe"); }
    t.reussir(); faireGeste();
  });
  function faireGeste() {
    phase = "geste"; guide.innerHTML = ""; t = Jeu.tache(`Geste : ${m.nom.toLowerCase()}`, m.geste === "loupe" ? "anatomie" : "geste");
    $("#dq").textContent = m.consigne; if (m.outil) Jeu.dire(m.consigne);
    Jeu.definirIndice(() => { t.indice(); Jeu.dire(m.indiceGeste); $$(".cible, .main-nue:not(.gantee), .zone", svg).slice(0, 1).forEach(signaler); });
    GESTES[m.geste](fini);
  }
  function fini() {
    if (phase !== "geste") return; phase = "fiche"; t.reussir(); guide.innerHTML = ""; Jeu.definirIndice(null); Jeu.curseur(null); Jeu.progression((i + 1) / M.length);
    $("#dq").textContent = "Geste réussi."; Jeu.dire(["Bien.", "Correct. Continuez ainsi.", "Geste propre.", "Voilà une main qui écoute."][i % 4], "content");
    const fin = i + 1 === M.length;
    $("#df").innerHTML = `<article class="fiche"><h2>À retenir</h2><p>${m.explication}</p>${fin ? suivant(4, "Identifier les organes") : `<button type="button" class="principal" id="bGeste">Geste suivant</button>`}</article>`;
    $(".carnet", scene).scrollTop = 0;
    if (fin) Jeu.apres(1500, () => Jeu.dire(D.fin, "content"));
    $("#bGeste")?.addEventListener("click", () => { i++; commencer(); });
  }

  /* Glissement sur le SVG : debut(p) renvoie false pour refuser. */
  function glisser(el, debut, bouge, fin) {
    el.addEventListener("pointerdown", d => {
      if (d.button || debut(Jeu.pointSVG(svg, d)) === false) return;
      d.preventDefault(); const s = new AbortController(), o = { signal: AbortSignal.any([s.signal, Jeu.signal]) };
      addEventListener("pointermove", e => { if (bouge(Jeu.pointSVG(svg, e)) === false) s.abort(); }, o);
      const stop = () => { s.abort(); fin(); }; addEventListener("pointerup", stop, o); addEventListener("pointercancel", stop, o);
    });
  }
  const cible = (x, y, n = "", r = 22, onde = true) => `<g class="cible ${onde ? "onde" : ""}" data-n="${n}" tabindex="0" role="button" aria-label="Point ${n}" transform="translate(${x} ${y})"><circle r="${r}"/><text y="7">${n}</text></g>`;
  const surClic = f => { guide.onclick = e => { const c = e.target.closest(".cible"); if (c) f(c); }; guide.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { const c = e.target.closest(".cible"); if (c) { e.preventDefault(); f(c); } } }; };

  const GESTES = {
    gants(ok) {
      Jeu.activer($("#mains"), "[data-main]", g => {
        if (phase !== "geste" || g.classList.contains("gantee")) return;
        g.classList.add("gantee"); Jeu.bruit("papier");
        if ($$(".gantee", svg).length === 2) Jeu.apres(800, ok);
      });
    },
    poser(ok) {
      $("#mains").style.display = "none"; $("#fond").style.display = ""; const s = $("#sujet"); s.style.display = ""; s.classList.add("saisissable");
      let x = 170, y = 130, d = null, pose = false; const place = () => s.setAttribute("transform", `translate(${x} ${y}) rotate(${pose ? 0 : 7} 400 370)`); place();
      const essayer = () => { if (pose || Math.hypot(x, y) > 55) return; x = y = 0; pose = true; place(); s.classList.remove("saisissable"); $(".silhouette", svg).style.display = "none"; Jeu.bruit("pique"); ok(); };
      s.setAttribute("tabindex", "0"); s.setAttribute("aria-label", "Sujet à placer, flèches du clavier acceptées");
      s.onkeydown = e => { const v = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key]; if (!v || pose) return; e.preventDefault(); x += v[0]; y += v[1]; place(); essayer(); };
      glisser(s, p => { if (pose) return false; d = { x: p.x - x, y: p.y - y }; }, p => { x = p.x - d.x; y = p.y - d.y; place(); }, essayer);
    },
    epingler(ok) {
      $("#sujet").removeAttribute("tabindex"); const pts = PIQUES[m.cibles]; let n = 0;
      guide.innerHTML = pts.map((p, k) => cible(p[0], p[1], k + 1)).join("");
      surClic(c => { const k = +c.dataset.n - 1; c.remove(); piques.append(svgEl(DESSINS.epingle(...pts[k], k))); Jeu.bruit("pique"); if (++n === pts.length) Jeu.apres(500, ok); });
    },
    soulever(ok) {
      guide.innerHTML = `<g class="pli" style="opacity:0"><path d="M352 556Q400 500 448 556Q400 584 352 556Z" fill="#fff9ea" stroke="#8a7352" stroke-width="4"/><path d="M400 526V566" stroke="#8a7352" stroke-width="3"/></g>${cible(400, 556, "")}<g transform="translate(640 330)"><rect width="38" height="240" rx="8" fill="#14111b" stroke="#fff" stroke-width="3"/><rect x="3" y="48" width="32" height="60" fill="#d9a85a"/><rect id="niveau" x="9" y="237" width="20" height="0" fill="#5cc63a"/></g>`;
      const c = $(".cible", guide), pli = $(".pli", guide); let v = 0, h = null;
      const maj = () => { $("#niveau").setAttribute("y", 237 - v * 2.34); $("#niveau").setAttribute("height", v * 2.34); pli.style.opacity = Math.min(1, v / 25); pli.setAttribute("transform", `translate(0 ${-v * .25}) scale(1 ${1 + v / 180})`); };
      const debut = () => { if (h || phase !== "geste") return; h = setInterval(() => { v = Math.min(100, v + 1.1); maj(); if (v >= 100) lacher(); }, 24); };
      const lacher = () => { if (!h) return; clearInterval(h); h = null; if (v >= 55 && v <= 80) { Jeu.bruit("coupe"); return ok(); } t.erreur(); Jeu.dire(v < 55 ? m.tropPeu : m.tropFort, "severe"); v = 0; maj(); };
      c.addEventListener("pointerdown", debut); addEventListener("pointerup", lacher, { signal: Jeu.signal }); addEventListener("pointercancel", lacher, { signal: Jeu.signal });
      c.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) debut(); } }); c.addEventListener("keyup", lacher);
      Jeu.signal.addEventListener("abort", () => clearInterval(h));
    },
    tracer(ok) {
      let y = 578; const haut = 296;
      guide.innerHTML = `<path d="M400 ${haut}V578" stroke="#b3312c" stroke-width="44" stroke-linecap="round" opacity=".16"/><path d="M400 ${haut}V578" stroke="#b3312c" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>${cible(400, y, "", 18)}`;
      const c = $(".cible", guide), trace = () => { c.setAttribute("transform", `translate(400 ${y})`); $("#incision").setAttribute("d", `M400 578V${y}`); if (y <= haut) { y = haut; ok(); return false; } };
      let bruitY = y;
      glisser(c, () => phase === "geste", p => { if (Math.abs(p.x - 400) > 24) { t.erreur(); Jeu.dire(m.devie, "severe"); return false; } if (p.y < y) { y = Math.max(haut, p.y, y - 26); if (bruitY - y > 34) { bruitY = y; Jeu.bruit("coupe"); } return trace(); } }, () => {});
      c.addEventListener("keydown", e => { if (e.key === "ArrowUp" && phase === "geste") { e.preventDefault(); y = Math.max(haut, y - 14); trace(); } });
    },
    couper(ok) {
      const b = (k, bas, dr) => { const u = 1 - k, q = (p0, p1, p2, p3) => u ** 3 * p0 + 3 * u * u * k * p1 + 3 * u * k * k * p2 + k ** 3 * p3, x = q(400, 310, 262, 262), y = bas ? q(590, 590, 530, 437) : q(285, 285, 345, 437); return [dr ? 800 - x : x, y]; };
      const pts = [b(.55, 0, 0), b(.25, 0, 0), b(.25, 0, 1), b(.55, 0, 1), b(.55, 1, 0), b(.25, 1, 0), b(.25, 1, 1), b(.55, 1, 1)]; let n = 0;
      guide.innerHTML = `<g id="entailles"></g>` + pts.map((p, k) => cible(p[0], p[1], k + 1, 19, false)).join("");
      surClic(c => { if (+c.dataset.n !== n + 1) { t.erreur(); return Jeu.dire(m.horsOrdre, "severe"); } c.remove(); Jeu.bruit("coupe"); const [x, y] = pts[n++]; $("#entailles").append(svgEl(`<path d="M${x - 16} ${y - 9}L${x + 16} ${y + 9}M${x - 16} ${y + 9}L${x + 16} ${y - 9}" stroke="#3b1426" stroke-width="5" stroke-linecap="round"/>`)); if (n === pts.length) Jeu.apres(500, ok); });
    },
    ouvrir(ok) {
      $("#contour").style.display = "none"; $("#incision").style.display = "none"; const faits = new Set();
      /* On sort les volets au premier plan pour qu'ils restent saisissables. */
      ["G", "D"].forEach(k => {
        const g = $("#volet" + k), sens = k === "G" ? -1 : 1; let x0 = 0, p = 0; g.classList.add("volet-actif"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button"); g.setAttribute("aria-label", k === "G" ? "Volet gauche, flèche gauche pour ouvrir" : "Volet droit, flèche droite pour ouvrir");
        const maj = v => { p = Math.max(0, Math.min(1, v)); placerVolet(k, p); if (p < 1 || faits.has(k)) return; faits.add(k); g.classList.remove("volet-actif"); g.removeAttribute("tabindex"); Jeu.bruit("papier"); if (faits.size === 2) Jeu.apres(500, ok); return false; };
        glisser(g, q => { if (faits.has(k) || phase !== "geste") return false; x0 = q.x; }, q => maj((q.x - x0) * sens / 170), () => { if (!faits.has(k)) maj(0); });
        g.addEventListener("keydown", e => { if (!faits.has(k) && e.key === (k === "G" ? "ArrowLeft" : "ArrowRight")) { e.preventDefault(); maj(p + .2); } });
      });
    },
    loupe(ok) {
      let n = 0; const cavite = $("#cavite"); $("#sujet").classList.add("interactif");
      guide.innerHTML = `<g class="loupe"><g clip-path="url(#clipLoupe)"><rect width="800" height="750" fill="#2c2539"/><g id="zoom"><use href="#cavite"/></g></g><circle id="anneau" r="74" cx="-300" cy="-300" fill="none" stroke="#c79a4b" stroke-width="9"/><path id="manche" stroke="#6b4c2c" stroke-width="16" stroke-linecap="round"/></g>`;
      const dire = () => { $("#dq").textContent = `${m.consigne} ${m.recherches[n].texte}`; Jeu.dire(m.recherches[n].texte); }; Jeu.apres(3200, () => n === 0 && dire()); $("#dq").textContent = `${m.consigne} ${m.recherches[0].texte}`;
      svg.addEventListener("pointermove", e => { if (phase !== "geste") return; const p = Jeu.pointSVG(svg, e), k = 1.7; for (const c of [$("#rondLoupe"), $("#anneau")]) { c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); } $("#zoom").setAttribute("transform", `translate(${p.x * (1 - k)} ${p.y * (1 - k)}) scale(${k})`); $("#manche").setAttribute("d", `M${p.x + 56} ${p.y + 56}L${p.x + 122} ${p.y + 122}`); }, { signal: Jeu.signal });
      $$(".organe", cavite).forEach(o => { o.setAttribute("tabindex", "0"); o.setAttribute("role", "button"); o.setAttribute("aria-label", "Organe"); });
      Jeu.activer(cavite, ".organe", o => {
        if (phase !== "geste") return; const r = m.recherches[n];
        if (o.dataset.organe !== r.organe) { t.erreur(); return Jeu.dire(r.non, "severe"); }
        o.classList.add("vu"); n++; Jeu.bruit("clic"); if (n === m.recherches.length) { $("#sujet").classList.remove("interactif"); ok(); } else dire();
      });
    }
  };
  Jeu.activer(scene, "[data-suite]", b => Jeu.aller(+b.dataset.suite));
  commencer();
}

/* ------------------------------------------------------------ 5. Organes */
function etapeOrganes(scene) {
  const G = CONTENU.organes, L = G.liste, ids = Object.keys(L), vus = new Set(); let phase = "explorer", faits = 0, cas = 0, t = null, taches = {};
  scene.innerHTML = `<div class="vue"><svg id="table" class="interactif" viewBox="0 0 800 750">${DESSINS.defs}${DESSINS.plateau}${DESSINS.grenouille()}<g id="piques">${PIQUES.membres.map((p, k) => DESSINS.epingle(...p, k)).join("")}<g id="piquesVolets">${PIQUES.volets.map((p, k) => DESSINS.epingle(...p, k)).join("")}</g></g><g id="notes"></g><g id="guide"></g></svg></div>
    <div class="carnet"><h1 id="ot">Les organes internes</h1><p class="consigne" id="oq">Cliquez sur chaque organe pour lire sa fiche.</p><p class="compte" id="oc"></p><div id="of"></div></div>`;
  const svg = $("#table"), g = $(".grenouille", svg), notes = $("#notes"), guide = $("#guide");
  g.classList.add("endormie"); $("#contour").style.display = "none"; placerVolet("G", 1); placerVolet("D", 1);
  $$(".organe", svg).forEach((o, k) => { o.setAttribute("tabindex", "0"); o.setAttribute("role", "button"); o.setAttribute("aria-label", `Organe ${k + 1}`); o.dataset.depot = o.dataset.organe; });
  const compte = (n, max, mot) => { $("#oc").textContent = `${n} ${mot} sur ${max}`; };
  const noter = id => notes.append(svgEl(DESSINS.annotation([L[id].nom], L[id].point, L[id].label)));
  const organe = id => $(`.organe[data-organe=${id}]`, $("#cavite"));
  compte(0, 7, "organes étudiés"); Jeu.dire(G.intro);
  Jeu.definirIndice(() => { const id = ids.find(x => !vus.has(x)); signaler(organe(id)); Jeu.dire("L'organe qui s'illumine attend encore votre visite. Cet indice est gratuit."); });

  function explorer(id) {
    const o = L[id]; Jeu.bruit("clic"); if (!vus.has(id)) { vus.add(id); organe(id).classList.add("vu"); }
    notes.innerHTML = ""; noter(id); compte(vus.size, 7, "organes étudiés"); Jeu.progression(vus.size / 7 * .4);
    $("#of").innerHTML = `<article class="fiche"><h2>${o.nom}</h2><p>${o.fonction}</p><button type="button" class="relire" data-relire="${id}">Rouvrir la planche</button></article>`;
    planche(id);
    if (vus.size === 7 && !$("#bAssocier")) { Jeu.definirIndice(null); $("#oc").insertAdjacentHTML("afterend", `<div><button type="button" class="principal" id="bAssocier">Placer les étiquettes</button></div>`); $("#bAssocier").addEventListener("click", associer); }
  }
  const rouge = (t, mot) => t.replace(new RegExp(`(${mot.split(" ")[0]})`, "i"), '<b class="rouge">$1</b>');
  function planche(id) {
    const o = L[id];
    Jeu.rouleau({ titre: o.nom, kanji: { coeur: "心", poumons: "肺", foie: "肝", estomac: "胃", intestins: "腸", reins: "腎", vessie: "膀" }[id], dessin: DESSINS.planche(id),
      colonnes: [["Fonction", rouge(o.fonction, o.nom)], ["Emplacement", o.lieu], ["Importance", o.importance]], note: G.notesJa[id] });
  }
  Jeu.activer(scene, "[data-relire]", b => planche(b.dataset.relire));
  function associer() {
    phase = "associer"; $("#bAssocier").parentNode.remove(); notes.innerHTML = ""; $$(".organe", svg).forEach(o => o.classList.remove("vu"));
    $("#ot").textContent = "Nommez les organes"; $("#oq").textContent = "Glissez chaque étiquette sur le bon organe, ou cliquez l'une puis l'autre."; compte(0, 7, "étiquettes placées"); Jeu.dire(G.associer);
    taches = Object.fromEntries(ids.map(x => [x, Jeu.tache(`Reconnaître : ${L[x].nom.toLowerCase()}`, "anatomie")]));
    $("#of").innerHTML = `<div class="etiquettes">${melanger(ids).map(x => `<button type="button" class="etiquette" data-nom="${x}">${L[x].nom}</button>`).join("")}</div>`;
    $$(".etiquette", scene).forEach(Jeu.deplacable);
    Jeu.depots((el, c) => {
      const id = el.dataset.nom;
      if (c.dataset.depot !== id) { taches[id].erreur(); refuser(el); return Jeu.dire(`${L[id].nom} : pas ici. ${L[id].indice}`, "severe"); }
      taches[id].reussir(); el.disabled = true; noter(id); faits++; compte(faits, 7, "étiquettes placées"); Jeu.dire(`${L[id].nom}, exact. ${L[id].fonction}`, "content"); Jeu.progression(.4 + faits / 7 * .3);
      if (faits === 7) { Jeu.definirIndice(null); Jeu.apres(2600, diagnostiquer); }
    });
    Jeu.definirIndice(() => { const el = $(".etiquette.choisi", scene) || $(".etiquette:not(:disabled)", scene), id = el.dataset.nom; taches[id].indice(); refuser(el); Jeu.dire(`${L[id].nom} : ${L[id].indice}`); });
  }
  function diagnostiquer() {
    phase = "cas"; Jeu.depots(null); notes.innerHTML = ""; $("#of").innerHTML = ""; $("#ot").textContent = "Diagnostic"; Jeu.dire(G.diagnostic);
    const poser = () => { const c = G.cas[cas]; t = Jeu.tache(c.texte, "raisonnement"); compte(cas + 1, G.cas.length, "cas"); $("#oc").textContent = `Cas ${cas + 1} sur ${G.cas.length}`; $("#oq").textContent = "Cliquez sur l'organe à examiner."; $("#of").innerHTML = `<article class="fiche"><p>${c.texte}</p></article>`; };
    poser(); diagnostiquer.poser = poser;
    Jeu.definirIndice(() => { if (!t) return; t.indice(); Jeu.dire(`Cherchez un organe dont voici la description : ${L[G.cas[cas].organe].indice}`); });
  }
  function repondre(id) {
    if (!t) return; const c = G.cas[cas];
    if (id !== c.organe) { t.erreur(); return Jeu.dire(`${L[id].nom} ? ${L[id].fonction} Ce n'est pas le signe décrit.`, "severe"); }
    t.reussir(); t = null; notes.innerHTML = ""; noter(id); Jeu.dire(c.bravo, "content"); cas++; Jeu.progression(.7 + cas / 3 * .15);
    Jeu.apres(3000, () => { notes.innerHTML = ""; cas < G.cas.length ? diagnostiquer.poser() : retirer(); });
  }
  const cible = (x, y, n) => `<g class="cible" data-n="${n}" tabindex="0" role="button" aria-label="Point ${n}" transform="translate(${x} ${y})"><circle r="17"/><text y="7">${n}</text></g>`;
  function retirer() {
    phase = "fermer"; svg.classList.remove("interactif"); Jeu.definirIndice(null); $("#ot").textContent = "Refermer le sujet"; $("#oq").textContent = "Cliquez sur les quatre épingles des volets."; $("#oc").textContent = ""; $("#of").innerHTML = ""; Jeu.dire(G.epingles);
    guide.innerHTML = PIQUES.volets.map((p, k) => cible(p[0], p[1], k + 1)).join("");
  }
  function fermer() {
    let p = 1; const h = setInterval(() => { p = Math.max(0, p - .05); placerVolet("G", p); placerVolet("D", p); if (!p) { clearInterval(h); coudre(); } }, 25); Jeu.signal.addEventListener("abort", () => clearInterval(h));
  }
  let pts = [], n = 0;
  function coudre() {
    phase = "coudre"; Jeu.curseur("aiguille"); $("#incision").setAttribute("d", "M400 578V296"); t = Jeu.tache("Geste : recoudre le sujet", "geste"); n = 0;
    pts = Array.from({ length: 10 }, (_, k) => [k % 2 ? 424 : 376, 566 - k * 28]);
    guide.innerHTML = `<g class="sutures"></g>` + pts.map((p, k) => cible(p[0], p[1], k + 1)).join(""); $("#oq").textContent = "Cliquez sur les points dans l'ordre pour coudre."; Jeu.dire(G.couture);
    Jeu.definirIndice(() => { t.indice(); signaler($(".cible", guide)); Jeu.dire("Le prochain point s'illumine."); });
  }
  Jeu.activer(guide, ".cible", c => {
    const k = +c.dataset.n;
    if (phase === "fermer") { $(`#piquesVolets [data-epingle="${k - 1}"]`).remove(); c.remove(); Jeu.bruit("pique"); if (!$(".cible", guide)) { phase = "pause"; Jeu.apres(300, fermer); } return; }
    if (phase !== "coudre") return;
    if (k !== n + 1) { t.erreur(); return Jeu.dire(G.coutureErreur, "severe"); }
    c.remove(); Jeu.bruit("pique"); if (n) $(".sutures", guide).append(svgEl(`<path d="M${pts[n - 1]}L${pts[n]}"/>`)); n++;
    if (n === pts.length) { phase = "fin"; t.reussir(); Jeu.definirIndice(null); Jeu.curseur(null); $("#piques").innerHTML = ""; g.classList.remove("endormie"); g.classList.add("bouche-ouverte"); $("#couture").append($(".sutures", guide)); g.classList.add("joyeuse"); Jeu.apres(1500, () => g.classList.remove("bouche-ouverte")); Jeu.progression(1); Jeu.dire(G.fin, "content"); $("#oq").textContent = "Kinchaku est recousue."; $("#of").innerHTML = suivant(5, "Passer l'évaluation"); }
  });
  Jeu.activer($("#cavite"), ".organe", o => { const id = o.dataset.organe; if (phase === "explorer") explorer(id); else if (phase === "associer") { if (!Jeu.deposerChoix(o)) Jeu.dire("Prenez d'abord une étiquette dans le carnet."); } else if (phase === "cas") repondre(id); });
  Jeu.activer(scene, "[data-suite]", b => Jeu.aller(+b.dataset.suite));
}

/* --------------------------------------------------------- 6. Évaluation */
function etapeEvaluation(scene) {
  const E = CONTENU.evaluation; let q = 0; Jeu.dire(E.intro);
  const nomDe = (x, id) => x.type === "organe" ? CONTENU.organes.liste[id].nom : x.type === "outil" ? CONTENU.outils[id].nom : id;
  function afficher() {
    const x = E.questions[q], t = Jeu.tache(`Évaluation : ${x.question}`, "raisonnement", E.points); let repondu = false;
    const images = x.type === "organe" || x.type === "outil";
    scene.innerHTML = `<div class="copie"><div><p class="compte">Question ${q + 1} sur ${E.questions.length}</p><h1>${x.question}</h1><div id="zoneR"></div></div><div id="correction" aria-live="polite"></div></div>`;
    const conclure = juste => {
      repondu = true; juste ? t.reussir() : t.rater(); Jeu.progression((q + 1) / E.questions.length);
      Jeu.dire(juste ? ["Exact.", "Parfaitement.", "Bonne réponse. Vous avez écouté."][q % 3] : "Non. Lisez la correction avant de poursuivre.", juste ? "content" : "severe");
      const fin = q + 1 === E.questions.length;
      $("#correction").innerHTML = `<article class="fiche"><h2>${juste ? "Bonne réponse" : "Correction"}</h2><p>${x.explication}</p>${fin ? suivant(6, "Ouvrir mon dossier") : `<button type="button" class="principal" id="bQ">Question suivante</button>`}</article>`;
      $("#bQ")?.addEventListener("click", () => { q++; afficher(); });
    };
    if (x.type === "ordre") return ordonner(x, conclure);
    $("#zoneR").innerHTML = `<div class="reponses ${images ? "images" : ""}">${melanger(x.reponses.map((r, k) => [r, k])).map(([r, k]) => `<button type="button" class="reponse" data-k="${k}">${x.type === "organe" ? DESSINS.organe(r) : x.type === "outil" ? DESSINS.outil(r) : ""}${nomDe(x, r)}</button>`).join("")}</div>`;
    $$(".reponse", scene).forEach(b => b.addEventListener("click", () => {
      if (repondu) return; const juste = +b.dataset.k === x.bonne;
      $$(".reponse", scene).forEach(r => { r.disabled = true; if (+r.dataset.k === x.bonne) { r.classList.add("juste"); r.insertAdjacentHTML("beforeend", "<em>Bonne réponse</em>"); } });
      if (!juste) { b.classList.add("fausse"); b.insertAdjacentHTML("beforeend", "<em>Votre réponse</em>"); }
      conclure(juste);
    }));
  }
  function ordonner(x, conclure) {
    const pioche = melanger(x.reponses), choix = []; let clos = false;
    const rendre = () => {
      $("#zoneR").innerHTML = `<p class="consigne">Cliquez les gestes du premier au dernier. Cliquez une case remplie pour la vider.</p><br><div class="ordre"><div class="pioche">${pioche.filter(r => !choix.includes(r)).map(r => `<button type="button" class="reponse" data-r="${echapper(r)}">${r}</button>`).join("")}</div><ol>${x.reponses.map((r, k) => `<li><button type="button" class="case ${choix[k] ? "remplie" : ""} ${clos ? (choix[k] === r ? "juste" : "fausse") : ""}" data-c="${k}" ${choix[k] && !clos ? "" : "disabled"}>${k + 1}. ${choix[k] || ""}${clos && choix[k] !== r ? `<br><small>Attendu : ${r}</small>` : ""}</button></li>`).join("")}</ol></div>${choix.length === x.reponses.length && !clos ? `<br><button type="button" class="principal" id="bV">Valider l'ordre</button>` : ""}`;
      $$("[data-r]", scene).forEach(b => b.addEventListener("click", () => { choix.push(b.dataset.r); Jeu.bruit("clic"); rendre(); }));
      $$("[data-c]", scene).forEach(b => b.addEventListener("click", () => { choix.splice(+b.dataset.c, 1); rendre(); }));
      $("#bV")?.addEventListener("click", () => { clos = true; rendre(); conclure(choix.every((r, k) => r === x.reponses[k])); });
    };
    rendre();
  }
  Jeu.activer(scene, "[data-suite]", b => Jeu.aller(+b.dataset.suite));
  afficher();
}

/* ------------------------------------------------------ Dossier médical */
function dossierFinal(scene) {
  const b = Jeu.bilan(), a = b.appreciation, A = CONTENU.atelier;
  const niveau = p => p >= 75 ? "Acquise" : p >= 50 ? "En progrès" : "À travailler";
  scene.innerHTML = `<div class="dossier"><div><p class="compte">${A.projet}, laboratoire de ${A.village}</p><h1>Dossier médical</h1>
      <p>Élève : <strong>${echapper(Jeu.etat.nom)}</strong><br>Sujet étudié : ${A.grenouille}, spécimen recousu<br>Date : ${new Date().toLocaleDateString("fr-FR", { dateStyle: "long" })}</p>
      <div class="verdict"><b>${b.pct} %</b><p><strong>${a.titre}</strong>${a.detail}</p></div>
      <dl class="releve"><div><dt>Temps</dt><dd>${b.temps}</dd></div><div><dt>Points</dt><dd>${b.points} / ${b.max}</dd></div><div><dt>Réussies</dt><dd>${b.reussites}</dd></div><div><dt>Erreurs</dt><dd>${b.erreurs}</dd></div></dl>
      <h2>Compétences</h2><ul class="bilan">${b.parCompetence.map(c => `<li><span>${c.nom}</span><span class="jauge"><i style="width:${c.pct}%"></i></span><strong>${niveau(c.pct)}</strong></li>`).join("")}</ul></div>
    <div><div class="sujet-final"><svg viewBox="0 0 800 740">${DESSINS.defs}${DESSINS.grenouille()}</svg></div>
      <svg class="tampon" viewBox="0 0 200 200" role="img" aria-label="Tampon officiel de ${A.village}"><g fill="none" stroke="currentColor"><circle cx="100" cy="100" r="92" stroke-width="8"/><circle cx="100" cy="100" r="79" stroke-width="3"/></g><g fill="currentColor" text-anchor="middle" class="titre-svg"><text x="100" y="118" font-size="72">${a.sceau}</text><text x="100" y="52" font-size="22">${A.villageKanji}</text><text x="100" y="156" font-size="19">Examen visé</text></g></svg>
      <p class="mot">« ${a.mot} »<br>${A.professeur}</p>
      <h2>À revoir</h2>${b.aRevoir.length ? `<ul class="revoir">${b.aRevoir.slice(0, 6).map(x => `<li>${x}</li>`).join("")}</ul>${b.aRevoir.length > 6 ? `<p class="compte">et ${b.aRevoir.length - 6} autres points</p>` : ""}` : "<p>Rien à signaler.</p>"}
      <p class="compte" id="registreNote"></p>
      <div class="actions" style="margin-top:12px"><button type="button" class="principal" id="bEncore">Recommencer l'expérience</button><button type="button" class="secondaire" id="bImprimer">Imprimer le dossier</button></div></div></div>`;
  Registre.enregistrer({ nom: Jeu.etat.nom, pct: b.pct, points: b.points, max: b.max, temps: b.temps, erreurs: b.erreurs, appreciation: a.titre })
    .then(ok => { const n = $("#registreNote"); if (n && ok) n.textContent = "Ce dossier a été versé au registre du maître de l'atelier (nom et résultat)."; });
  $("#couture").innerHTML = `<g class="sutures"><path d="M376 566L424 538L376 510L424 482L376 454L424 426L376 398L424 370L376 342L424 314"/></g>`;
  Jeu.dire(a.mot, b.pct >= 50 ? "content" : "severe"); Jeu.apres(1350, () => Jeu.bruit("tampon"));
  $("#bEncore").addEventListener("click", Jeu.recommencer); $("#bImprimer").addEventListener("click", () => print());
}

const ETAPES = [etapeAccueil, etapeMateriel, etapeObservation, etapeDissection, etapeOrganes, etapeEvaluation, dossierFinal];
Jeu.initialiser();
Registre.brancher();
