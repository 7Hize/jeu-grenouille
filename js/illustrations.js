/* =====================================================================
   ILLUSTRATIONS : tous les dessins SVG du jeu (créations originales).
   Style : anime, contours nets, ombres franches, reflets brillants.
   Repère de la grenouille : 800 x 740, axe du corps à x = 400.
   ===================================================================== */
const DESSINS = (() => {

  /* ------------------------------------------------------ Instruments
     Métal poli, manches de bois ou gainés de tissu, contour d'encre. */
  const L = 'stroke="#1e140c" stroke-width="2.6" stroke-linejoin="round"';
  const acier = (id, a = "#ffffff", b = "#b9c2cc", c = "#5f6b78") => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}"/><stop offset=".35" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const bois = id => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6b3d1c"/><stop offset=".45" stop-color="#b5763d"/><stop offset="1" stop-color="#5a3216"/></linearGradient>`;
  const ruban = (x, y, w, n, c = "#a3271f") => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * 7}l${w} 5" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/><path d="M${x} ${y + i * 7}l${w} 5" stroke="#ff8c76" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>`).join("");
  const outils = {
    scalpel: `<defs>${acier("aSc")}${bois("bSc")}</defs><g class="o-lame"><path d="M54 54V30Q56 12 70 4Q66 22 66 54Z" fill="url(#aSc)" ${L}/><path d="M66 8Q58 18 57.5 34V52" fill="none" stroke="#fff" stroke-width="2.2" opacity=".9"/><path d="M67 10L66 50" stroke="#2c333b" stroke-width="1" opacity=".5"/></g>
      <rect x="51" y="50" width="18" height="8" rx="2" fill="#d8b45a" ${L}/><rect x="52" y="57" width="16" height="58" rx="6" fill="url(#bSc)" ${L}/>${ruban(52, 64, 16, 6)}<path d="M56 60v50" stroke="#ffe1b8" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>`,
    pince: `<defs>${acier("aPi")}</defs><g class="o-bras-a"><path d="M58 112C44 80 46 40 55 8" fill="none" stroke="#1e140c" stroke-width="10.5" stroke-linecap="round"/><path d="M58 112C44 80 46 40 55 8" fill="none" stroke="url(#aPi)" stroke-width="6.5" stroke-linecap="round"/><path d="M48 58l5 2M47.5 66l5 2M48 74l5 2" stroke="#4d5763" stroke-width="2"/></g>
      <g class="o-bras-b"><path d="M62 112C76 80 74 40 65 8" fill="none" stroke="#1e140c" stroke-width="10.5" stroke-linecap="round"/><path d="M62 112C76 80 74 40 65 8" fill="none" stroke="url(#aPi)" stroke-width="6.5" stroke-linecap="round"/><path d="M72 58l-5 2M72.5 66l-5 2M72 74l-5 2" stroke="#4d5763" stroke-width="2"/></g>
      <circle cx="60" cy="110" r="7" fill="#d8b45a" ${L}/><path d="M57 24v40" stroke="#fff" stroke-width="1.6" opacity=".8" stroke-linecap="round"/>`,
    ciseaux: `<defs>${acier("aCi")}</defs><g class="o-lame-a"><path d="M47 88L67 8L74 12L58 90Z" fill="url(#aCi)" ${L}/><circle cx="40" cy="100" r="13" fill="none" stroke="#1e140c" stroke-width="10"/><circle cx="40" cy="100" r="13" fill="none" stroke="#2f4a6b" stroke-width="6"/><path d="M33 92a10 10 0 0 1 12 -2" stroke="#9fc2e8" stroke-width="2" fill="none"/></g>
      <g class="o-lame-b"><path d="M73 88L53 8L46 12L62 90Z" fill="url(#aCi)" ${L}/><circle cx="80" cy="100" r="13" fill="none" stroke="#1e140c" stroke-width="10"/><circle cx="80" cy="100" r="13" fill="none" stroke="#2f4a6b" stroke-width="6"/><path d="M73 92a10 10 0 0 1 12 -2" stroke="#9fc2e8" stroke-width="2" fill="none"/></g>
      <circle cx="60" cy="58" r="5.5" fill="#d8b45a" ${L}/><path d="M66 16L58 50" stroke="#fff" stroke-width="1.8" opacity=".85"/>`,
    aiguille: `<defs>${acier("aAi")}</defs><path d="M34 36C6 62 42 78 24 98C14 110 56 116 64 98" fill="none" stroke="#5c0f0b" stroke-width="5" stroke-linecap="round"/><path d="M34 36C6 62 42 78 24 98C14 110 56 116 64 98" fill="none" stroke="#c8352b" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 28Q76 34 100 94" fill="none" stroke="#1e140c" stroke-width="7.5" stroke-linecap="round"/><path d="M30 28Q76 34 100 94" fill="none" stroke="url(#aAi)" stroke-width="4" stroke-linecap="round"/><ellipse cx="34" cy="29" rx="4" ry="1.6" fill="#1e140c"/><path d="M40 30Q72 38 90 76" fill="none" stroke="#fff" stroke-width="1.2" opacity=".9"/>`,
    plateau: `<defs>${bois("bPl")}</defs><rect x="8" y="30" width="104" height="66" rx="8" fill="url(#bPl)" ${L}/><rect x="17" y="38" width="86" height="48" rx="4" fill="#3e4a3a" ${L}/><path d="M22 44q30 -4 60 2" stroke="#7d8f73" stroke-width="3" stroke-linecap="round" opacity=".7"/><g fill="#d6c7a0" opacity=".55"><circle cx="34" cy="70" r="2"/><circle cx="72" cy="60" r="2"/><circle cx="88" cy="74" r="2"/></g><path d="M14 34h92" stroke="#f0c48a" stroke-width="2" opacity=".6"/>`,
    gants: `<g ${L} fill="#f3ead8"><rect x="37" y="28" width="12" height="44" rx="6"/><rect x="49" y="14" width="12" height="54" rx="6"/><rect x="61" y="17" width="12" height="52" rx="6"/><rect x="73" y="30" width="11" height="40" rx="5.5"/><rect x="22" y="50" width="13" height="36" rx="6.5" transform="rotate(-32 30 78)"/><rect x="37" y="54" width="47" height="42" rx="12"/></g><path d="M40 60q20 8 40 0" stroke="#c9b89a" stroke-width="2" fill="none"/><path d="M44 34v18M56 20v26M68 24v24" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><rect x="36" y="90" width="49" height="20" rx="5" fill="#2f4a6b" ${L}/><path d="M40 100h41" stroke="#9fc2e8" stroke-width="2" stroke-dasharray="4 3"/>`,
    epingles: `<g stroke="#1e140c" stroke-width="5.5" stroke-linecap="round"><path d="M32 34L46 104M62 24L62 106M90 36L78 104"/></g><g stroke="#e9eef3" stroke-width="2.6" stroke-linecap="round"><path d="M32 34L46 104M62 24L62 106M90 36L78 104"/></g><g ${L}><circle cx="31" cy="28" r="11" fill="#c8352b"/><circle cx="62" cy="18" r="11" fill="#2f6e9a"/><circle cx="91" cy="30" r="11" fill="#d8b45a"/></g><g fill="#fff"><circle cx="27" cy="24" r="3.5"/><circle cx="58" cy="14" r="3.5"/><circle cx="87" cy="26" r="3.5"/></g>`,
    etoile: `<defs>${acier("aEt", "#ffffff", "#9aa5b1", "#3d4651")}</defs><path d="M60 6L70 48L114 60L70 72L60 114L50 72L6 60L50 48Z" fill="url(#aEt)" ${L}/><path d="M60 10L60 60L10 60L50 48ZM110 60L60 60L60 110L70 72Z" fill="#000" opacity=".18"/><circle cx="60" cy="60" r="9" fill="#2c2018" ${L}/><path d="M58 16L54 50" stroke="#fff" stroke-width="2" opacity=".85"/>`,
    pinceau: `<rect x="55" y="6" width="10" height="62" rx="4" fill="#7c9a3e" ${L}/><path d="M55 22h10M55 40h10M55 56h10" stroke="#4d6626" stroke-width="2"/><rect x="53" y="62" width="14" height="12" fill="#d8b45a" ${L}/><path d="M52 74Q44 96 60 116Q76 96 68 74Z" fill="#2a1d16" ${L}/><path d="M57 80Q54 96 60 108" stroke="#8c7a6c" stroke-width="2" fill="none"/>`,
    eventail: `<path d="M60 102L10 52A70 70 0 0 1 110 52Z" fill="#f6ecd6" ${L}/><path d="M60 102L10 52A70 70 0 0 1 33 36ZM60 102L60 30A70 70 0 0 1 87 36Z" fill="#c8352b" opacity=".9"/><g stroke="#6b3d1c" stroke-width="2.2"><path d="M60 102L10 52M60 102L33 36M60 102V30M60 102L87 36M60 102L110 52"/></g><circle cx="60" cy="102" r="5.5" fill="#d8b45a" ${L}/>`
  };
  const outil = id => `<svg viewBox="0 0 120 120" aria-hidden="true" data-o="${id}">${outils[id]}</svg>`;

  /* ---------------------------------------- Organes (rendu réaliste, humide)
     Ordre de dessin = profondeur : les reins sont au fond, le cœur dessus. */
  const H = (d, w = 2.4, o = .55) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  const miroirX = s => `<g transform="translate(800 0) scale(-1 1)">${s}</g>`;
  const rein = `<path d="M318 470C298 474 294 542 312 558C330 564 338 540 334 516C332 496 336 472 318 470Z" fill="url(#gRein)" stroke="#3a0d12" stroke-width="1.6"/><path d="M327 476C333 500 332 530 326 552" stroke="#e7a43c" stroke-width="3.5" fill="none" opacity=".9"/>${H("M306 488C302 502 302 520 305 534", 2, .45)}<path d="M334 500l14 4M334 526l14 -2" stroke="#7a1520" stroke-width="2"/>`;
  const poumon = `<g class="souffle-poumon"><path d="M332 344C300 338 284 374 288 410C291 440 316 450 332 432C346 414 350 362 332 344Z" fill="url(#gPoumon)" stroke="#7d2c3c" stroke-width="1.6"/><path d="M332 344C300 338 284 374 288 410C291 440 316 450 332 432C346 414 350 362 332 344Z" fill="url(#alveoles)" opacity=".55"/><path d="M332 350C322 372 316 400 318 428M326 372l-14 10M322 400l-14 6" stroke="#a64457" stroke-width="1.6" fill="none" opacity=".8"/>${H("M300 376C296 392 296 410 300 422", 2.6, .6)}</g>`;
  const organes = {
    reins: rein + miroirX(rein),
    poumons: poumon + miroirX(poumon),
    intestins: `<path d="M414 506L346 476L330 546L404 566L460 548Z" fill="#f7e6d8" opacity=".38"/><g stroke="#c0464a" stroke-width="1.2" opacity=".7" fill="none"><path d="M414 506L352 486M414 506L340 520M414 506L356 540M414 506L392 556M414 506L446 540"/></g>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M430 524C464 518 480 540 472 562C464 580 432 584 404 586" stroke="#5e2a28" stroke-width="27"/><path d="M430 524C464 518 480 540 472 562C464 580 432 584 404 586" stroke="#c99482" stroke-width="22"/><path d="M432 530C458 528 470 544 464 560" stroke="#f3d6c8" stroke-width="3" opacity=".8"/>
        <path d="M470 488C462 500 440 502 424 494C404 486 372 474 350 482C330 490 336 512 360 512C388 512 420 506 430 520C440 534 412 542 384 538C356 534 332 538 340 556C348 570 380 564 404 560" stroke="#6b2a2c" stroke-width="18"/>
        <path d="M470 488C462 500 440 502 424 494C404 486 372 474 350 482C330 490 336 512 360 512C388 512 420 506 430 520C440 534 412 542 384 538C356 534 332 538 340 556C348 570 380 564 404 560" stroke="#e5a39b" stroke-width="13.5"/>
        <path d="M470 488C462 500 440 502 424 494C404 486 372 474 350 482C330 490 336 512 360 512C388 512 420 506 430 520C440 534 412 542 384 538C356 534 332 538 340 556C348 570 380 564 404 560" stroke="#fff" stroke-width="2.2" opacity=".55" stroke-dasharray="18 26" transform="translate(-2 -3)"/>
        <path d="M470 488C462 500 440 502 424 494" stroke="#d9867c" stroke-width="13.5"/></g>`,
    estomac: `<path d="M470 398C500 396 516 430 510 462C504 490 484 500 466 494C450 488 454 470 466 462C478 452 480 436 470 420C462 410 458 400 470 398Z" fill="url(#gEstomac)" stroke="#6e3326" stroke-width="1.8"/><path d="M480 410C494 428 498 452 490 474M470 430C476 446 474 460 468 470M486 420q-8 6 -6 16M496 452q-8 2 -10 12" stroke="#b96f56" stroke-width="1.8" fill="none" opacity=".85"/>${H("M478 404C496 412 504 436 502 456", 3, .6)}<circle cx="492" cy="470" r="2.2" fill="#fff" opacity=".8"/>`,
    foie: `<g stroke="#3e1111" stroke-width="1.8"><path d="M300 372C310 350 352 346 384 360C396 372 388 400 370 420C350 440 316 444 302 426C292 410 292 388 300 372Z" fill="url(#gFoie)"/><path d="M420 362C446 346 490 350 506 372C518 392 508 430 484 446C460 460 432 450 424 428C418 410 410 378 420 362Z" fill="url(#gFoie)"/><path d="M372 350C392 340 418 340 432 352C440 366 430 392 410 398C392 404 372 396 366 380C362 368 364 356 372 350Z" fill="url(#gFoie)"/></g>
      ${H("M308 380C322 362 350 358 372 366", 3.2, .55)}${H("M430 366C452 356 482 360 496 374", 3.2, .55)}${H("M378 354C394 348 412 348 424 354", 2.6, .6)}<circle cx="330" cy="374" r="2.4" fill="#fff" opacity=".85"/><circle cx="470" cy="366" r="2.4" fill="#fff" opacity=".85"/>
      <g class="vesicule"><ellipse cx="408" cy="412" rx="10" ry="13" fill="url(#gVesicule)" stroke="#1f4a37" stroke-width="1.6"/>${H("M403 404q-2 6 0 12", 2, .7)}</g>`,
    vessie: `<path d="M400 552C384 540 362 548 364 566C366 582 386 590 400 584C414 590 434 582 436 566C438 548 416 540 400 552Z" fill="url(#gVessie)" stroke="#a48a3f" stroke-width="1.6"/><path d="M372 560q10 -2 16 6M428 560q-10 -2 -16 6M380 576q8 2 14 -4" stroke="#c0464a" stroke-width="1" fill="none" opacity=".8"/>${H("M372 556C378 550 388 550 392 556", 2.4, .8)}`,
    coeur: `<g class="battement"><path d="M400 318C396 304 386 294 376 288M400 318C406 304 416 294 426 288" fill="none" stroke="#5a0f14" stroke-width="9" stroke-linecap="round"/><path d="M400 318C396 304 386 294 376 288M400 318C406 304 416 294 426 288" fill="none" stroke="#c9554f" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M376 320C370 304 386 298 398 306C406 296 426 300 426 314C426 326 410 330 400 328C388 332 378 330 376 320Z" fill="#7a1f35" stroke="#3a0812" stroke-width="1.6"/><path d="M380 324C392 316 412 316 424 324C428 342 416 362 400 374C384 362 374 342 380 324Z" fill="url(#gCoeur)" stroke="#3a0812" stroke-width="1.8"/>
      <path d="M396 330C392 344 394 356 400 366" stroke="#5a0f14" stroke-width="1.4" fill="none" opacity=".7"/>${H("M386 330C384 340 386 348 390 354", 2.6, .7)}<circle cx="412" cy="332" r="2" fill="#fff" opacity=".9"/><ellipse cx="400" cy="335" rx="30" ry="42" fill="none" stroke="#fff" stroke-width="1" opacity=".18"/></g>`
  };
  /* Organes annexes : visibles, nommés au survol, sans fiche à part */
  const annexes = {
    corpsAdipeux: { nom: "Corps adipeux", d: `<g fill="url(#gGras)" stroke="#9a5d12" stroke-width="1.4"><path d="M322 470q-14 22 -8 50q6 10 13 -2q5 -24 -5 -48z"/><path d="M334 474q-6 26 0 52q8 8 12 -4q2 -26 -12 -48z"/><path d="M472 486q-10 18 -4 40q6 8 11 -2q3 -20 -7 -38z"/></g>${H("M318 486q-4 14 -2 28", 1.8, .7)}` },
    rate: { nom: "Rate", d: `<ellipse cx="456" cy="508" rx="11" ry="9" fill="url(#gRate)" stroke="#3a0812" stroke-width="1.4"/>${H("M450 504q4 -3 9 -2", 1.8, .7)}` },
    pancreas: { nom: "Pancréas", d: `<path d="M436 476C446 468 464 470 472 480C468 492 452 494 440 490C430 487 428 481 436 476Z" fill="url(#gPancreas)" stroke="#9a7430" stroke-width="1.4"/><g fill="#fff3d0" opacity=".7"><circle cx="446" cy="478" r="2"/><circle cx="456" cy="482" r="2"/><circle cx="464" cy="478" r="1.8"/></g>` }
  };
  const sousNoms = { foie: "Foie : lobes droit, médian et gauche, vésicule biliaire", intestins: "Duodénum, intestin grêle et gros intestin" };
  const ordreOrganes = ["reins", "poumons", "intestins", "estomac", "foie", "vessie", "coeur"];
  const cadres = { coeur: "358 282 84 98", poumons: "278 330 244 126", foie: "286 336 236 124", estomac: "444 388 80 114", intestins: "320 466 168 126", reins: "284 462 232 106", vessie: "352 534 96 60" };
  const organe = id => `<svg viewBox="${cadres[id]}" aria-hidden="true"><defs>${gradOrganes}</defs>${organes[id]}</svg>`;
  const gradOrganes = `
    <radialGradient id="gFoie" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#c0645a"/><stop offset=".45" stop-color="#8a3029"/><stop offset="1" stop-color="#4b1414"/></radialGradient>
    <radialGradient id="gPoumon" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f7c3c6"/><stop offset=".5" stop-color="#df8f99"/><stop offset="1" stop-color="#a14e60"/></radialGradient>
    <radialGradient id="gCoeur" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#e2635a"/><stop offset=".5" stop-color="#a82427"/><stop offset="1" stop-color="#560c13"/></radialGradient>
    <radialGradient id="gEstomac" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#f6d6bb"/><stop offset=".55" stop-color="#d79e82"/><stop offset="1" stop-color="#9c5a45"/></radialGradient>
    <radialGradient id="gVessie" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#fffbe4" stop-opacity=".95"/><stop offset="1" stop-color="#e2c97a" stop-opacity=".85"/></radialGradient>
    <radialGradient id="gRein" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#b54c48"/><stop offset="1" stop-color="#5e1a1f"/></radialGradient>
    <radialGradient id="gPancreas" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fbe8b8"/><stop offset="1" stop-color="#d1a95e"/></radialGradient>
    <radialGradient id="gRate" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#b23b4a"/><stop offset="1" stop-color="#4e0e1d"/></radialGradient>
    <radialGradient id="gGras" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#e0952a"/></radialGradient>
    <radialGradient id="gVesicule" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#9ed4b6"/><stop offset="1" stop-color="#2f6b52"/></radialGradient>
    <pattern id="alveoles" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.6" fill="none" stroke="#fff" stroke-width=".9" opacity=".55"/></pattern>`;


  /* ------------------------------------------------------- Grenouille
     Peluche de polaire verte, contour d'encre, ombre franche (cel). */
  const CAVITE = "M400 285C310 285 262 345 262 437C262 530 310 590 400 590C490 590 538 530 538 437C538 345 490 285 400 285Z";
  const VOLET_G = "M400 285C310 285 262 345 262 437C262 530 310 590 400 590Z";
  const VOLET_D = "M400 285C490 285 538 345 538 437C538 530 490 590 400 590Z";
  const TETE = "M235 205C235 125 320 96 400 96C480 96 565 125 565 205C565 275 490 304 400 304C310 304 235 275 235 205Z";
  const CORPS = "M400 262C520 262 592 340 592 440C592 550 515 632 400 632C285 632 208 550 208 440C208 340 280 262 400 262Z";
  const BRAS = "M262 345C205 352 165 320 134 262";
  const JAMBE = "M282 560C215 548 150 500 132 545C118 582 150 612 122 650";
  const ENCRE = "#173210", VERT = "#5cc63a", OMBRE = "#3c962a", CLAIR = "#a6ea6e";

  /* forme ombrée : base sombre + même forme claire décalée vers le haut-gauche (ombre franche en croissant) */
  const cel = (d, clip, dx = -20, dy = -18, k = .97) => `<path d="${d}" fill="${OMBRE}"/><g clip-path="url(#${clip})"><path d="${d}" fill="url(#tissu)" transform="translate(${dx} ${dy}) translate(400 440) scale(${k}) translate(-400 -440)"/><path d="${d}" fill="url(#polaire)"/></g>`;

  const main = `<g stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"><path d="M112 262C96 246 74 236 78 224C84 214 102 224 114 236C108 214 96 192 108 186C120 182 126 206 130 226C132 204 132 180 144 180C158 182 150 208 148 230C158 216 172 204 180 212C188 224 166 242 156 262C146 284 122 280 112 262Z" fill="url(#tissu)"/></g><path d="M96 230q8 4 12 10M120 196q4 12 4 24M140 190q2 12 0 24" stroke="${CLAIR}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/>`;
  const pied = `<path d="M106 634C80 634 44 628 40 642C38 656 58 654 64 662C48 670 44 684 56 690C66 694 78 684 86 688C82 704 90 716 102 712C112 708 112 694 120 692C132 704 146 708 152 698C156 686 144 678 146 666C158 660 166 646 156 638C144 630 128 636 106 634Z" fill="url(#tissu)" stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"/><path d="M104 652L56 646M104 660L62 682M110 666L102 700M118 664L142 696" stroke="${OMBRE}" stroke-width="3.5" stroke-linecap="round"/><path d="M60 644q10 -4 22 -2" stroke="${CLAIR}" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  const membre = (d, bout, zone) => {
    const un = `<path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="64" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${OMBRE}" stroke-width="54" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${VERT}" stroke-width="40" stroke-linecap="round" transform="translate(-4 -6)"/><path d="${d}" fill="none" stroke="url(#polaire)" stroke-width="54" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${CLAIR}" stroke-width="5" stroke-linecap="round" opacity=".6" transform="translate(-10 -14)"/><path d="${d}" fill="none" stroke="#eafbd6" stroke-width="2.4" stroke-dasharray="9 8" opacity=".75"/>${bout}`;
    return `<g class="${zone}">${un}<g transform="translate(800 0) scale(-1 1)">${un}</g></g>`;
  };
  const oeil = x => `<g><circle cx="${x}" cy="100" r="49" fill="${OMBRE}" stroke="${ENCRE}" stroke-width="5.5"/><circle cx="${x - 5}" cy="95" r="42" fill="url(#tissu)"/><circle cx="${x}" cy="100" r="49" fill="url(#polaire)"/>
    <g class="globe"><circle cx="${x}" cy="96" r="34" fill="#fffdf5" stroke="${ENCRE}" stroke-width="4"/><path d="M${x - 30} 106a34 34 0 0 0 60 0" fill="#d9e4f2" opacity=".7"/><circle cx="${x + (x < 400 ? 4 : -4)}" cy="99" r="19" fill="#15110d"/><circle cx="${x + (x < 400 ? 4 : -4)}" cy="99" r="19" fill="none" stroke="#3b2f25" stroke-width="3" opacity=".7"/><circle cx="${x + (x < 400 ? 12 : 4)}" cy="89" r="7" fill="#fff"/><circle cx="${x + (x < 400 ? -2 : -10)}" cy="108" r="3" fill="#fff" opacity=".9"/></g></g>`;

  const defs = `<defs>
    <linearGradient id="tissu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#79d84f"/><stop offset="1" stop-color="${VERT}"/></linearGradient>
    <pattern id="polaire" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M2 3l3 1M9 2l2 3M6 9l3 1M11 11l2 2M1 12l2 -1" stroke="#ffffff" stroke-width="1" opacity=".16" stroke-linecap="round"/><path d="M4 6l2 1M12 6l1 2" stroke="#173210" stroke-width="1" opacity=".1" stroke-linecap="round"/></pattern>
    <pattern id="tresse" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="url(#polaire)"/></pattern>
    <linearGradient id="ventre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f9d7"/><stop offset="1" stop-color="#cfe6a6"/></linearGradient>
    <radialGradient id="peauInt" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#e9a6a0"/><stop offset=".7" stop-color="#c9706d"/><stop offset="1" stop-color="#9c4a4c"/></radialGradient>
    <pattern id="doublure" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#d4807a"/><path d="M0 30C14 24 20 36 32 28S50 20 60 26M18 0C22 14 14 22 22 34M44 60C40 48 48 40 42 30" fill="none" stroke="#9c2e3a" stroke-width="1.4" opacity=".75"/><path d="M8 46C20 40 28 50 38 44" fill="none" stroke="#4a5d9c" stroke-width="1.1" opacity=".5"/><circle cx="50" cy="12" r="1.5" fill="#fff" opacity=".5"/></pattern>
    <radialGradient id="gCavite" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#b9535a"/><stop offset=".6" stop-color="#7e2632"/><stop offset="1" stop-color="#3e0e18"/></radialGradient>
    <radialGradient id="creux" cx=".5" cy=".45" r=".6"><stop offset=".6" stop-color="#2a0710" stop-opacity="0"/><stop offset="1" stop-color="#2a0710" stop-opacity=".7"/></radialGradient>
    <radialGradient id="reflet" cx=".3" cy=".25" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <pattern id="cire" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M4 30q10 -6 18 0M24 10q8 -4 12 2" stroke="#56664f" stroke-width="2" fill="none" opacity=".6"/><circle cx="32" cy="32" r="1.6" fill="#8fa486" opacity=".5"/></pattern>
    ${gradOrganes}
    <filter id="ombre" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="9" flood-color="#2b1a0c" flood-opacity=".4"/></filter>
    <clipPath id="clipCavite"><path d="${CAVITE}"/></clipPath>
    <clipPath id="clipCorps"><path d="${CORPS}"/></clipPath>
    <clipPath id="clipTete"><path d="${TETE}"/></clipPath>
    <clipPath id="clipLoupe"><circle id="rondLoupe" r="74" cx="-300" cy="-300"/></clipPath>
  </defs>`;

  /* fond de la cavité : paroi musculaire, ligne médiane, membrane brillante */
  const paroi = `<path d="${CAVITE}" fill="url(#gCavite)"/><g fill="none" stroke="#d47a80" stroke-width="1.6" opacity=".45"><path d="M290 380Q340 360 380 372M286 430Q336 414 378 424M292 486Q338 472 380 480M298 536Q340 524 380 532M510 380Q460 360 420 372M514 430Q464 414 422 424M508 486Q462 472 420 480M502 536Q460 524 420 532"/></g><path d="M400 296V580" stroke="#e6a3a6" stroke-width="5" opacity=".45"/><path d="${CAVITE}" fill="url(#reflet)"/>`;

  /* interactif : ajoute les organes sélectionnables (étapes 4 et 5) */
  function grenouille() {
    return `<g class="grenouille" filter="url(#ombre)">
      ${membre(JAMBE, pied, "f-jambes")}
      ${membre(BRAS, main, "f-bras")}
      <path d="${CORPS}" fill="none" stroke="${ENCRE}" stroke-width="11"/>${cel(CORPS, "clipCorps", -22, -22, .98)}
      <path d="M262 380C252 420 254 470 270 512" stroke="${CLAIR}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".55"/>
      <path d="M236 470C232 500 240 540 260 566" stroke="#eafbd6" stroke-width="2.6" stroke-dasharray="9 8" fill="none" opacity=".7"/><path d="M564 470C568 500 560 540 540 566" stroke="#eafbd6" stroke-width="2.6" stroke-dasharray="9 8" fill="none" opacity=".7"/>
      <g class="rapiece"><path d="M540 552C556 528 584 526 592 540C584 560 560 574 540 552Z" fill="#2f7a22" stroke="${ENCRE}" stroke-width="3.5"/><path d="M546 550C560 542 574 538 586 540" stroke="#a6ea6e" stroke-width="2.2" fill="none"/><path d="M546 552C558 538 578 532 588 540" fill="none" stroke="#eafbd6" stroke-width="2" stroke-dasharray="5 4" opacity=".8"/></g>
      <g id="cavite">${paroi}
        <g clip-path="url(#clipCavite)">${ordreOrganes.map((o, k) => {
          const avant = o === "intestins" ? Object.entries(annexes).filter(([a]) => a !== "pancreas").map(([a, x]) => `<g class="annexe" data-nom="${x.nom}">${x.d}</g>`).join("") : o === "estomac" ? `<g class="annexe" data-nom="${annexes.pancreas.nom}">${annexes.pancreas.d}</g>` : "";
          return `${avant}<g class="organe" data-organe="${o}"${sousNoms[o] ? ` data-detail="${sousNoms[o]}"` : ""}>${organes[o]}</g>`;
        }).join("")}</g>
        <path d="${CAVITE}" fill="url(#creux)" pointer-events="none"/></g>
      <g id="volets">
        <g id="voletG"><path class="v-face" d="${VOLET_G}"/><path class="v-couture" d="M392 298C318 300 274 352 274 437C274 522 318 576 392 578" /></g>
        <g id="voletD"><path class="v-face" d="${VOLET_D}"/><path class="v-couture" d="M408 298C482 300 526 352 526 437C526 522 482 576 408 578"/></g>
      </g>
      <path id="contour" d="${CAVITE}" fill="none" stroke="${ENCRE}" stroke-width="4"/>
      <path id="incision" d="" fill="none" stroke="#5a0f14" stroke-width="7" stroke-linecap="round"/>
      <g id="couture"></g>
      <g class="f-tete">${oeil(305)}${oeil(495)}
        <path d="${TETE}" fill="none" stroke="${ENCRE}" stroke-width="11"/>${cel(TETE, "clipTete", -18, -20, .97)}
        <path d="M262 168C270 140 300 122 330 116" stroke="${CLAIR}" stroke-width="7" stroke-linecap="round" fill="none" opacity=".6"/>
        <g class="globes-devant"></g>
        <ellipse cx="270" cy="200" rx="22" ry="13" fill="#ff8f9a" opacity=".75"/><ellipse cx="530" cy="200" rx="22" ry="13" fill="#ff8f9a" opacity=".75"/>
        <path d="M262 196l6 -6M272 198l6 -6M526 196l6 -6M536 198l6 -6" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>
        <ellipse cx="382" cy="158" rx="5" ry="7" fill="${ENCRE}"/><ellipse cx="418" cy="158" rx="5" ry="7" fill="${ENCRE}"/>
        <g class="m-ouvert"><path d="M292 206Q400 196 508 206Q400 300 292 206Z" fill="#5a1420" stroke="${ENCRE}" stroke-width="6" stroke-linejoin="round"/><path d="M350 238Q400 226 450 238Q400 276 350 238Z" fill="#e87c8a"/><path d="M370 240q30 -6 60 0" stroke="#fff" stroke-width="2.4" opacity=".5" fill="none"/></g>
        <g class="m-ferme"><path d="M296 212Q400 262 504 212" fill="none" stroke="${ENCRE}" stroke-width="7" stroke-linecap="round"/><path d="M296 212q-8 -4 -12 -12M504 212q8 -4 12 -12" stroke="${ENCRE}" stroke-width="6" stroke-linecap="round"/><path d="M330 228l4 10M366 238l2 10M400 242v10M434 238l-2 10M470 228l-4 10" stroke="#eafbd6" stroke-width="2.6" stroke-linecap="round" opacity=".85"/></g>
      </g>
    </g>`;
  }

  /* Zones transparentes et cliquables posées sur la grenouille */
  const miroir = s => `${s}<g transform="translate(800 0) scale(-1 1)">${s}</g>`;
  const zonesExternes = {
    peau: `<path d="${CORPS}"/>`,
    jambes: miroir(`<path class="trait" d="${JAMBE}"/><circle cx="102" cy="670" r="56"/>`),
    bras: miroir(`<path class="trait" d="${BRAS}"/><circle cx="130" cy="232" r="54"/>`),
    abdomen: `<path d="${CAVITE}"/>`,
    tete: `<path d="${TETE}"/>`,
    bouche: `<path d="M240 192Q400 215 560 192L556 226Q400 316 244 226Z"/>`,
    yeux: `<circle cx="305" cy="92" r="46"/><circle cx="495" cy="92" r="46"/>`
  };
  const zonesDissection = {
    tete: `<path d="M255 165C262 125 330 104 400 104C470 104 538 125 545 165Q400 225 255 165Z"/>`,
    bras: miroir(`<circle cx="130" cy="232" r="54"/>`),
    jambes: miroir(`<circle cx="102" cy="670" r="56"/>`),
    poitrine: `<ellipse cx="400" cy="268" rx="92" ry="24"/>`,
    mediane: `<rect x="378" y="312" width="44" height="200" rx="22"/>`,
    basventre: `<ellipse cx="400" cy="556" rx="62" ry="30"/>`
  };
  const zone = (id, forme, nom) => `<g class="zone" data-depot="${id}" tabindex="0" role="button" aria-label="${nom}">${forme}</g>`;



  /* Plateau de dissection : cadre de bois clair, fond de cire vert sombre */
  const plateau = `<g id="plateau"><rect x="14" y="30" width="772" height="708" rx="34" fill="#4a2a12"/><rect x="14" y="18" width="772" height="708" rx="34" fill="#c08a52" stroke="#2b1a0c" stroke-width="5"/><rect x="24" y="26" width="752" height="40" rx="20" fill="#e0b27a" opacity=".55"/>
    <g stroke="#8a5a2e" stroke-width="2.4" fill="none" opacity=".6"><path d="M30 120q12 200 0 420M770 160q-14 220 0 400M120 712q280 10 560 0"/></g>
    <rect x="44" y="46" width="712" height="652" rx="20" fill="#3d4a3a" stroke="#2b1a0c" stroke-width="4"/><rect x="44" y="46" width="712" height="652" rx="20" fill="url(#cire)"/>
    <path d="M70 80q300 -18 640 6" stroke="#8fa486" stroke-width="5" stroke-linecap="round" opacity=".45" fill="none"/></g>`;
  const silhouette = `<g class="silhouette" fill="none" stroke="#e8c37a" stroke-width="4" stroke-dasharray="12 10"><path d="${CORPS}"/><path d="${TETE}"/><circle cx="130" cy="232" r="50"/><circle cx="670" cy="232" r="50"/><circle cx="102" cy="670" r="50"/><circle cx="698" cy="670" r="50"/></g>`;

  /* ---------------------------------------------------- Village peint
     Plans séparés pour la parallaxe : ciel, falaise, forêt et toits, branches. */
  let graine = 7; const hasard = () => ((graine = (graine * 9301 + 49297) % 233280) / 233280);
  const nuage = (x, y, k) => { const b = [[0, 0, 60], [55, -28, 70], [120, -8, 62], [170, 12, 46], [-50, 14, 44], [80, 18, 58]];
    return `<g transform="translate(${x} ${y}) scale(${k})"><g fill="#c9dcef">${b.map(([a, c, r]) => `<circle cx="${a + 6}" cy="${c + 10}" r="${r}"/>`).join("")}</g><g fill="#ffffff">${b.map(([a, c, r]) => `<circle cx="${a}" cy="${c}" r="${r * .94}"/>`).join("")}</g><path d="M-80 52H220" stroke="#c9dcef" stroke-width="18" stroke-linecap="round"/></g>`; };
  const arbre = (x, y, k, c1 = "#3f8f3a", c2 = "#62b54a") => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 0V70h12V0" fill="#5b3a22"/>${[[-38, -10, 42], [30, -14, 40], [0, -46, 48], [-14, 10, 36], [22, 8, 34]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c1}"/>`).join("")}${[[-44, -18, 32], [22, -24, 30], [-8, -56, 36]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c2}"/>`).join("")}</g>`;
  const maison = (x, y, w, h, toit) => `<g transform="translate(${x} ${y})"><rect x="0" y="${-h}" width="${w}" height="${h}" fill="#f2e4c8" stroke="#3b2a1c" stroke-width="2"/><rect x="${w * .18}" y="${-h * .62}" width="${w * .22}" height="${h * .3}" fill="#7aa7c7" stroke="#3b2a1c" stroke-width="1.5"/><rect x="${w * .6}" y="${-h * .62}" width="${w * .22}" height="${h * .3}" fill="#7aa7c7" stroke="#3b2a1c" stroke-width="1.5"/>
    <path d="M${-w * .12} ${-h}L${w / 2} ${-h - w * .34}L${w * 1.12} ${-h}Z" fill="${toit}" stroke="#3b2a1c" stroke-width="2.2" stroke-linejoin="round"/><path d="M${-w * .12} ${-h}H${w * 1.12}" stroke="#3b2a1c" stroke-width="5"/><path d="M${w * .08} ${-h - w * .08}L${w / 2} ${-h - w * .3}" stroke="#fff" stroke-width="2" opacity=".35"/></g>`;
  const toits = ["#c94b3b", "#2f8f8a", "#e08a3a", "#b8473f", "#3d7fb3", "#d4643a"];
  const village = (() => {
    const maisons = Array.from({ length: 16 }, (_, i) => { const w = 60 + hasard() * 50; return maison(260 + i * 78 + hasard() * 20, 640 + hasard() * 40, w, 46 + hasard() * 40, toits[i % toits.length]); }).join("");
    const foret = Array.from({ length: 14 }, (_, i) => arbre(80 + i * 115 + hasard() * 40, 590 + hasard() * 30, .9 + hasard() * .5, "#2f7a3a", "#4f9e44")).join("");
    const fils = `<g stroke="#2b2620" stroke-width="2" fill="none"><path d="M180 520V700M760 540V700M1320 520V700"/><path d="M180 530Q470 580 760 550Q1040 590 1320 530"/><path d="M180 546Q470 596 760 566Q1040 606 1320 546"/></g>`;
    return `<svg class="village" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b9fe0"/><stop offset=".55" stop-color="#a8d8f2"/><stop offset=".8" stop-color="#ffe3b3"/><stop offset="1" stop-color="#ffc98a"/></linearGradient>
        <radialGradient id="soleil" cx=".82" cy=".18" r=".45"><stop offset="0" stop-color="#fff6d6" stop-opacity=".95"/><stop offset=".25" stop-color="#ffe6a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffe6a0" stop-opacity="0"/></radialGradient>
        <linearGradient id="rai" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4cf" stop-opacity=".5"/><stop offset="1" stop-color="#fff4cf" stop-opacity="0"/></linearGradient></defs>
      <g class="plan" data-p="2"><rect x="-100" y="-60" width="1800" height="1020" fill="url(#ciel)"/><rect x="-100" y="-60" width="1800" height="1020" fill="url(#soleil)"/>
        ${nuage(250, 170, 1.1)}${nuage(760, 110, .8)}${nuage(1180, 230, 1.25)}${nuage(1460, 90, .7)}</g>
      <g class="plan loin" data-p="5"><path d="M-100 560L120 470L260 520L420 430L620 520L860 460L1080 540L1300 450L1500 520L1700 480V900H-100Z" fill="#8fb7cf"/><path d="M-100 600L200 540L460 590L760 530L1040 600L1340 540L1700 590V900H-100Z" fill="#79a6bf"/></g>
      <g class="plan loin" data-p="9"><path d="M-100 300C40 270 150 300 220 340C260 420 270 520 300 620H-100Z" fill="#b9845a" stroke="#4a2e1a" stroke-width="3"/><path d="M-100 300C40 270 150 300 220 340L210 380C140 350 40 340 -100 360Z" fill="#d9a477"/><g stroke="#7a4e2e" stroke-width="3" fill="none" opacity=".7"><path d="M10 420q80 -10 170 10M-20 480q110 -6 230 18M30 560q100 -8 230 10"/></g>${arbre(40, 290, .8)}${arbre(140, 300, .7)}${arbre(-30, 300, .9)}</g>
      <g class="plan" data-p="15">${foret}${fils}${maisons}<rect x="-100" y="690" width="1800" height="260" fill="#6f9e4a"/><path d="M-100 690H1700" stroke="#4d7a33" stroke-width="6"/></g>
      <g class="plan" data-p="26">${arbre(-40, 760, 2.2, "#2e6d2f", "#4d9a3e")}${arbre(1640, 780, 2.4, "#2e6d2f", "#4d9a3e")}</g>
      <g class="rayons"><path d="M1320 -40L900 900H1040L1380 -40Z" fill="url(#rai)"/><path d="M1460 -40L1200 900H1290L1500 -40Z" fill="url(#rai)" opacity=".7"/></g>
    </svg>`;
  })();
  /* Cadre de la salle de soins (bois), rideau qui ondule, feuilles qui volent */
  const salle = `<svg class="salle" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="poutre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3216"/><stop offset=".5" stop-color="#9a6234"/><stop offset="1" stop-color="#4a2a12"/></linearGradient></defs>
    <rect x="0" y="0" width="1600" height="56" fill="#6b3d1c"/><rect x="0" y="50" width="1600" height="14" fill="#3b220e"/>
    <rect x="0" y="0" width="70" height="900" fill="url(#poutre)" stroke="#2b1a0c" stroke-width="4"/><rect x="1530" y="0" width="70" height="900" fill="url(#poutre)" stroke="#2b1a0c" stroke-width="4"/>
    <rect x="0" y="830" width="1600" height="70" fill="#8a5a2e"/><path d="M0 830H1600" stroke="#2b1a0c" stroke-width="5"/><g stroke="#5a3216" stroke-width="3"><path d="M0 860H1600"/></g>
    <g class="rideau"><path d="M90 64H470V230Q440 250 410 230V64ZM410 64V236Q380 254 350 236V64ZM350 64V230Q320 250 290 230V64ZM290 64V236Q260 254 230 236V64ZM230 64V230Q200 248 170 230V64ZM170 64V236Q130 252 90 236Z" fill="#2c4f7a" stroke="#14253b" stroke-width="3"/><path d="M200 120a40 40 0 1 0 1 0" fill="none" stroke="#f3ead8" stroke-width="6"/><path d="M184 140q16 -24 34 0q-18 16 -34 0z" fill="#f3ead8"/></g>
    <g class="feuilles">${Array.from({ length: 9 }, (_, i) => `<path class="feuille f${i}" d="M0 0C10 -12 26 -12 34 0C26 12 10 12 0 0Z" fill="${["#5fb33f", "#e7a33a", "#7cc24f", "#c9612f"][i % 4]}" stroke="#2b3a14" stroke-width="1.5"/>`).join("")}</g>
  </svg>`;

  /* ------------------------------------------------ Accueil : la salle de soins */
  const bobine = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="-14" y="-30" width="28" height="6" rx="2" fill="#c08a52" stroke="#2b1a0c" stroke-width="2"/><rect x="-11" y="-25" width="22" height="22" fill="${c}" stroke="#2b1a0c" stroke-width="2"/><path d="M-11 -19h22M-11 -13h22M-11 -7h22" stroke="#fff" opacity=".35" stroke-width="1.6"/><rect x="-14" y="-4" width="28" height="6" rx="2" fill="#c08a52" stroke="#2b1a0c" stroke-width="2"/></g>`;
  const laboratoire = `<svg class="labo" viewBox="0 0 900 620" preserveAspectRatio="xMidYMid slice" role="group" aria-label="La salle de soins de Tsukimori">
    ${defs}
    <defs><clipPath id="baie"><rect x="250" y="40" width="400" height="300"/></clipPath><linearGradient id="murClair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e2c0"/><stop offset="1" stop-color="#e2c99a"/></linearGradient></defs>
    <rect width="900" height="620" fill="url(#murClair)"/>
    <g class="curiosite" data-curiosite="lune" tabindex="0" role="button" aria-label="Regarder le ciel"><g clip-path="url(#baie)"><svg x="250" y="40" width="400" height="300" viewBox="260 120 1080 760" preserveAspectRatio="xMidYMid slice">${village.replace(/<svg[^>]*>|<\/svg>/g, "")}</svg><circle cx="590" cy="90" r="16" fill="#fffaf0" opacity=".8"/><circle cx="597" cy="85" r="14" fill="#cfe9f7" opacity=".9"/></g>
      <rect x="250" y="40" width="400" height="300" fill="none" stroke="#5a3216" stroke-width="12"/><path d="M450 40V340M250 190H650" stroke="#5a3216" stroke-width="6"/><path d="M250 40V340M650 40V340" stroke="#2b1a0c" stroke-width="3"/></g>
    <rect x="0" y="0" width="900" height="26" fill="#6b3d1c"/><rect x="40" y="0" width="26" height="470" fill="#8a5a2e" stroke="#2b1a0c" stroke-width="3"/><rect x="834" y="0" width="26" height="470" fill="#8a5a2e" stroke="#2b1a0c" stroke-width="3"/>
    <g class="curiosite" data-curiosite="bocaux" tabindex="0" role="button" aria-label="Examiner les bobines de fil"><rect x="86" y="170" width="140" height="10" rx="2" fill="#8a5a2e" stroke="#2b1a0c" stroke-width="2"/><rect x="86" y="270" width="140" height="10" rx="2" fill="#8a5a2e" stroke="#2b1a0c" stroke-width="2"/>${bobine(108, 170, "#c8352b")}${bobine(140, 170, "#2f6e9a")}${bobine(172, 170, "#f3ead8")}${bobine(204, 170, "#d8b45a")}${bobine(118, 270, "#5cc63a")}${bobine(152, 270, "#8a3a8a")}${bobine(188, 270, "#e08a3a")}</g>
    <g class="curiosite" data-curiosite="lanterne" tabindex="0" role="button" aria-label="Faire tinter le carillon"><path d="M730 26V90" stroke="#2b1a0c" stroke-width="2.5"/><g class="carillon"><path d="M708 90Q730 64 752 90V110H708Z" fill="#cfe9f7" stroke="#2b1a0c" stroke-width="2.5" opacity=".95"/><path d="M714 100q16 -10 32 0" stroke="#c8352b" stroke-width="3" fill="none"/><path d="M730 110V132" stroke="#2b1a0c" stroke-width="1.5"/><rect x="720" y="132" width="20" height="40" rx="2" fill="#f3ead8" stroke="#2b1a0c" stroke-width="2"/><path d="M724 142h12M724 150h12" stroke="#c8352b" stroke-width="1.6"/></g></g>
    <path d="M0 470H900V620H0Z" fill="#d8c08a"/><g stroke="#9c8250" stroke-width="2"><path d="M0 470H900M300 470V620M600 470V620M0 545H900"/></g>
    <path d="M190 470L230 430H670L710 470Z" fill="#9a6234" stroke="#2b1a0c" stroke-width="3"/><rect x="190" y="470" width="520" height="22" fill="#6b3d1c" stroke="#2b1a0c" stroke-width="3"/><rect x="214" y="492" width="22" height="60" fill="#5a3216"/><rect x="664" y="492" width="22" height="60" fill="#5a3216"/>
    <g class="curiosite" data-curiosite="planche" tabindex="0" role="button" aria-label="Saluer la grenouille"><ellipse cx="450" cy="440" rx="120" ry="22" fill="#b0372b" stroke="#2b1a0c" stroke-width="3"/><path d="M340 436q110 -26 220 0" stroke="#e46a5a" stroke-width="4" fill="none"/><svg x="345" y="250" width="210" height="200" viewBox="0 60 800 640">${grenouille()}</svg></g>
  </svg>`;

  const epingle = (x, y, i = 0) => `<g class="epingle" data-epingle="${i}" transform="translate(${x} ${y})"><g class="chute"><path d="M0 0L26 -10" stroke="#000" stroke-width="5" opacity=".3" stroke-linecap="round"/><path d="M0 0L12 -34" stroke="#e8e7f0" stroke-width="4" stroke-linecap="round"/><circle cx="13" cy="-38" r="12" fill="${["#c8352b", "#d8b45a", "#2f6e9a", "#f3ead8"][i % 4]}"/><circle cx="9" cy="-42" r="4" fill="#fff" opacity=".6"/></g></g>`;

  const annotation = (lignes, [x1, y1], [x2, y2]) => {
    const l = Math.max(...lignes.map(t => t.length)) * 13 + 30, h = lignes.length * 26 + 14;
    return `<g class="annotation"><path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${y2} ${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="6"/><rect x="${x2 - l / 2}" y="${y2 - h / 2}" width="${l}" height="${h}" rx="3"/>${lignes.map((t, i) => `<text x="${x2}" y="${y2 - (lignes.length - 1) * 13 + i * 26 + 8}">${t}</text>`).join("")}</g>`;
  };

  const embleme = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M66 12A40 40 0 1 0 66 88A32 32 0 1 1 66 12Z" fill="currentColor"/><path d="M88 20L40 72L36 76L42 66Z" fill="currentColor"/><path d="M86 22C100 40 74 48 82 62C88 74 70 82 62 70" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>`;

  const professeur = "";
  return { outil, organe, grenouille, defs, zonesExternes, zonesDissection, zone, plateau, silhouette, epingle, annotation, professeur, embleme, laboratoire, village, salle, ordreOrganes };
})();
