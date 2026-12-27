/* =====================================================================
   ILLUSTRATIONS : tous les dessins SVG du jeu (créations originales).
   Repère de la grenouille : 800 x 740, axe du corps à x = 400.
   ===================================================================== */
const DESSINS = (() => {

  /* ------------------------------------------------------ Instruments */
  const outils = {
    scalpel: `<rect x="53" y="50" width="14" height="62" rx="5" fill="#8f8b9b"/><path d="M57 60v44M63 60v44" stroke="#5d596a" stroke-width="1.6"/><path d="M53 52V30Q54 13 68 6V52Z" fill="#dfe0ea"/><path d="M68 6Q56 15 55 32V50" fill="none" stroke="#fff" stroke-width="2"/><rect x="51" y="48" width="18" height="6" rx="2" fill="#c79a4b"/>`,
    pince: `<path d="M60 108C42 74 46 38 57 8" fill="none" stroke="#a9a6b6" stroke-width="8" stroke-linecap="round"/><path d="M60 108C78 74 74 38 63 8" fill="none" stroke="#d3d2dd" stroke-width="8" stroke-linecap="round"/><path d="M49 62v18M71 62v18" stroke="#5d596a" stroke-width="3" stroke-dasharray="3 3"/><circle cx="60" cy="106" r="7" fill="#c79a4b"/>`,
    ciseaux: `<path d="M46 86L68 10L73 14L56 88Z" fill="#dfe0ea"/><path d="M74 86L52 10L47 14L64 88Z" fill="#a9a6b6"/><circle cx="40" cy="98" r="13" fill="none" stroke="#6b4a9a" stroke-width="7"/><circle cx="80" cy="98" r="13" fill="none" stroke="#6b4a9a" stroke-width="7"/><circle cx="60" cy="54" r="5" fill="#c79a4b"/>`,
    aiguille: `<path d="M34 34C8 60 40 78 26 96C18 108 54 114 62 98" fill="none" stroke="#b3312c" stroke-width="3.5" stroke-linecap="round"/><path d="M28 28L38 26L98 98L30 38Z" fill="#dfe0ea" stroke="#8f8b9b" stroke-width="1.5"/><ellipse cx="36" cy="35" rx="5" ry="2" transform="rotate(48 36 35)" fill="#26242d"/>`,
    plateau: `<rect x="8" y="28" width="104" height="68" rx="10" fill="#a9a6b6"/><rect x="8" y="28" width="104" height="64" rx="10" fill="#d3d2dd"/><rect x="17" y="36" width="86" height="48" rx="6" fill="#352c45"/><path d="M24 44h30M24 50h16" stroke="#6b5a86" stroke-width="2.5" stroke-linecap="round"/><path d="M60 46v28M48 60h24" stroke="#8d78b0" stroke-width="1.6" stroke-dasharray="3 3"/>`,
    gants: `<g fill="#7d5bb0"><rect x="37" y="28" width="12" height="44" rx="6"/><rect x="49" y="14" width="12" height="54" rx="6"/><rect x="61" y="17" width="12" height="52" rx="6"/><rect x="73" y="30" width="11" height="40" rx="5.5"/><rect x="37" y="54" width="47" height="42" rx="12"/><rect x="22" y="50" width="13" height="36" rx="6.5" transform="rotate(-32 30 78)"/></g><path d="M43 34v20M55 20v30M67 23v28M78 36v18" stroke="#b79be0" stroke-width="2" stroke-linecap="round" opacity=".7"/><rect x="38" y="90" width="45" height="20" rx="5" fill="#54397d"/><path d="M42 100h37" stroke="#d8c6f2" stroke-width="2" stroke-dasharray="4 3"/>`,
    epingles: `<g stroke="#c9c8d4" stroke-width="3.5" stroke-linecap="round"><path d="M32 34L46 104M62 24L62 106M90 36L78 104"/></g><circle cx="31" cy="28" r="11" fill="#b3312c"/><circle cx="62" cy="18" r="11" fill="#6b4a9a"/><circle cx="91" cy="30" r="11" fill="#c79a4b"/><g fill="#fff" opacity=".55"><circle cx="28" cy="25" r="3"/><circle cx="59" cy="15" r="3"/><circle cx="88" cy="27" r="3"/></g>`,
    etoile: `<path d="M60 6L70 48L114 60L70 72L60 114L50 72L6 60L50 48Z" fill="#6f6b7c"/><path d="M60 6L60 60L6 60L50 48ZM114 60L60 60L60 114L70 72Z" fill="#9793a5"/><circle cx="60" cy="60" r="9" fill="#26242d"/>`,
    pinceau: `<rect x="55" y="6" width="10" height="62" rx="4" fill="#8a3a2e"/><rect x="53" y="62" width="14" height="12" fill="#c79a4b"/><path d="M52 74Q46 94 60 114Q74 94 68 74Z" fill="#26242d"/><path d="M58 80Q55 94 60 106" stroke="#5d596a" stroke-width="2" fill="none"/>`,
    eventail: `<path d="M60 100L10 50A70 70 0 0 1 110 50Z" fill="#ece4d4"/><path d="M60 100L10 50A70 70 0 0 1 33 34ZM60 100L60 28A70 70 0 0 1 87 34Z" fill="#b3312c" opacity=".85"/><g stroke="#5b4630" stroke-width="2"><path d="M60 100L10 50M60 100L33 34M60 100V28M60 100L87 34M60 100L110 50"/></g><circle cx="60" cy="100" r="5" fill="#c79a4b"/>`
  };
  const outil = id => `<svg viewBox="0 0 120 120" aria-hidden="true">${outils[id]}</svg>`;

  /* ---------------------------------------- Organes (feutrine brodée) */
  const pt = 'fill="none" stroke-width="2.2" stroke-dasharray="6 5" stroke-linecap="round"';
  const organes = {
    reins: `<path d="M306 455C288 460 286 548 306 556C326 552 322 520 316 505C322 490 324 460 306 455Z" fill="#7c2c37"/><path d="M494 455C512 460 514 548 494 556C474 552 478 520 484 505C478 490 476 460 494 455Z" fill="#7c2c37"/><path d="M304 464C296 480 296 530 305 547M496 464C504 480 504 530 495 547" ${pt} stroke="#d3808a"/>`,
    poumons: `<path d="M340 318C305 310 284 350 290 395C294 425 330 425 342 392C350 366 352 326 340 318Z" fill="#c58aa8"/><path d="M460 318C495 310 516 350 510 395C506 425 470 425 458 392C450 366 448 326 460 318Z" fill="#c58aa8"/><path d="M334 328C310 326 296 356 300 392M466 328C490 326 504 356 500 392" ${pt} stroke="#f5d3e2"/><path d="M322 345q10 8 4 20M314 372q12 4 14 16M478 345q-10 8-4 20M486 372q-12 4-14 16" fill="none" stroke="#965b7a" stroke-width="2.5" stroke-linecap="round"/>`,
    foie: `<path d="M340 372C360 356 382 372 400 366C420 372 446 356 460 374C474 398 462 432 438 436C420 440 414 422 402 426C392 448 362 450 346 432C326 416 326 386 340 372Z" fill="#8a4334"/><path d="M344 382C338 402 342 424 358 432M452 380C462 398 454 420 440 426M400 374C396 392 398 408 402 418" ${pt} stroke="#dc9a80"/>`,
    estomac: `<path d="M462 408C492 402 512 428 504 460C496 490 456 494 430 482C416 474 422 456 438 460C458 464 466 452 460 438C456 426 452 412 462 408Z" fill="#cf9d58"/><path d="M468 416C490 416 500 436 494 456C486 476 456 482 434 474" ${pt} stroke="#fbe3b4"/>`,
    intestins: `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path id="tube" d="M430 474C400 462 356 454 344 470C334 488 362 490 392 490C430 490 462 492 458 508C452 522 420 512 390 512C356 512 334 516 344 532C356 546 420 530 440 536" stroke="#a85f62" stroke-width="22"/><path d="M430 474C400 462 356 454 344 470C334 488 362 490 392 490C430 490 462 492 458 508C452 522 420 512 390 512C356 512 334 516 344 532C356 546 420 530 440 536" stroke="#dd9a94" stroke-width="16"/><path d="M430 474C400 462 356 454 344 470C334 488 362 490 392 490C430 490 462 492 458 508C452 522 420 512 390 512C356 512 334 516 344 532C356 546 420 530 440 536" stroke="#fbe0da" stroke-width="2" stroke-dasharray="6 6"/></g>`,
    vessie: `<path d="M400 546C424 544 436 558 430 570C424 582 412 584 400 584C388 584 376 582 370 570C364 558 376 544 400 546Z" fill="#e4d59a"/><path d="M382 560C388 552 412 552 420 560" ${pt} stroke="#a8934a"/>`,
    coeur: `<g class="battement"><path d="M392 322V300M408 322V298" stroke="#7a2430" stroke-width="8" stroke-linecap="round"/><path d="M400 368C376 352 368 336 374 324C380 312 394 314 400 324C406 314 420 312 426 324C432 336 424 352 400 368Z" fill="#b3312c"/><path d="M400 358C384 346 378 334 382 327M418 326C422 336 414 348 404 356" ${pt} stroke="#ffc3b5"/><path d="M379 338Q400 346 421 338" fill="none" stroke="#7a2430" stroke-width="2.5"/></g>`
  };
  const ordreOrganes = ["reins", "poumons", "intestins", "estomac", "foie", "vessie", "coeur"];
  const cadres = { coeur: "355 288 90 90", poumons: "280 300 240 135", foie: "320 350 155 105", estomac: "410 395 105 105", intestins: "325 445 150 105", reins: "280 445 240 120", vessie: "355 530 90 70" };
  const organe = id => `<svg viewBox="${cadres[id]}" aria-hidden="true">${organes[id].replace(' id="tube"', "")}</svg>`;

  /* ------------------------------------------------------- Grenouille */
  const CAVITE = "M400 285C310 285 262 345 262 437C262 530 310 590 400 590C490 590 538 530 538 437C538 345 490 285 400 285Z";
  const VOLET_G = "M400 285C310 285 262 345 262 437C262 530 310 590 400 590Z";
  const VOLET_D = "M400 285C490 285 538 345 538 437C538 530 490 590 400 590Z";
  const TETE = "M235 205C235 125 320 96 400 96C480 96 565 125 565 205C565 275 490 304 400 304C310 304 235 275 235 205Z";
  const CORPS = "M400 262C520 262 592 340 592 440C592 550 515 632 400 632C285 632 208 550 208 440C208 340 280 262 400 262Z";
  const BRAS = "M262 345C205 352 165 320 134 262";
  const JAMBE = "M282 560C215 548 150 500 132 545C118 582 150 612 122 650";

  const main = `<g stroke="#2a1c3d" stroke-width="5" stroke-linejoin="round"><path d="M112 262C96 246 74 236 78 224C84 214 102 224 114 236C108 214 96 192 108 186C120 182 126 206 130 226C132 204 132 180 144 180C158 182 150 208 148 230C158 216 172 204 180 212C188 224 166 242 156 262C146 284 122 280 112 262Z" fill="url(#tissu)"/></g>`;
  const pied = `<path d="M106 634C80 634 44 628 40 642C38 656 58 654 64 662C48 670 44 684 56 690C66 694 78 684 86 688C82 704 90 716 102 712C112 708 112 694 120 692C132 704 146 708 152 698C156 686 144 678 146 666C158 660 166 646 156 638C144 630 128 636 106 634Z" fill="url(#tissu)" stroke="#2a1c3d" stroke-width="5" stroke-linejoin="round"/><path d="M104 652L56 646M104 660L62 682M110 666L102 700M118 664L142 696" stroke="#9a7bc6" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
  const membre = (d, bout, zone) => {
    const un = `<path d="${d}" fill="none" stroke="#2a1c3d" stroke-width="62" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#573a78" stroke-width="52" stroke-linecap="round"/><path d="${d}" fill="none" stroke="url(#tresse)" stroke-width="52" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9b0ea" stroke-width="2.5" stroke-dasharray="9 8" opacity=".7"/>${bout}`;
    return `<g class="${zone}">${un}<g transform="translate(800 0) scale(-1 1)">${un}</g></g>`;
  };
  const oeil = x => `<g><circle cx="${x}" cy="100" r="47" fill="url(#tissu)" stroke="#2a1c3d" stroke-width="5"/><g class="globe"><circle cx="${x}" cy="94" r="33" fill="#f1e9d6" stroke="#c79a4b" stroke-width="5"/><ellipse cx="${x}" cy="95" rx="19" ry="17" fill="#b3312c"/><rect x="${x - 16}" y="89" width="32" height="12" rx="6" fill="#1a1322"/><circle cx="${x + 8}" cy="85" r="5" fill="#fff"/></g></g>`;

  const defs = `<defs>
    <linearGradient id="tissu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d4b94"/><stop offset="1" stop-color="#452e63"/></linearGradient>
    <pattern id="tresse" width="28" height="48.5" patternUnits="userSpaceOnUse"><path d="M0 0L28 48.5M28 0L0 48.5M0 24.2H28M0 0H28" stroke="#b79be0" stroke-width="1.6" opacity=".33" fill="none"/></pattern>
    <pattern id="doublure" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="#4a2338"/><path d="M0 0H22M0 0V22" stroke="#7a3f59" stroke-width="2" stroke-dasharray="4 4"/></pattern>
    <linearGradient id="ventre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ead6"/><stop offset="1" stop-color="#d9c8aa"/></linearGradient>
    <linearGradient id="laiton" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1d28b"/><stop offset=".5" stop-color="#c79a4b"/><stop offset="1" stop-color="#80592a"/></linearGradient>
    <radialGradient id="creux" cx=".5" cy=".45" r=".6"><stop offset=".55" stop-color="#1c0c18" stop-opacity="0"/><stop offset="1" stop-color="#1c0c18" stop-opacity=".75"/></radialGradient>
    <filter id="ombre" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0d0914" flood-opacity=".45"/></filter>
    <clipPath id="clipCavite"><path d="${CAVITE}"/></clipPath>
    <clipPath id="clipLoupe"><circle id="rondLoupe" r="74" cx="-300" cy="-300"/></clipPath>
  </defs>`;

  /* interactif : ajoute les organes sélectionnables (étapes 4 et 5) */
  function grenouille() {
    return `<g class="grenouille" filter="url(#ombre)">
      ${membre(JAMBE, pied, "f-jambes")}
      ${membre(BRAS, main, "f-bras")}
      <path d="${CORPS}" fill="url(#tissu)" stroke="#2a1c3d" stroke-width="6"/><path d="${CORPS}" fill="url(#tresse)"/>
      <g class="rapiece"><path d="M528 548L566 520L584 562L546 590Z" fill="#8d2a2a"/><path d="M533 550L564 528L577 560L548 582Z" fill="none" stroke="#f0c9b8" stroke-width="2.5" stroke-dasharray="6 5"/></g>
      <g id="cavite"><path d="${CAVITE}" fill="url(#doublure)"/><path d="M400 300V575" stroke="#8b5b70" stroke-width="10" stroke-dasharray="12 6" opacity=".55"/>
        <g clip-path="url(#clipCavite)">${ordreOrganes.map(o => `<g class="organe" data-organe="${o}">${organes[o]}</g>`).join("")}</g>
        <path d="${CAVITE}" fill="url(#creux)" pointer-events="none"/></g>
      <g id="volets">
        <g id="voletG"><path class="v-face" d="${VOLET_G}"/><path class="v-couture" d="M392 298C318 300 274 352 274 437C274 522 318 576 392 578" /></g>
        <g id="voletD"><path class="v-face" d="${VOLET_D}"/><path class="v-couture" d="M408 298C482 300 526 352 526 437C526 522 482 576 408 578"/></g>
      </g>
      <path id="contour" d="${CAVITE}" fill="none" stroke="#2a1c3d" stroke-width="4"/>
      <path id="incision" d="" fill="none" stroke="#3b1426" stroke-width="7" stroke-linecap="round"/>
      <g id="couture"></g>
      <g class="f-tete">${oeil(305)}${oeil(495)}
        <path d="${TETE}" fill="url(#tissu)" stroke="#2a1c3d" stroke-width="6"/><path d="${TETE}" fill="url(#tresse)"/>
        <g class="globes-devant"></g>
        <circle cx="276" cy="166" r="14" fill="#3a2752" stroke="#c9b0ea" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="524" cy="166" r="14" fill="#3a2752" stroke="#c9b0ea" stroke-width="2.5" stroke-dasharray="5 4"/>
        <ellipse cx="382" cy="146" rx="5" ry="7" fill="#1f142d"/><ellipse cx="418" cy="146" rx="5" ry="7" fill="#1f142d"/>
        <g class="m-ouvert"><path d="M248 205Q400 160 552 205Q400 340 248 205Z" fill="#3b1426"/><path d="M340 232Q400 214 460 232Q400 286 340 232Z" fill="#c05a5f"/><path d="M248 205Q400 160 552 205" fill="none" stroke="url(#laiton)" stroke-width="13" stroke-linecap="round"/><path d="M248 205Q400 340 552 205" fill="none" stroke="#c79a4b" stroke-width="13" stroke-linecap="round"/><circle cx="386" cy="180" r="12" fill="url(#laiton)"/><circle cx="412" cy="274" r="12" fill="url(#laiton)"/></g>
        <g class="m-ferme"><path d="M248 205Q400 290 552 205" fill="none" stroke="#5b3d1b" stroke-width="18" stroke-linecap="round"/><path d="M248 203Q400 288 552 203" fill="none" stroke="#c79a4b" stroke-width="13" stroke-linecap="round"/><path d="M252 200Q400 283 548 200" fill="none" stroke="#f6dfa6" stroke-width="3" stroke-linecap="round"/><circle cx="389" cy="240" r="13" fill="url(#laiton)" stroke="#5b3d1b" stroke-width="2"/><circle cx="412" cy="244" r="13" fill="url(#laiton)" stroke="#5b3d1b" stroke-width="2"/></g>
        <circle cx="248" cy="205" r="9" fill="url(#laiton)"/><circle cx="552" cy="205" r="9" fill="url(#laiton)"/>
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

  const plateau = `<g id="plateau"><rect x="14" y="26" width="772" height="712" rx="40" fill="#5f5b6c"/><rect x="14" y="16" width="772" height="712" rx="40" fill="#b9b7c6"/><rect x="20" y="20" width="760" height="700" rx="36" fill="none" stroke="#f0eff7" stroke-width="3" opacity=".7"/><rect x="40" y="42" width="720" height="660" rx="24" fill="#2c2539"/><rect x="40" y="42" width="720" height="660" rx="24" fill="url(#tresse)" opacity=".25"/><g stroke="#7b6a99" stroke-width="2" opacity=".7">${Array.from({ length: 13 }, (_, i) => `<path d="M${70 + i * 55} 702v-${i % 2 ? 10 : 18}"/>`).join("")}</g></g>`;

  const silhouette = `<g class="silhouette" fill="none" stroke="#b79be0" stroke-width="4" stroke-dasharray="12 10"><path d="${CORPS}"/><path d="${TETE}"/><circle cx="130" cy="232" r="50"/><circle cx="670" cy="232" r="50"/><circle cx="102" cy="670" r="50"/><circle cx="698" cy="670" r="50"/></g>`;

  const epingle = (x, y, i = 0) => `<g class="epingle" data-epingle="${i}" transform="translate(${x} ${y})"><g class="chute"><path d="M0 0L26 -10" stroke="#000" stroke-width="5" opacity=".3" stroke-linecap="round"/><path d="M0 0L12 -34" stroke="#e8e7f0" stroke-width="4" stroke-linecap="round"/><circle cx="13" cy="-38" r="12" fill="${["#b3312c", "#c79a4b", "#8f6bc4", "#ece4d4"][i % 4]}"/><circle cx="9" cy="-42" r="4" fill="#fff" opacity=".6"/></g></g>`;

  const annotation = (lignes, [x1, y1], [x2, y2]) => {
    const l = Math.max(...lignes.map(t => t.length)) * 13 + 30, h = lignes.length * 26 + 14;
    return `<g class="annotation"><path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${y2} ${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="6"/><rect x="${x2 - l / 2}" y="${y2 - h / 2}" width="${l}" height="${h}" rx="3"/>${lignes.map((t, i) => `<text x="${x2}" y="${y2 - (lignes.length - 1) * 13 + i * 26 + 8}">${t}</text>`).join("")}</g>`;
  };

  /* ------------------------------------------------------- Professeur */
  const professeur = `<svg viewBox="0 0 200 210" aria-hidden="true">
    <path d="M12 210C14 168 46 152 74 146H126C154 152 186 168 188 210Z" fill="#26222f"/>
    <path d="M68 146L100 200L132 146L118 134H82Z" fill="#e6dcc8"/><path d="M66 146L100 204L88 210H56ZM134 146L100 204L112 210H144Z" fill="#54397d"/>
    <path d="M72 158L96 200M128 158L104 200" stroke="#d8c6f2" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M52 78C40 30 74 10 104 12C142 12 164 38 150 86L142 104H58Z" fill="#a7a3b3"/>
    <path d="M140 30C168 22 184 44 170 72C178 62 176 100 156 108C164 84 158 52 140 30Z" fill="#8c8899"/><rect x="146" y="32" width="14" height="10" rx="4" transform="rotate(28 152 36)" fill="#b3312c"/>
    <path d="M82 124H118V146Q100 160 82 146Z" fill="#c79674"/>
    <path d="M60 74C60 46 78 38 100 38C122 38 140 46 140 74C140 108 122 134 100 134C78 134 60 108 60 74Z" fill="#dcae8a"/>
    <path d="M56 80C52 50 70 30 102 30C96 44 78 50 68 58C64 66 62 74 62 84ZM144 80C148 50 132 32 100 30C110 46 126 48 134 60C138 66 138 74 138 84Z" fill="#bab6c5"/>
    <g class="sourcils" stroke="#6d6979" stroke-width="5.5" stroke-linecap="round"><path class="sg" d="M70 71L90 74"/><path class="sd" d="M130 71L110 74"/></g>
    <g class="yeux-prof" fill="#231d2d"><ellipse cx="81" cy="84" rx="5" ry="4.6"/><ellipse cx="119" cy="84" rx="5" ry="4.6"/></g>
    <circle cx="119" cy="84" r="15" fill="#dcd3f2" fill-opacity=".25" stroke="#c79a4b" stroke-width="3"/><path d="M133 90Q146 118 140 152" fill="none" stroke="#c79a4b" stroke-width="1.8"/>
    <path d="M100 86L95 102H103" fill="none" stroke="#a97753" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M78 110Q100 100 122 110Q124 146 100 156Q76 146 78 110Z" fill="#a7a3b3"/><path d="M90 128V146M100 130V152M110 128V146" stroke="#83808f" stroke-width="2"/>
    <path class="bouche-prof neutre" d="M90 116H110" /><path class="bouche-prof content" d="M88 114Q100 124 112 114"/><path class="bouche-prof severe" d="M89 119Q100 112 111 119"/>
    <path d="M70 100Q74 106 72 112" stroke="#b98863" stroke-width="2.5" fill="none"/>
  </svg>`;

  /* ----------------------------------------- Emblème : lune et aiguille */
  const embleme = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M66 12A40 40 0 1 0 66 88A32 32 0 1 1 66 12Z" fill="currentColor"/><path d="M88 20L40 72L36 76L42 66Z" fill="currentColor"/><path d="M86 22C100 40 74 48 82 62C88 74 70 82 62 70" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>`;

  /* -------------------------------------------------- Décor de l'accueil */
  const bocal = (x, c, h = 62) => `<g transform="translate(${x} ${166 - h})"><rect x="4" y="-8" width="38" height="11" rx="3" fill="#8a6a3c"/><rect width="46" height="${h}" rx="9" fill="#cfc6e6" opacity=".22"/><rect x="5" y="${h * .35}" width="36" height="${h * .58}" rx="6" fill="${c}"/><path d="M6 ${h * .5}h34M6 ${h * .65}h34M6 ${h * .8}h34" stroke="#fff" opacity=".25" stroke-width="2"/><path d="M8 8v${h - 20}" stroke="#fff" stroke-width="3" opacity=".4" stroke-linecap="round"/></g>`;
  const laboratoire = `<svg class="labo" viewBox="0 0 900 620" preserveAspectRatio="xMidYMid slice" role="group" aria-label="Le laboratoire de Tsukimori">
    ${defs}
    <defs><radialGradient id="halo"><stop offset="0" stop-color="#ffd58a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient><linearGradient id="mur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2636"/><stop offset="1" stop-color="#191621"/></linearGradient><clipPath id="hublot"><circle cx="690" cy="205" r="116"/></clipPath></defs>
    <rect width="900" height="620" fill="url(#mur)"/>
    <g stroke="#100d16" stroke-width="12"><path d="M0 26H900M250 0V470M560 0V470"/></g><g stroke="#3b3549" stroke-width="2"><path d="M0 34H900M257 34V470M567 34V470"/></g>
    <g class="curiosite" transform="translate(26 0)" data-curiosite="lune" tabindex="0" role="button" aria-label="Regarder par la fenêtre"><circle cx="690" cy="205" r="126" fill="#100d16"/><g clip-path="url(#hublot)"><rect x="570" y="85" width="240" height="240" fill="#453763"/><circle cx="722" cy="165" r="44" fill="#f3ead6"/><circle cx="740" cy="153" r="38" fill="#453763"/><path d="M560 300L630 215L672 262L735 200L830 310V340H560Z" fill="#2b2140"/><path d="M560 325Q640 268 700 304T830 290V340H560Z" fill="#1b142a"/><g fill="none" stroke="#a894cf" stroke-width="3" opacity=".6" stroke-linecap="round"><path d="M584 190h50q14-2 10-13t-15-3M640 236h70q13 0 11-11t-15-5"/></g></g><path d="M690 89V321M574 205H806" stroke="#100d16" stroke-width="8"/><circle cx="690" cy="205" r="116" fill="none" stroke="#7a5b35" stroke-width="7"/></g>
    <g class="curiosite" data-curiosite="bocaux" tabindex="0" role="button" aria-label="Examiner les bocaux">${bocal(28, "#8d2a2a")}${bocal(84, "#6b4a9a", 78)}${bocal(140, "#c79a4b", 54)}${bocal(192, "#d9c8aa", 68)}<rect x="10" y="166" width="236" height="13" rx="2" fill="#6b4c2c"/><g transform="translate(0 118)">${bocal(36, "#4c6a62", 72)}${bocal(96, "#b97d8f", 56)}${bocal(168, "#573a78", 74)}</g><rect x="10" y="284" width="236" height="13" rx="2" fill="#6b4c2c"/></g>
    <g class="curiosite" transform="translate(-30 0)" data-curiosite="planche" tabindex="0" role="button" aria-label="Observer la planche anatomique"><rect x="296" y="62" width="232" height="14" rx="7" fill="#8d2a2a"/><rect x="308" y="74" width="208" height="262" fill="#e6dac0"/><rect x="318" y="84" width="188" height="242" fill="none" stroke="#5b4630" stroke-width="2"/><svg x="326" y="92" width="172" height="196" viewBox="0 0 800 740">${grenouille()}</svg><text x="412" y="313" text-anchor="middle" font-size="20" fill="#3a2752" class="titre-svg">解剖図</text><rect x="296" y="334" width="232" height="14" rx="7" fill="#8d2a2a"/></g>
    <g class="curiosite" data-curiosite="lanterne" tabindex="0" role="button" aria-label="Toucher la lanterne"><circle class="halo" cx="545" cy="120" r="230" fill="url(#halo)" pointer-events="none"/><path d="M545 0V72" stroke="#100d16" stroke-width="4"/><rect x="522" y="68" width="46" height="9" rx="3" fill="#100d16"/><path class="papier-lanterne" d="M524 77C500 100 500 142 524 166H566C590 142 590 100 566 77Z"/><path d="M510 100H580M506 121H584M510 143H580" stroke="#8d2a2a" stroke-width="2" opacity=".6"/><rect x="522" y="166" width="46" height="9" rx="3" fill="#100d16"/><path d="M545 175v26" stroke="#b3312c" stroke-width="4"/></g>
    <path d="M0 455H900V620H0Z" fill="#4d3724"/><path d="M0 455H900V470H0Z" fill="#7a5b35"/><g stroke="#38271a" stroke-width="3" fill="none"><path d="M0 505Q240 496 460 508T900 500M0 556Q300 566 560 552T900 560"/></g>
    <g transform="translate(300 408)"><path d="M0 78L30 30H290L320 78Z" fill="#b9b7c6"/><path d="M22 70L46 38H274L298 70Z" fill="#2c2539"/><path d="M0 78h320v9H0Z" fill="#77738a"/></g>
    <g transform="translate(90 405)"><rect x="6" y="10" width="46" height="52" fill="#b3312c"/><path d="M6 20h46M6 30h46M6 40h46M6 50h46" stroke="#7a1f1c" stroke-width="3"/><rect y="0" width="58" height="12" rx="3" fill="#c9a06a"/><rect y="60" width="58" height="12" rx="3" fill="#c9a06a"/></g>
    <g transform="translate(166 420)"><rect x="5" y="8" width="38" height="40" fill="#7d5bb0"/><path d="M5 18h38M5 28h38M5 38h38" stroke="#4a3270" stroke-width="3"/><rect width="48" height="10" rx="3" fill="#c9a06a"/><rect y="46" width="48" height="10" rx="3" fill="#c9a06a"/></g>
    <g transform="translate(690 392)"><path d="M0 84Q-4 30 50 30T100 84Z" fill="#ece4d4"/><path d="M0 84h100v9H0Z" fill="#b5a88e"/><path d="M14 74q34-24 72 0M22 56q28-18 56 0" stroke="#3a2752" stroke-width="2.5" fill="none" stroke-dasharray="8 5"/></g>
  </svg>`;

  return { outil, organe, grenouille, defs, zonesExternes, zonesDissection, zone, plateau, silhouette, epingle, annotation, professeur, embleme, laboratoire, ordreOrganes };
})();
