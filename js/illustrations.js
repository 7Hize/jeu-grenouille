/* =====================================================================
   ILLUSTRATIONS : tous les dessins SVG du jeu (créations originales).
   Style : anime, contours nets, ombres franches, reflets brillants.
   Repère de la grenouille : 800 x 740, axe du corps à x = 400.
   ===================================================================== */
const DESSINS = (() => {

  /* ------------------------------------------------------ Instruments
     Acier terni, bois patiné, tissu passé. Trait d'encre fin. */
  const L = 'stroke="#140d08" stroke-width="1.6" stroke-linejoin="round"';
  const acier = (id, a = "#e9e6dc", b = "#9a9a90", c = "#3b3a34") => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}"/><stop offset=".38" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  const bois = id => `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#24160c"/><stop offset=".45" stop-color="#5e3d22"/><stop offset="1" stop-color="#1e120a"/></linearGradient>`;
  const ruban = (x, y, w, n, c = "#5a1a14") => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * 7}l${w} 5" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/><path d="M${x} ${y + i * 7}l${w} 5" stroke="#a5625a" stroke-width=".8" stroke-linecap="round" opacity=".5"/>`).join("");
  const rouille = (x, y) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#7a4a22" opacity=".7"/>`;
  const outils = {
    scalpel: `<defs>${acier("aSc")}${bois("bSc")}</defs><g class="o-lame"><path d="M54 54V30Q56 12 70 4Q66 22 66 54Z" fill="url(#aSc)" ${L}/><path d="M66 8Q58 18 57.5 34V52" fill="none" stroke="#fffbe8" stroke-width="1.2" opacity=".7"/>${rouille(60, 46)}</g>
      <rect x="51" y="50" width="18" height="8" rx="2" fill="#8a6a34" ${L}/><rect x="52" y="57" width="16" height="58" rx="5" fill="url(#bSc)" ${L}/>${ruban(52, 64, 16, 6)}`,
    pince: `<defs>${acier("aPi")}</defs><g class="o-bras-a"><path d="M58 112C44 80 46 40 55 8" fill="none" stroke="#140d08" stroke-width="8.5" stroke-linecap="round"/><path d="M58 112C44 80 46 40 55 8" fill="none" stroke="url(#aPi)" stroke-width="5.5" stroke-linecap="round"/><path d="M48 58l5 2M47.5 66l5 2M48 74l5 2" stroke="#2c2b26" stroke-width="1.4"/></g>
      <g class="o-bras-b"><path d="M62 112C76 80 74 40 65 8" fill="none" stroke="#140d08" stroke-width="8.5" stroke-linecap="round"/><path d="M62 112C76 80 74 40 65 8" fill="none" stroke="url(#aPi)" stroke-width="5.5" stroke-linecap="round"/><path d="M72 58l-5 2M72.5 66l-5 2M72 74l-5 2" stroke="#2c2b26" stroke-width="1.4"/></g>
      <circle cx="60" cy="110" r="6" fill="#8a6a34" ${L}/>${rouille(66, 92)}`,
    ciseaux: `<defs>${acier("aCi")}</defs><g class="o-lame-a"><path d="M47 88L67 8L74 12L58 90Z" fill="url(#aCi)" ${L}/><circle cx="40" cy="100" r="13" fill="none" stroke="#140d08" stroke-width="8"/><circle cx="40" cy="100" r="13" fill="none" stroke="#3a2a20" stroke-width="5"/></g>
      <g class="o-lame-b"><path d="M73 88L53 8L46 12L62 90Z" fill="url(#aCi)" ${L}/><circle cx="80" cy="100" r="13" fill="none" stroke="#140d08" stroke-width="8"/><circle cx="80" cy="100" r="13" fill="none" stroke="#3a2a20" stroke-width="5"/></g>
      <circle cx="60" cy="58" r="4.5" fill="#8a6a34" ${L}/>${rouille(56, 74)}`,
    aiguille: `<defs>${acier("aAi")}</defs><path d="M34 36C6 62 42 78 24 98C14 110 56 116 64 98" fill="none" stroke="#3a0a08" stroke-width="3.6" stroke-linecap="round"/><path d="M34 36C6 62 42 78 24 98C14 110 56 116 64 98" fill="none" stroke="#7a1a14" stroke-width="2" stroke-linecap="round"/>
      <path d="M30 28Q76 34 100 94" fill="none" stroke="#140d08" stroke-width="5.5" stroke-linecap="round"/><path d="M30 28Q76 34 100 94" fill="none" stroke="url(#aAi)" stroke-width="3" stroke-linecap="round"/><ellipse cx="34" cy="29" rx="3.6" ry="1.4" fill="#140d08"/>`,
    plateau: `<defs>${acier("aPl", "#a7a596", "#6f6d62", "#2f2e28")}</defs><rect x="8" y="30" width="104" height="66" rx="6" fill="url(#aPl)" ${L}/><rect x="16" y="38" width="88" height="50" rx="3" fill="#5b3f26" ${L}/><g fill="#2c1c10" opacity=".7"><circle cx="30" cy="50" r="1.6"/><circle cx="52" cy="70" r="1.4"/><circle cx="78" cy="56" r="1.8"/><circle cx="92" cy="78" r="1.3"/><circle cx="40" cy="80" r="1.5"/></g><path d="M20 92h80" stroke="#1a120c" stroke-width="1.5" opacity=".6"/>`,
    gants: `<g ${L} fill="#cfc6ad"><rect x="37" y="28" width="12" height="44" rx="6"/><rect x="49" y="14" width="12" height="54" rx="6"/><rect x="61" y="17" width="12" height="52" rx="6"/><rect x="73" y="30" width="11" height="40" rx="5.5"/><rect x="22" y="50" width="13" height="36" rx="6.5" transform="rotate(-32 30 78)"/><rect x="37" y="54" width="47" height="42" rx="12"/></g><path d="M44 64q14 6 30 0" stroke="#7d7258" stroke-width="1.4" fill="none"/><circle cx="66" cy="78" r="5" fill="#6a3a2a" opacity=".35"/><rect x="36" y="90" width="49" height="20" rx="4" fill="#3a3024" ${L}/><path d="M40 100h41" stroke="#8a7c62" stroke-width="1.4" stroke-dasharray="4 3"/>`,
    epingles: `<g stroke="#140d08" stroke-width="3.6" stroke-linecap="round"><path d="M32 34L46 104M62 24L62 106M90 36L78 104"/></g><g stroke="#b9b6a8" stroke-width="1.6" stroke-linecap="round"><path d="M32 34L46 104M62 24L62 106M90 36L78 104"/></g><g ${L}><circle cx="31" cy="28" r="9" fill="#6a1610"/><circle cx="62" cy="18" r="9" fill="#8a6a34"/><circle cx="91" cy="30" r="9" fill="#d8ccb0"/></g><g fill="#fff" opacity=".45"><circle cx="28" cy="25" r="2.5"/><circle cx="59" cy="15" r="2.5"/><circle cx="88" cy="27" r="2.5"/></g>`,
    etoile: `<defs>${acier("aEt", "#d8d6cc", "#77776e", "#25241f")}</defs><path d="M60 6L70 48L114 60L70 72L60 114L50 72L6 60L50 48Z" fill="url(#aEt)" ${L}/><path d="M60 10L60 60L10 60L50 48ZM110 60L60 60L60 110L70 72Z" fill="#000" opacity=".25"/><circle cx="60" cy="60" r="8" fill="#16100b" ${L}/>${rouille(74, 64)}${rouille(48, 54)}`,
    pinceau: `<rect x="55" y="6" width="10" height="62" rx="4" fill="#5a5232" ${L}/><path d="M55 22h10M55 40h10M55 56h10" stroke="#2a2614" stroke-width="1.4"/><rect x="53" y="62" width="14" height="12" fill="#6e5428" ${L}/><path d="M52 74Q44 96 60 116Q76 96 68 74Z" fill="#120c08" ${L}/>`,
    eventail: `<path d="M60 102L10 52A70 70 0 0 1 110 52Z" fill="#cfc3a4" ${L}/><path d="M60 102L10 52A70 70 0 0 1 33 36ZM60 102L60 30A70 70 0 0 1 87 36Z" fill="#5a1a14" opacity=".85"/><g stroke="#2c1c10" stroke-width="1.6"><path d="M60 102L10 52M60 102L33 36M60 102V30M60 102L87 36M60 102L110 52"/></g><circle cx="60" cy="102" r="4.5" fill="#8a6a34" ${L}/>`
  };
  const outil = id => `<svg viewBox="0 0 120 120" aria-hidden="true" data-o="${id}">${outils[id]}</svg>`;

  /* ---------------------------------------- Organes (rendu réaliste, humide)
     Ordre de dessin = profondeur : les reins sont au fond, le cœur dessus. */
  const H = (d, w = 2.4, o0 = .55, o = o0 * .55) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  const miroirX = s => `<g transform="translate(800 0) scale(-1 1)">${s}</g>`;
  const rein = `<path d="M318 470C298 474 294 542 312 558C330 564 338 540 334 516C332 496 336 472 318 470Z" fill="url(#gRein)" stroke="#3a0d12" stroke-width="1.6"/><path d="M327 476C333 500 332 530 326 552" stroke="#e7a43c" stroke-width="3.5" fill="none" opacity=".9"/>${H("M306 488C302 502 302 520 305 534", 2, .45)}<path d="M334 500l14 4M334 526l14 -2" stroke="#7a1520" stroke-width="2"/>`;
  const poumon = `<g class="souffle-poumon"><path d="M332 344C300 338 284 374 288 410C291 440 316 450 332 432C346 414 350 362 332 344Z" fill="url(#gPoumon)" stroke="#7d2c3c" stroke-width="1.6"/><path d="M332 344C300 338 284 374 288 410C291 440 316 450 332 432C346 414 350 362 332 344Z" fill="url(#alveoles)" opacity=".55"/><path d="M332 350C322 372 316 400 318 428M326 372l-14 10M322 400l-14 6" stroke="#a64457" stroke-width="1.6" fill="none" opacity=".8"/>${H("M300 376C296 392 296 410 300 422", 2.6, .6)}</g>`;
  const organes = {
    reins: rein + miroirX(rein),
    poumons: poumon + miroirX(poumon),
    intestins: `<path d="M414 506L346 476L330 546L404 566L460 548Z" fill="#f7e6d8" opacity=".38"/><g stroke="#c0464a" stroke-width="1.2" opacity=".7" fill="none"><path d="M414 506L352 486M414 506L340 520M414 506L356 540M414 506L392 556M414 506L446 540"/></g>
      <g fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M430 524C464 518 480 540 472 562C464 580 432 584 404 586" stroke="#5e2a28" stroke-width="27"/><path d="M430 524C464 518 480 540 472 562C464 580 432 584 404 586" stroke="#9a7a64" stroke-width="22"/><path d="M432 530C458 528 470 544 464 560" stroke="#f3d6c8" stroke-width="3" opacity=".8"/>
        <path d="M470 488C462 500 440 502 424 494C404 486 372 474 350 482C330 490 336 512 360 512C388 512 420 506 430 520C440 534 412 542 384 538C356 534 332 538 340 556C348 570 380 564 404 560" stroke="#6b2a2c" stroke-width="18"/>
        <path d="M470 488C462 500 440 502 424 494C404 486 372 474 350 482C330 490 336 512 360 512C388 512 420 506 430 520C440 534 412 542 384 538C356 534 332 538 340 556C348 570 380 564 404 560" stroke="#b48a7e" stroke-width="13.5"/>
        <path d="M470 488C462 500 440 502 424 494C404 486 372 474 350 482C330 490 336 512 360 512C388 512 420 506 430 520C440 534 412 542 384 538C356 534 332 538 340 556C348 570 380 564 404 560" stroke="#fff" stroke-width="2.2" opacity=".55" stroke-dasharray="18 26" transform="translate(-2 -3)"/>
        <path d="M470 488C462 500 440 502 424 494" stroke="#a87064" stroke-width="13.5"/></g>`,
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
    <radialGradient id="gFoie" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#8e5446"/><stop offset=".45" stop-color="#62291f"/><stop offset="1" stop-color="#2e100c"/></radialGradient>
    <radialGradient id="gPoumon" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#cfaaa0"/><stop offset=".5" stop-color="#a87a74"/><stop offset="1" stop-color="#6a3e40"/></radialGradient>
    <radialGradient id="gCoeur" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#a84e44"/><stop offset=".5" stop-color="#6e1e1c"/><stop offset="1" stop-color="#330a0a"/></radialGradient>
    <radialGradient id="gEstomac" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#d6bfa2"/><stop offset=".55" stop-color="#a88268"/><stop offset="1" stop-color="#6a4632"/></radialGradient>
    <radialGradient id="gVessie" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#e8e0c0" stop-opacity=".8"/><stop offset="1" stop-color="#a8985a" stop-opacity=".75"/></radialGradient>
    <radialGradient id="gRein" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#7e3a32"/><stop offset="1" stop-color="#3a1210"/></radialGradient>
    <radialGradient id="gPancreas" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#d8c79a"/><stop offset="1" stop-color="#9a804a"/></radialGradient>
    <radialGradient id="gRate" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#7a3038"/><stop offset="1" stop-color="#300a12"/></radialGradient>
    <radialGradient id="gGras" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#d8b45a"/><stop offset="1" stop-color="#8a6420"/></radialGradient>
    <radialGradient id="gVesicule" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#7a9a72"/><stop offset="1" stop-color="#2a4a30"/></radialGradient>
    <pattern id="alveoles" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.6" fill="none" stroke="#fff" stroke-width=".9" opacity=".55"/></pattern>`;


  /* ------------------------------------------------------- Le spécimen
     Vrai spécimen sur le dos : peau olive granuleuse, ventre pâle,
     coutures de fil rouge sombre aux points irréguliers. */
  const CAVITE = "M400 285C310 285 262 345 262 437C262 530 310 590 400 590C490 590 538 530 538 437C538 345 490 285 400 285Z";
  const VOLET_G = "M400 285C310 285 262 345 262 437C262 530 310 590 400 590Z";
  const VOLET_D = "M400 285C490 285 538 345 538 437C538 530 490 590 400 590Z";
  const TETE = "M235 205C235 125 320 96 400 96C480 96 565 125 565 205C565 275 490 304 400 304C310 304 235 275 235 205Z";
  const TETE_D = "M244 212C238 150 316 98 400 94C484 98 562 150 556 212C550 270 482 302 400 304C318 302 250 270 244 212Z";
  const CORPS = "M400 262C520 262 592 340 592 440C592 550 515 632 400 632C285 632 208 550 208 440C208 340 280 262 400 262Z";
  const CORPS_D = "M400 262C512 262 578 336 586 432C594 538 520 638 400 640C280 638 206 538 214 432C222 336 288 262 400 262Z";
  const BRAS = "M262 345C205 352 165 320 134 262";
  const JAMBE = "M282 560C215 548 150 500 132 545C118 582 150 612 122 650";
  const ENCRE = "#140d08", FIL = "#5a0f0c";

  /* fil rouge sombre : points irréguliers, peau plissée autour */
  const points = (pts, l = 12) => pts.map(([x, y, a], i) => { const k = l * (.75 + (i * 37 % 10) / 22), r = a * Math.PI / 180, dx = Math.cos(r) * k / 2, dy = Math.sin(r) * k / 2;
    return `<path d="M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}" stroke="#2a1a10" stroke-width="5" stroke-linecap="round" opacity=".35"/><path d="M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}" stroke="${FIL}" stroke-width="2.6" stroke-linecap="round"/><path d="M${(x - dx * 1.6).toFixed(1)} ${(y - dy * 1.6).toFixed(1)}q${(-dy * .3).toFixed(1)} ${(dx * .3).toFixed(1)} ${(-dx * .5).toFixed(1)} ${(-dy * .1).toFixed(1)}M${(x + dx * 1.6).toFixed(1)} ${(y + dy * 1.6).toFixed(1)}q${(dy * .3).toFixed(1)} ${(-dx * .3).toFixed(1)} ${(dx * .5).toFixed(1)} ${(dy * .1).toFixed(1)}" stroke="#20180c" stroke-width=".9" fill="none" opacity=".5"/>`; }).join("");
  const cicatrice = (d, pts) => `<path d="${d}" fill="none" stroke="#3a2414" stroke-width="3" opacity=".55"/><path d="${d}" fill="none" stroke="#c9b48a" stroke-width="1" opacity=".35" transform="translate(-1 -1)"/>${points(pts)}`;

  const doigt = (x1, y1, x2, y2, w = 9) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${ENCRE}" stroke-width="${w + 3}" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="url(#peau)" stroke-width="${w}" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="${w * .62}" fill="#8b875a" stroke="${ENCRE}" stroke-width="1.4"/>`;
  const main = `<g filter="url(#granule)"><ellipse cx="134" cy="252" rx="26" ry="20" fill="url(#peau)" stroke="${ENCRE}" stroke-width="1.6"/>${doigt(130, 248, 96, 214, 8)}${doigt(134, 244, 116, 192, 8.5)}${doigt(140, 244, 150, 188, 8.5)}${doigt(146, 250, 178, 214, 8)}</g>`;
  const pied = `<g filter="url(#granule)"><path d="M108 660L40 676L54 706L82 726L114 728L146 714Z" fill="#4e4a28" stroke="#2a2410" stroke-width="1"/><ellipse cx="116" cy="656" rx="26" ry="22" fill="url(#peau)" stroke="${ENCRE}" stroke-width="1.6"/>${doigt(106, 662, 40, 676)}${doigt(108, 668, 54, 706)}${doigt(112, 672, 82, 726)}${doigt(118, 672, 114, 728)}${doigt(124, 668, 146, 714)}</g>`;
  const membre = (d, bout, zone, extra = "") => {
    const un = `<path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="58" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#peau)" stroke-width="55" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#taches)" stroke-width="55" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d9cf9e" stroke-width="18" stroke-linecap="round" opacity=".32" transform="translate(6 8)"/><path d="${d}" fill="none" stroke="#fff6d8" stroke-width="2.2" stroke-linecap="round" opacity=".22" transform="translate(-12 -14)"/>`;
    return `<g class="${zone}"><g filter="url(#granule)">${un}</g>${bout}${extra}<g transform="translate(800 0) scale(-1 1)"><g filter="url(#granule)">${un}</g>${bout}</g></g>`;
  };
  const oeil = x => `<g><circle cx="${x}" cy="102" r="44" fill="url(#peau)" stroke="${ENCRE}" stroke-width="1.8" filter="url(#granule)"/>
    <g class="globe"><circle cx="${x}" cy="100" r="29" fill="url(#iris)" stroke="#0c0805" stroke-width="2"/><ellipse cx="${x}" cy="102" rx="15" ry="5.5" fill="#050302"/><path d="M${x - 18} 92q10 -8 22 -6" stroke="#f4ecd0" stroke-width="2.4" fill="none" opacity=".45" stroke-linecap="round"/><circle cx="${x + 9}" cy="91" r="2.4" fill="#f4ecd0" opacity=".55"/><circle cx="${x}" cy="100" r="29" fill="url(#voile)"/></g>
    <path d="M${x - 33} 104C${x - 30} 70 ${x + 30} 70 ${x + 33} 104C${x + 18} 94 ${x - 18} 94 ${x - 33} 104Z" fill="url(#peau)" stroke="${ENCRE}" stroke-width="1.8"/><path d="M${x - 30} 104C${x - 16} 96 ${x + 16} 96 ${x + 30} 104" stroke="#1e160c" stroke-width="2" fill="none"/>
    <path d="M${x - 28} 124C${x - 10} 132 ${x + 10} 132 ${x + 28} 124" stroke="#2a2010" stroke-width="1.6" fill="none" opacity=".7"/></g>`;

  const defs = `<defs>
    <linearGradient id="peau" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#7d7a48"/><stop offset=".55" stop-color="#5e5832"/><stop offset="1" stop-color="#3e3720"/></linearGradient>
    <pattern id="taches" width="120" height="110" patternUnits="userSpaceOnUse"><path d="M14 20c10-8 26-2 24 10s-18 16-26 8-6-12 2-18zM70 12c12-4 22 6 16 14s-20 6-20-2 0-10 4-12zM58 60c14-6 30 4 26 18s-22 14-30 6-8-20 4-24zM8 78c8-6 20 0 18 10s-14 10-20 4-4-10 2-14zM96 86c8-2 16 6 12 12s-14 4-14-2 0-8 2-10z" fill="#2c2614" opacity=".55"/><circle cx="40" cy="48" r="3" fill="#2c2614" opacity=".45"/><circle cx="100" cy="40" r="2.4" fill="#2c2614" opacity=".45"/></pattern>
    <linearGradient id="ventre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2dab8" stop-opacity=".97"/><stop offset=".7" stop-color="#cfc59c" stop-opacity=".95"/><stop offset="1" stop-color="#b3a77a" stop-opacity=".95"/></linearGradient>
    <pattern id="veines" width="140" height="140" patternUnits="userSpaceOnUse"><path d="M0 70C30 60 40 90 70 76S110 50 140 66M30 0C36 30 22 46 34 70M100 140C94 110 112 96 104 70" fill="none" stroke="#8a4a46" stroke-width="1" opacity=".45"/><path d="M60 110C80 100 96 118 120 108" fill="none" stroke="#5a6a8a" stroke-width=".9" opacity=".35"/></pattern>
    <pattern id="doublure" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#9e6a62"/><path d="M0 30C14 24 20 36 32 28S50 20 60 26M18 0C22 14 14 22 22 34M44 60C40 48 48 40 42 30" fill="none" stroke="#5e1e22" stroke-width="1.1" opacity=".75"/><path d="M8 46C20 40 28 50 38 44" fill="none" stroke="#3a4a6a" stroke-width=".9" opacity=".5"/></pattern>
    <radialGradient id="iris" cx=".45" cy=".4" r=".6"><stop offset="0" stop-color="#8a6a2a"/><stop offset=".55" stop-color="#4e3a16"/><stop offset="1" stop-color="#1c140a"/></radialGradient>
    <radialGradient id="voile" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#d8e0d0" stop-opacity=".28"/><stop offset="1" stop-color="#8a9488" stop-opacity=".12"/></radialGradient>
    <radialGradient id="gCavite" cx=".5" cy=".45" r=".65"><stop offset="0" stop-color="#6e3a30"/><stop offset=".6" stop-color="#4a2018"/><stop offset="1" stop-color="#1e0c08"/></radialGradient>
    <radialGradient id="creux" cx=".5" cy=".45" r=".6"><stop offset=".55" stop-color="#0e0503" stop-opacity="0"/><stop offset="1" stop-color="#0e0503" stop-opacity=".78"/></radialGradient>
    <radialGradient id="reflet" cx=".35" cy=".25" r=".5"><stop offset="0" stop-color="#ffe9c0" stop-opacity=".16"/><stop offset="1" stop-color="#ffe9c0" stop-opacity="0"/></radialGradient>
    <radialGradient id="lumiere" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".16"/><stop offset=".5" stop-color="#ffd9a0" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
    <pattern id="liege" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="#5a3c22"/><g fill="#2e1d10" opacity=".75"><circle cx="6" cy="8" r="1.6"/><circle cx="20" cy="30" r="1.2"/><circle cx="38" cy="12" r="2"/><circle cx="44" cy="40" r="1.4"/><circle cx="14" cy="44" r="1.8"/><circle cx="30" cy="22" r=".9"/></g><g fill="#7a5634" opacity=".6"><circle cx="26" cy="6" r="1.2"/><circle cx="8" cy="26" r="1"/><circle cx="42" cy="26" r="1.3"/></g></pattern>
    ${gradOrganes}
    <filter id="granule" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale="1.8" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="55"/></feDiffuseLighting><feComposite in="l" in2="SourceAlpha" operator="in" result="l2"/><feBlend in="SourceGraphic" in2="l2" mode="multiply"/></filter>
    <filter id="planche" x="0" y="0" width="100%" height="100%"><feColorMatrix type="saturate" values=".72" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="9" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .38  0 0 0 .55 0" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="g2"/><feBlend in="d" in2="g2" mode="multiply"/></filter>
    <filter id="ombre" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="8" dy="16" stdDeviation="10" flood-color="#000" flood-opacity=".6"/></filter>
    <clipPath id="clipCavite"><path d="${CAVITE}"/></clipPath>
    <clipPath id="clipLoupe"><circle id="rondLoupe" r="74" cx="-300" cy="-300"/></clipPath>
  </defs>`;

  /* fond de la cavité : paroi musculaire, ligne blanche, membrane luisante */
  const paroi = `<path d="${CAVITE}" fill="url(#gCavite)"/><g fill="none" stroke="#a5655c" stroke-width="1.2" opacity=".45"><path d="M290 380Q340 360 380 372M286 430Q336 414 378 424M292 486Q338 472 380 480M298 536Q340 524 380 532M510 380Q460 360 420 372M514 430Q464 414 422 424M508 486Q462 472 420 480M502 536Q460 524 420 532"/></g><path d="M400 296V580" stroke="#c8a49a" stroke-width="4" opacity=".35"/><path d="${CAVITE}" fill="url(#reflet)"/>`;

  /* surpiqûres en croix sur le ventre, de chaque côté de la ligne médiane */
  const croix = cote => points(Array.from({ length: 9 }, (_, i) => [400 + cote * (10 + (i % 3) * 3), 312 + i * 30 + (i * 7 % 5), cote * (28 + (i * 13 % 25))]), 14);

  function grenouille() {
    return `<g class="grenouille" filter="url(#ombre)">
      ${membre(JAMBE, pied, "f-jambes", cicatrice("M178 512C196 528 214 540 236 548", [[184, 518, 110], [198, 528, 72], [212, 536, 118], [226, 543, 80]]))}
      ${membre(BRAS, main, "f-bras")}
      <g filter="url(#granule)"><path d="${CORPS_D}" fill="url(#peau)" stroke="${ENCRE}" stroke-width="2"/><path d="${CORPS_D}" fill="url(#taches)"/><path d="M300 300C250 360 236 470 270 560" stroke="#efe6c2" stroke-width="10" opacity=".12" fill="none" stroke-linecap="round"/></g>
      <path d="${CORPS_D}" fill="url(#lumiere)" pointer-events="none"/>
      <g id="cavite">${paroi}
        <g clip-path="url(#clipCavite)" filter="url(#planche)">${ordreOrganes.map(o => {
          const avant = o === "intestins" ? Object.entries(annexes).filter(([a]) => a !== "pancreas").map(([a, x]) => `<g class="annexe" data-nom="${x.nom}">${x.d}</g>`).join("") : o === "estomac" ? `<g class="annexe" data-nom="${annexes.pancreas.nom}">${annexes.pancreas.d}</g>` : "";
          return `${avant}<g class="organe" data-organe="${o}"${sousNoms[o] ? ` data-detail="${sousNoms[o]}"` : ""}>${organes[o]}</g>`;
        }).join("")}</g>
        <path d="${CAVITE}" fill="url(#creux)" pointer-events="none"/></g>
      <g id="volets">
        <g id="voletG"><path class="v-face" d="${VOLET_G}"/><path d="${VOLET_G}" fill="url(#veines)" pointer-events="none"/><path class="v-couture" d="M392 298C318 300 274 352 274 437C274 522 318 576 392 578" />${croix(-1)}</g>
        <g id="voletD"><path class="v-face" d="${VOLET_D}"/><path d="${VOLET_D}" fill="url(#veines)" pointer-events="none"/><path class="v-couture" d="M408 298C482 300 526 352 526 437C526 522 482 576 408 578"/>${croix(1)}</g>
      </g>
      <path id="contour" d="${CAVITE}" fill="none" stroke="#2a2010" stroke-width="2" opacity=".6"/>
      <path id="incision" d="" fill="none" stroke="#2a0805" stroke-width="5" stroke-linecap="round"/>
      <g id="couture"></g>
      <g class="f-tete">${oeil(305)}${oeil(495)}
        <g filter="url(#granule)"><path d="${TETE_D}" fill="url(#peau)" stroke="${ENCRE}" stroke-width="2"/><path d="${TETE_D}" fill="url(#taches)" opacity=".8"/></g>
        <path d="${TETE_D}" fill="url(#lumiere)" pointer-events="none"/>
        <g class="globes-devant"></g>
        ${cicatrice("M330 262C360 272 440 272 470 262", [[338, 265, 95], [356, 269, 70], [376, 271, 102], [396, 272, 84], [418, 271, 98], [440, 269, 74], [460, 265, 104]])}
        <ellipse cx="384" cy="132" rx="3" ry="4.5" fill="#1a120a"/><ellipse cx="416" cy="132" rx="3" ry="4.5" fill="#1a120a"/>
        <g class="m-ouvert"><path d="M292 206Q400 196 508 206Q400 290 292 206Z" fill="#3a1410" stroke="${ENCRE}" stroke-width="2" stroke-linejoin="round"/><path d="M352 236Q400 226 448 236Q400 266 352 236Z" fill="#b07a70"/></g>
        <g class="m-ferme"><path d="M262 214Q330 222 400 220Q470 222 538 214" fill="none" stroke="#1a120a" stroke-width="2.6" stroke-linecap="round"/><path d="M262 214q-6 4 -8 10M538 214q6 4 8 10" stroke="#1a120a" stroke-width="2" fill="none"/></g>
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



  /* Plateau : cadre de métal terni, fond de liège piqué */
  const plateau = `<g id="plateau"><rect x="10" y="30" width="780" height="712" rx="18" fill="#000" opacity=".55" transform="translate(10 12)"/>
    <rect x="14" y="18" width="772" height="708" rx="16" fill="url(#metalTerne)" stroke="#0e0a06" stroke-width="3"/><rect x="22" y="26" width="756" height="692" rx="12" fill="none" stroke="#c9c2a8" stroke-width="1.2" opacity=".35"/>
    <rect x="42" y="44" width="716" height="656" rx="6" fill="url(#liege)" stroke="#120c06" stroke-width="3"/><rect x="42" y="44" width="716" height="656" rx="6" fill="url(#lumiere)"/>
    <g fill="#3a2410" opacity=".5"><ellipse cx="640" cy="620" rx="40" ry="18"/><ellipse cx="160" cy="120" rx="26" ry="10"/></g>
    <g fill="#6a4a2a" opacity=".8"><circle cx="30" cy="34" r="4"/><circle cx="770" cy="34" r="4"/><circle cx="30" cy="710" r="4"/><circle cx="770" cy="710" r="4"/></g></g>`;
  const silhouette = `<g class="silhouette" fill="none" stroke="#c9b27a" stroke-width="2.5" stroke-dasharray="6 8" opacity=".75"><path d="${CORPS}"/><path d="${TETE}"/><circle cx="130" cy="232" r="50"/><circle cx="670" cy="232" r="50"/><circle cx="102" cy="670" r="50"/><circle cx="698" cy="670" r="50"/></g>`;

  /* ------------------------------------------------- Le bureau dans la pénombre
     Bois presque noir, objets en couches, lampe à huile et fiole verte. */
  let graine = 11; const h = () => ((graine = (graine * 9301 + 49297) % 233280) / 233280);
  const feuille = (x, y, r, w = 230, hh = 300, c = "#b9a67a", lignes = 9) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M6 10L${w} 0L${w - 4} ${hh - 6}L${w * .7} ${hh}L${w * .55} ${hh - 8}L${w * .3} ${hh + 2}L0 ${hh - 4}Z" fill="#000" opacity=".5" transform="translate(10 14)"/><path d="M6 10L${w} 0L${w - 4} ${hh - 6}L${w * .7} ${hh}L${w * .55} ${hh - 8}L${w * .3} ${hh + 2}L0 ${hh - 4}Z" fill="${c}"/><path d="M6 10L${w} 0L${w - 4} ${hh - 6}L${w * .7} ${hh}L${w * .55} ${hh - 8}L${w * .3} ${hh + 2}L0 ${hh - 4}Z" fill="url(#papierSale)"/>
    <g stroke="#2a2016" stroke-width="2" opacity=".55">${Array.from({ length: lignes }, (_, i) => `<path d="M24 ${40 + i * 24}h${(w - 60) * (.5 + h() * .5)}"/>`).join("")}</g></g>`;
  const photo = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="8" y="12" width="150" height="120" fill="#000" opacity=".5"/><rect width="150" height="120" fill="#cfc4a6"/><rect x="10" y="10" width="130" height="90" fill="#3e3a2e"/><ellipse cx="75" cy="62" rx="34" ry="22" fill="#6a6450" opacity=".8"/><path d="M50 50l-22 -20M100 50l22 -20M54 74l-24 22M96 74l24 22" stroke="#6a6450" stroke-width="7" stroke-linecap="round"/><rect x="10" y="10" width="130" height="90" fill="url(#papierSale)" opacity=".7"/><path d="M14 110h60" stroke="#3a3024" stroke-width="2" opacity=".6"/></g>`;
  const scotch = (x, y, r, w = 70) => `<rect x="${x}" y="${y}" width="${w}" height="18" fill="#d9cfa8" opacity=".38" transform="rotate(${r} ${x} ${y})"/>`;
  const sceau = (x, y, r = 0, k = "秘") => `<g transform="translate(${x} ${y}) rotate(${r})"><circle r="34" fill="#6e1812" opacity=".85"/><circle r="27" fill="none" stroke="#a83a2a" stroke-width="2"/><text y="12" text-anchor="middle" font-size="34" fill="#d8a08a" font-family="Fil Pinceau, serif" opacity=".9">${k}</text></g>`;
  const kunai = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0L60 -12L120 0L60 12Z" fill="url(#metalTerne)" stroke="#0e0a06" stroke-width="2"/><rect x="-70" y="-6" width="72" height="12" fill="#1a1410" stroke="#0e0a06" stroke-width="2"/><g stroke="#3a2a20" stroke-width="3">${Array.from({ length: 8 }, (_, i) => `<path d="M${-66 + i * 9} -6l5 12"/>`).join("")}</g><circle cx="-84" cy="0" r="12" fill="none" stroke="#5a5a52" stroke-width="5"/></g>`;
  const fiole = (x, y, r, vert = false) => `<g transform="translate(${x} ${y}) rotate(${r})">${vert ? `<circle cx="0" cy="40" r="170" fill="url(#lueurVerte)" class="lueur"/>` : ""}<rect x="-20" y="-70" width="40" height="150" rx="18" fill="#000" opacity=".45" transform="translate(12 10)"/><rect x="-20" y="-70" width="40" height="150" rx="18" fill="#c8d0c0" opacity=".14" stroke="#d8dccc" stroke-width="2" stroke-opacity=".4"/>
    <path class="${vert ? "liquide" : ""}" d="M-17 10Q0 4 17 10V62Q17 78 0 78Q-17 78 -17 62Z" fill="${vert ? "#7dff9a" : "#5a3a24"}" opacity="${vert ? ".9" : ".7"}"/>${vert ? `<path d="M-17 10Q0 4 17 10" stroke="#e6ffe8" stroke-width="2" fill="none" class="ride"/>` : ""}<rect x="-14" y="-86" width="28" height="18" rx="3" fill="#4a3020" stroke="#0e0a06" stroke-width="2"/><path d="M-10 -60V60" stroke="#fff" stroke-width="3" opacity=".25"/></g>`;
  const fil = d => `<path d="${d}" fill="none" stroke="#000" stroke-width="4" opacity=".35" transform="translate(4 6)"/><path d="${d}" fill="none" stroke="#6a1410" stroke-width="2.4"/>`;
  const bureau = `<svg class="bureau" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <filter id="bois" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".003 .09" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 .13  0 0 0 0 .08  0 0 0 0 .05  0 0 0 .9 .1"/></filter>
      <radialGradient id="lampe" cx=".46" cy=".46" r=".62"><stop offset="0" stop-color="#ffb860" stop-opacity=".2"/><stop offset=".45" stop-color="#ff9a40" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <radialGradient id="vignette" cx=".5" cy=".5" r=".72"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".93"/></radialGradient>
      <radialGradient id="lueurVerte"><stop offset="0" stop-color="#6dff8e" stop-opacity=".38"/><stop offset=".4" stop-color="#3ad16a" stop-opacity=".12"/><stop offset="1" stop-color="#3ad16a" stop-opacity="0"/></radialGradient>
      <radialGradient id="flammeHalo"><stop offset="0" stop-color="#ffd27a" stop-opacity=".85"/><stop offset=".3" stop-color="#ff9a3a" stop-opacity=".25"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
      <linearGradient id="metalTerne" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a8778"/><stop offset=".5" stop-color="#55544a"/><stop offset="1" stop-color="#2a2924"/></linearGradient>
      <filter id="papierSaleF"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="4" seed="5"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .22  0 0 0 0 .12  0 0 0 .8 -.25"/></filter>
      <pattern id="papierSale" width="300" height="300" patternUnits="userSpaceOnUse"><rect width="300" height="300" filter="url(#papierSaleF)"/></pattern>
    </defs>
    <rect width="1600" height="900" fill="#120c08"/><rect width="1600" height="900" filter="url(#bois)"/>
    <g stroke="#050302" stroke-width="3" opacity=".8"><path d="M0 170H1600M0 380H1600M0 600H1600M0 790H1600"/></g>
    <g stroke="#c8a878" stroke-width=".8" opacity=".14">${Array.from({ length: 40 }, () => { const x = h() * 1600, y = h() * 900; return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(h() * 120 - 60).toFixed(0)} ${(h() * 14 - 7).toFixed(0)}"/>`; }).join("")}</g>
    <g fill="#5a3a1e" opacity=".75">${[[40, 170], [1560, 170], [40, 600], [1560, 600], [800, 790], [300, 380]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/><circle cx="${x}" cy="${y}" r="9" fill="#3a1e0c" opacity=".5"/>`).join("")}</g>
    <g fill="#050302" opacity=".75"><path d="M1250 690c30-20 70-6 64 22s-56 36-76 14-10-28 12-36z"/><circle cx="1330" cy="730" r="6"/><circle cx="1220" cy="660" r="4"/><path d="M180 760c20-14 52-4 48 16s-40 26-54 10-8-20 6-26z"/></g>
    <g opacity=".5"><circle cx="420" cy="820" r="34" fill="none" stroke="#050302" stroke-width="10"/><circle cx="420" cy="820" r="22" fill="#2a1408" opacity=".6"/></g>
    <g class="loin" opacity=".35"><rect x="0" y="0" width="1600" height="40" fill="#0a0604"/><g fill="#1e1610" stroke="#0a0604" stroke-width="2">${[1100, 1180, 1260, 1360].map((x, i) => `<rect x="${x}" y="40" width="${50 + i * 6}" height="${70 + (i % 2) * 20}" rx="8"/>`).join("")}</g><g fill="#2a2016">${[180, 240, 300, 360].map(x => `<rect x="${x}" y="20" width="38" height="90" rx="3"/><path d="M${x + 19} 0V20" stroke="#2a2016" stroke-width="2"/>`).join("")}</g></g>
    ${feuille(40, 210, -8, 260, 330)}${feuille(110, 520, 6, 230, 290, "#a99668", 8)}${scotch(120, 515, -14)}${photo(1300, 140, 7)}${scotch(1330, 132, 10, 60)}${feuille(1310, 470, -5, 250, 320, "#b3a274")}${photo(60, 40, -6)}
    ${sceau(250, 560, -10)}${sceau(1460, 420, 14, "封")}
    ${kunai(1240, 820, -14)}<g stroke="#9a978a" stroke-width="2.4" stroke-linecap="round" opacity=".8"><path d="M1380 760l170 -40M1386 774l170 -36M1390 788l168 -34"/></g>
    ${fil("M90 860C200 820 260 880 380 840S560 880 640 860")}
    <g transform="translate(140 120) rotate(-24)"><rect x="-16" y="-120" width="32" height="240" rx="12" fill="#000" opacity=".5" transform="translate(12 12)"/><rect x="-16" y="-120" width="32" height="240" rx="12" fill="#b19d70"/><rect x="-22" y="-130" width="44" height="20" rx="6" fill="#3a2414"/><rect x="-22" y="110" width="44" height="20" rx="6" fill="#3a2414"/><path d="M-16 -30H16M-16 30H16" stroke="#6a1410" stroke-width="4"/></g>
    <g transform="translate(1450 250) rotate(18)"><circle r="58" fill="#000" opacity=".45" transform="translate(10 12)"/><circle r="58" fill="#b8c8c0" opacity=".12" stroke="#5a4a2a" stroke-width="9"/><path d="M-30 -30a42 42 0 0 1 30 -12" stroke="#fff" stroke-width="4" opacity=".35" fill="none"/><rect x="50" y="-9" width="110" height="18" rx="8" fill="#2a1a0e" stroke="#0e0a06" stroke-width="2" transform="rotate(30)"/></g>
    ${fiole(1500, 600, 8, true)}${fiole(1420, 640, -6)}${fiole(1560, 660, 4)}
    <g class="lampe" transform="translate(250 300)"><circle r="260" fill="url(#flammeHalo)" class="halo-lampe" opacity=".35"/><ellipse cx="0" cy="40" rx="60" ry="22" fill="#000" opacity=".5"/><path d="M-50 30Q0 60 50 30L40 0H-40Z" fill="#4a3220" stroke="#0e0a06" stroke-width="3"/><path d="M-28 0Q0 -16 28 0" stroke="#7a5a32" stroke-width="3" fill="none"/><path class="flamme" d="M0 -56C14 -36 12 -14 0 -6C-12 -14 -14 -36 0 -56Z" fill="#ffd27a"/><path class="flamme" d="M0 -40C6 -30 6 -18 0 -12C-6 -18 -6 -30 0 -40Z" fill="#fff4cf"/></g>
    <rect width="1600" height="900" fill="url(#lampe)" class="lumiere-lampe"/>
    <g class="poussiere" fill="#ffe3b0">${Array.from({ length: 26 }, (_, i) => `<circle class="grain g${i % 6}" cx="${(450 + h() * 700).toFixed(0)}" cy="${(150 + h() * 600).toFixed(0)}" r="${(.8 + h() * 1.6).toFixed(1)}" opacity="${(.15 + h() * .35).toFixed(2)}"/>`).join("")}</g>
    <g class="fumee" opacity=".08"><path d="M260 240C220 180 300 140 250 80S300 0 260 -40" stroke="#d8cbb0" stroke-width="22" fill="none" stroke-linecap="round"/></g>
    <text x="1180" y="560" font-family="Fil Pinceau, serif" font-size="320" fill="#d8c8a8" opacity=".035">解</text><text x="120" y="900" font-family="Fil Pinceau, serif" font-size="260" fill="#d8c8a8" opacity=".03">剖</text>
    <rect width="1600" height="900" fill="url(#vignette)"/>
  </svg>`;
  const village = bureau, salle = "";

  /* ------------------------------------------------ Accueil : le dossier fermé sur la table */
  const laboratoire = `<svg class="labo" viewBox="0 0 900 620" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Le dossier posé sur la table">
    ${defs}
    <g class="curiosite" data-curiosite="planche" tabindex="0" role="button" aria-label="Regarder le croquis du spécimen"><g transform="translate(470 70) rotate(5)"><rect x="10" y="14" width="330" height="420" fill="#000" opacity=".55"/><rect width="330" height="420" fill="#b9a77c"/><rect width="330" height="420" fill="url(#papierSale)"/><svg x="25" y="30" width="280" height="300" viewBox="20 60 760 640" style="filter:grayscale(1) sepia(.5) contrast(1.15) brightness(.85)">${grenouille()}</svg><path d="M30 360h170M30 384h120" stroke="#2a2016" stroke-width="2" opacity=".6"/><rect x="230" y="-8" width="80" height="20" fill="#d9cfa8" opacity=".4" transform="rotate(8 230 -8)"/></g></g>
    <g transform="translate(70 110) rotate(-4)"><rect x="12" y="16" width="390" height="430" fill="#000" opacity=".6"/><path d="M0 0H150L172 -22H390V430H0Z" fill="#3a3a32"/><path d="M0 0H390V430H0Z" fill="#4a4a40"/><rect width="390" height="430" fill="url(#papierSale)" opacity=".6"/>
      <rect x="40" y="60" width="240" height="60" fill="#c9b98e"/><text x="56" y="100" font-family="Fil Pinceau, serif" font-size="26" fill="#1a120a">Dossier 解剖</text>
      <text x="40" y="170" font-family="Fil Serif, serif" font-style="italic" font-size="17" fill="#d8ccb0" opacity=".8">Spécimen n° 7 — « Le Fil et l'Aiguille »</text><text x="40" y="196" font-family="Fil Serif, serif" font-style="italic" font-size="17" fill="#d8ccb0" opacity=".8">Atelier ouvert de Ja Sôken — Konoha</text>
      <g transform="translate(300 330) rotate(-12)"><rect x="-80" y="-30" width="160" height="60" fill="none" stroke="#8a2418" stroke-width="5" opacity=".85"/><text y="10" text-anchor="middle" font-family="Fil Pinceau, serif" font-size="30" fill="#8a2418" opacity=".85">極秘</text></g>
      <path d="M60 300C120 280 180 320 240 300" stroke="#6a1410" stroke-width="2.4" fill="none"/></g>
    <g class="curiosite" data-curiosite="bocaux" tabindex="0" role="button" aria-label="Examiner le bocal"><g transform="translate(760 330)"><ellipse cx="10" cy="150" rx="70" ry="16" fill="#000" opacity=".55"/><rect x="-60" y="-10" width="120" height="160" rx="18" fill="#7a8a60" opacity=".25" stroke="#c8ccb0" stroke-opacity=".35" stroke-width="3"/><path d="M-58 40H58V136Q58 150 40 150H-40Q-58 150 -58 136Z" fill="#6a6a2a" opacity=".45"/><path d="M-20 70c10-14 34-10 36 6s-20 26-34 18-10-16-2-24z" fill="#3a3418" opacity=".8"/><rect x="-66" y="-26" width="132" height="22" rx="5" fill="#2a1a0e"/><path d="M-44 0V140" stroke="#fff" stroke-width="5" opacity=".18"/></g></g>
    <g class="curiosite" data-curiosite="lune" tabindex="0" role="button" aria-label="Approcher la fiole verte"><g transform="translate(110 560)">${fiole(0, -60, -6, true)}</g></g>
    <g class="curiosite" data-curiosite="lanterne" tabindex="0" role="button" aria-label="Régler la lampe à huile"><g transform="translate(820 110)"><circle r="120" fill="url(#flammeHalo)" class="halo" opacity=".5"/><path d="M-40 30Q0 54 40 30L32 0H-32Z" fill="#4a3220" stroke="#0e0a06" stroke-width="3"/><path class="flamme papier-lanterne" d="M0 -46C12 -30 10 -12 0 -4C-10 -12 -12 -30 0 -46Z" fill="#ffd27a"/></g></g>
  </svg>`;

  const epingle = (x, y, i = 0) => `<g class="epingle" data-epingle="${i}" transform="translate(${x} ${y})"><g class="chute"><path d="M0 0L26 -10" stroke="#000" stroke-width="5" opacity=".3" stroke-linecap="round"/><path d="M0 0L12 -34" stroke="#e8e7f0" stroke-width="4" stroke-linecap="round"/><circle cx="13" cy="-38" r="12" fill="${["#5e140e", "#8a6a34", "#2a2a26", "#cfc4a6"][i % 4]}"/><circle cx="9" cy="-42" r="4" fill="#fff" opacity=".6"/></g></g>`;

  const annotation = (lignes, [x1, y1], [x2, y2]) => {
    const l = Math.max(...lignes.map(t => t.length)) * 13 + 30, h = lignes.length * 26 + 14;
    return `<g class="annotation"><path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${y2} ${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="6"/><rect x="${x2 - l / 2}" y="${y2 - h / 2}" width="${l}" height="${h}" rx="3"/>${lignes.map((t, i) => `<text x="${x2}" y="${y2 - (lignes.length - 1) * 13 + i * 26 + 8}">${t}</text>`).join("")}</g>`;
  };

  const embleme = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M66 12A40 40 0 1 0 66 88A32 32 0 1 1 66 12Z" fill="currentColor"/><path d="M88 20L40 72L36 76L42 66Z" fill="currentColor"/><path d="M86 22C100 40 74 48 82 62C88 74 70 82 62 70" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>`;

  /* Planche à l'encre d'un organe, avec légendes reliées par des traits fins */
  const legendes = {
    coeur: [["Tronc artériel", 380, 292], ["Oreillettes", 418, 310], ["Ventricule", 404, 352]],
    poumons: [["Poumon droit", 306, 396], ["Poumon gauche", 494, 396], ["Alvéoles", 300, 420]],
    foie: [["Lobe droit", 330, 392], ["Lobe médian", 400, 362], ["Lobe gauche", 474, 404], ["Vésicule biliaire", 408, 414]],
    estomac: [["Grande courbure", 506, 450], ["Pylore", 468, 490]],
    intestins: [["Duodénum", 450, 496], ["Intestin grêle", 356, 500], ["Gros intestin", 466, 556], ["Mésentère", 404, 530]],
    reins: [["Rein", 314, 520], ["Glande surrénale", 328, 488]],
    vessie: [["Vessie bilobée", 400, 566]]
  };
  function planche(id) {
    const [x, y, w, hh] = cadres[id].split(" ").map(Number), m = Math.max(w, hh) * .3, X = x - m, W = w + 2 * m, Y = y - m * .35, H2 = hh + m * .7;
    const ls = legendes[id].map(([t, px, py], i) => { const gauche = px < x + w / 2, lx = gauche ? X + 8 : X + W - 8, ly = Y + 18 + i * (H2 - 30) / Math.max(1, legendes[id].length - 1 || 1);
      return `<g class="leg" style="--i:${i}"><path d="M${px} ${py}Q${(px + lx) / 2} ${ly} ${gauche ? lx + 6 : lx - 6} ${ly}" fill="none" stroke="#1a120a" stroke-width="${W / 520}"/><circle cx="${px}" cy="${py}" r="${W / 220}" fill="#1a120a"/><text x="${lx}" y="${ly - W / 160}" text-anchor="${gauche ? "start" : "end"}" font-size="${W / 19}">${t}</text></g>`; }).join("");
    return `<svg viewBox="${X} ${Y} ${W} ${H2}" aria-hidden="true"><defs>${gradOrganes}<filter id="contourEncre"><feMorphology operator="dilate" radius=".6" in="SourceAlpha" result="d"/><feComposite in="d" in2="SourceAlpha" operator="out" result="o"/><feFlood flood-color="#1a120a"/><feComposite in2="o" operator="in"/></filter><filter id="encre"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope=".85" intercept=".26"/><feFuncG type="linear" slope=".85" intercept=".24"/><feFuncB type="linear" slope=".85" intercept=".2"/></feComponentTransfer></filter></defs>
      <g class="trace"><g filter="url(#encre)">${organes[id]}</g><g fill="none" stroke="#1a120a" stroke-width="${W / 420}" filter="url(#contourEncre)">${organes[id]}</g></g>${ls}</svg>`;
  }
  const professeur = "";
  return { planche, outil, organe, grenouille, defs, zonesExternes, zonesDissection, zone, plateau, silhouette, epingle, annotation, professeur, embleme, laboratoire, village, salle, ordreOrganes };
})();
