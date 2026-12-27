// Grenouille 3D — peluche verte, rendu anime (cel-shading + contours)
// Module autonome : creerGrenouille(THREE) renvoie { racine, maj(dt,t), presser(point), relacher(), poser(mode), membres, corps }
import * as THREE from 'three';

/* ------------------------------------------------------------------ textures */
// Tissu doux : trame fine + duvet, en niveaux de gris (sert de couleur ET de relief)
function textureTissu(taille = 512) {
  const c = document.createElement('canvas'); c.width = c.height = taille;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, taille, taille);
  const img = g.getImageData(0, 0, taille, taille), d = img.data;
  for (let y = 0; y < taille; y++) for (let x = 0; x < taille; x++) {
    const trame = (Math.sin(x * 1.6) * .5 + .5) * (Math.sin(y * 1.6 + 1.3) * .5 + .5);
    const duvet = Math.random();
    const v = 214 + trame * 22 + duvet * 19;
    const i = (y * taille + x) * 4; d[i] = d[i + 1] = d[i + 2] = v;
  }
  g.putImageData(img, 0, 0);
  // petites peluches plus claires
  for (let k = 0; k < 2600; k++) {
    g.strokeStyle = `rgba(255,255,255,${.25 + Math.random() * .3})`; g.lineWidth = .7;
    const x = Math.random() * taille, y = Math.random() * taille, a = Math.random() * 6.28, l = 2 + Math.random() * 4;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// Dégradé cel-shading : 3 paliers francs
function degradeToon() {
  const d = new Uint8Array([70, 70, 70, 255, 160, 160, 160, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
  return t;
}

/* ------------------------------------------------------------------ matériaux */
const OMBRE = degradeToon();
const TISSU = textureTissu();
function toon(couleur, opts = {}) {
  const m = new THREE.MeshToonMaterial({ color: couleur, gradientMap: OMBRE, ...opts });
  return m;
}
function peluche(couleur, rep = 3) {
  const map = TISSU.clone(); map.repeat.set(rep, rep); map.needsUpdate = true;
  const bump = TISSU.clone(); bump.repeat.set(rep, rep); bump.needsUpdate = true;
  return toon(couleur, { map, bumpMap: bump, bumpScale: 1.2 });
}
// Contour anime : coque inversée gonflée le long des normales
const MAT_CONTOUR = new THREE.ShaderMaterial({
  uniforms: { epaisseur: { value: .022 }, couleur: { value: new THREE.Color('#14240f') } },
  vertexShader: `uniform float epaisseur; void main(){ vec3 p = position + normal * epaisseur; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0); }`,
  fragmentShader: `uniform vec3 couleur; void main(){ gl_FragColor = vec4(couleur,1.0); }`,
  side: THREE.BackSide
});
function avecContour(mesh, ep) {
  const m = ep ? MAT_CONTOUR.clone() : MAT_CONTOUR;
  if (ep) m.uniforms.epaisseur.value = ep;
  const c = new THREE.Mesh(mesh.geometry, m);
  c.name = 'contour'; c.raycast = () => {}; c.renderOrder = -1;
  mesh.add(c); return mesh;
}

/* ------------------------------------------------------------------ couleurs */
const VERT = '#5fbf3f', VERT_FONCE = '#3f8f2c', VENTRE = '#cfe8a2', COUTURE = '#2f6e22', ROSE = '#f3a3a3';

/* ------------------------------------------------------------------ corps */
function geometrieCorps() {
  const g = new THREE.SphereGeometry(1, 128, 96);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // corps rond et dodu, un peu plus large que long, aplati dessous
    let x = v.x * 1.14, y = v.y * .88, z = v.z * 1.04;
    if (y < -.4) y = -.4 + (y + .4) * .8;                 // ventre posé, assise plate
    const avant = Math.max(0, v.z);                           // tête bombée vers l'avant
    y += avant * avant * .08 * (v.y > 0 ? 1 : .2);
    z += Math.max(0, v.y) * avant * .06;
    // joues gonflées
    const joue = Math.exp(-((v.y + .05) ** 2) * 18) * Math.exp(-((Math.abs(v.x) - .62) ** 2) * 10) * avant;
    x += Math.sign(v.x) * joue * .05; z += joue * .03;
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  const col = new Float32Array(p.count * 3), cv = new THREE.Color(), cH = new THREE.Color(VERT), cV = new THREE.Color('#d9efa6'), cD = new THREE.Color('#4a9e33');
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), z = p.getZ(i);
    const ventre = Math.max(THREE.MathUtils.smoothstep(-y + z * .3, .16, .19), THREE.MathUtils.smoothstep(z, .5, .55) * THREE.MathUtils.smoothstep(-y, .14, .17));
    cv.copy(cH).lerp(cD, THREE.MathUtils.smoothstep(-z, .3, 1) * .5).lerp(cV, ventre);
    col.set([cv.r, cv.g, cv.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

// Tube suivant une courbe posée sur la surface (coutures, bouche)
function tube(points, rayon, couleur, segs = 64) {
  const courbe = new THREE.CatmullRomCurve3(points);
  const m = new THREE.Mesh(new THREE.TubeGeometry(courbe, segs, rayon, 8, false), toon(couleur));
  m.raycast = () => {};
  return m;
}
// Point de surface du corps (approx. sur l'ellipsoïde déformé) en lançant un rayon depuis le centre
function surface(corps, dir, decal = 0) {
  const d = dir.clone().normalize();
  const r = new THREE.Raycaster(d.clone().multiplyScalar(6).add(new THREE.Vector3(0, .05, 0)), d.clone().negate(), 0, 12);
  corps.updateMatrixWorld(true);
  const h = r.intersectObject(corps, false)[0];
  return h ? h.point.clone().add(h.face.normal.clone().multiplyScalar(decal)) : dir.clone();
}

/* ------------------------------------------------------------------ œil */
function oeil() {
  const g = new THREE.Group();
  const socle = avecContour(new THREE.Mesh(new THREE.SphereGeometry(.27, 48, 32), peluche(VERT, 1)), .018);
  socle.scale.set(1, .92, .95); g.add(socle);
  const blanc = avecContour(new THREE.Mesh(new THREE.SphereGeometry(.21, 48, 32), toon('#fbfbf4')), .014);
  blanc.position.set(0, .05, .1); blanc.scale.set(1, 1, .8); g.add(blanc);
  const pupille = new THREE.Mesh(new THREE.SphereGeometry(.105, 32, 24), toon('#141414'));
  pupille.position.set(0, .06, .245); pupille.scale.set(1, 1.08, .35); g.add(pupille);
  const reflet = new THREE.Mesh(new THREE.SphereGeometry(.032, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  reflet.position.set(.035, .1, .275); g.add(reflet);
  const reflet2 = new THREE.Mesh(new THREE.SphereGeometry(.015, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  reflet2.position.set(-.04, .02, .28); g.add(reflet2);
  // paupière (clignement)
  const paupiere = new THREE.Mesh(new THREE.SphereGeometry(.222, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), peluche(VERT, 1));
  paupiere.position.set(0, .05, .1); paupiere.scale.set(1.02, 0.001, .85); paupiere.rotation.x = -.15; g.add(paupiere);
  g.userData = { pupille, reflet, reflet2, paupiere };
  [socle, blanc, pupille, reflet, reflet2, paupiere].forEach(m => m.raycast = () => {});
  return g;
}

/* ------------------------------------------------------------------ membres */
function capsule(r, l, mat) {
  const m = avecContour(new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 12, 24), mat), .018);
  m.castShadow = true; return m;
}
function pied(mat, avant) {
  const g = new THREE.Group();
  const paume = avecContour(new THREE.Mesh(new THREE.SphereGeometry(.17, 32, 20), mat), .016);
  paume.scale.set(1.15, .42, 1.25); g.add(paume);
  const doigts = avant ? [-.5, 0, .5] : [-.55, -.18, .18, .55];
  doigts.forEach(a => {
    const d = avecContour(new THREE.Mesh(new THREE.SphereGeometry(.075, 20, 14), mat), .014);
    d.scale.set(.85, .55, 1.6);
    d.position.set(Math.sin(a) * .21, -.01, Math.cos(a) * .22 + .05); d.rotation.y = a;
    g.add(d);
    const bout = avecContour(new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 10), mat), .012);
    bout.position.set(Math.sin(a) * .33, -.01, Math.cos(a) * .34 + .05); g.add(bout);
  });
  return g;
}
// Une patte : hanche (pivot) > cuisse > genou (pivot) > jambe > cheville > pied
function patte(cote, avant) {
  const mat = peluche(VERT, 1.5);
  const hanche = new THREE.Group(); hanche.name = 'hanche';
  const L1 = avant ? .28 : .36, L2 = avant ? .26 : .4, R = avant ? .11 : .15;
  const cuisse = capsule(R, L1, mat); cuisse.rotation.z = Math.PI / 2; cuisse.position.x = cote * (L1 / 2 + R * .4);
  hanche.add(cuisse);
  const genou = new THREE.Group(); genou.name = 'genou'; genou.position.x = cote * (L1 + R * .5); hanche.add(genou);
  const articulation = avecContour(new THREE.Mesh(new THREE.SphereGeometry(R * 1.02, 24, 16), mat), .016); genou.add(articulation);
  const jambe = capsule(R * .82, L2, mat); jambe.position.z = (L2 / 2 + R * .3); jambe.rotation.x = Math.PI / 2; genou.add(jambe);
  const cheville = new THREE.Group(); cheville.position.z = L2 + R * .55; genou.add(cheville);
  const p = pied(mat, avant); p.position.set(0, -R * .5, .08); p.scale.setScalar(avant ? .9 : 1.15); cheville.add(p);
  hanche.userData = { cote, avant, genou, cheville, repos: null };
  hanche.traverse(o => { if (o.isMesh && o.name !== 'contour') o.userData.membre = hanche; });
  return hanche;
}

/* ------------------------------------------------------------------ épingle */
export function epingle() {
  const g = new THREE.Group();
  const tige = new THREE.Mesh(new THREE.CylinderGeometry(.012, .006, .7, 12), new THREE.MeshStandardMaterial({ color: '#d9dde2', metalness: .95, roughness: .2 }));
  tige.position.y = .35; g.add(tige);
  const tete = avecContour(new THREE.Mesh(new THREE.SphereGeometry(.07, 24, 16), toon('#d23a2c')), .012);
  tete.position.y = .72; g.add(tete);
  return g;
}

/* ------------------------------------------------------------------ orientation par directions (repère monde) */
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _qp = new THREE.Quaternion(), _H = new THREE.Vector3(0, 1, 0);
function orienter(obj, axe, dir, signe = 1) {
  const d = dir.clone().normalize().multiplyScalar(signe);
  let x, y, z;
  if (axe === 'x') { x = d; z = new THREE.Vector3().crossVectors(x, _H).normalize(); if (z.lengthSq() < 1e-4) z.set(0, 0, 1); y = new THREE.Vector3().crossVectors(z, x); }
  else { z = d; x = new THREE.Vector3().crossVectors(_H, z).normalize(); if (x.lengthSq() < 1e-4) x.set(1, 0, 0); y = new THREE.Vector3().crossVectors(z, x); }
  _m.makeBasis(x, y, z); _q.setFromRotationMatrix(_m);
  obj.parent.updateMatrixWorld(true); obj.parent.getWorldQuaternion(_qp);
  obj.quaternion.copy(_qp.invert().multiply(_q)); obj.updateMatrixWorld(true);
}
function poserPatte(m, cuisse, jambe, pied) {
  const { cote, genou, cheville } = m.userData;
  orienter(m, 'x', cuisse, cote); orienter(genou, 'z', jambe); orienter(cheville, 'z', pied);
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ------------------------------------------------------------------ assemblage */
export function creerGrenouille() {
  const racine = new THREE.Group(); racine.name = 'grenouille';
  const pivot = new THREE.Group(); racine.add(pivot);           // sert aux poses (sur le dos)
  const souple = new THREE.Group(); pivot.add(souple);          // respiration / rebond

  // corps
  const geo = geometrieCorps();
  const base = Float32Array.from(geo.attributes.position.array);
  const nBase = Float32Array.from(geo.attributes.normal.array);
  const matCorps = peluche('#ffffff', 4); matCorps.vertexColors = true;
  const corps = new THREE.Mesh(geo, matCorps);
  corps.name = 'corps'; corps.castShadow = true;
  avecContour(corps, .026);
  souple.add(corps);

  // yeux
  const yeux = [-1, 1].map(s => {
    const o = oeil(); o.position.copy(surface(corps, new THREE.Vector3(s * .42, .82, .42))); o.position.y -= .06;
    o.rotation.set(-.25, s * .32, s * -.12); souple.add(o); return o;
  });

  // bouche : large sourire cousu
  const bouche = [];
  for (let i = 0; i <= 24; i++) { const a = -1 + i / 12; bouche.push(surface(corps, new THREE.Vector3(a * .78, -.02 - Math.cos(a * 1.2) * .07, 1), .006)); }
  souple.add(tube(bouche, .022, '#1e3d16', 80));
  // narines
  [-1, 1].forEach(s => { const n = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 8), toon('#1e3d16')); n.position.copy(surface(corps, new THREE.Vector3(s * .17, .28, 1), .004)); n.scale.set(1, .7, .5); n.raycast = () => {}; souple.add(n); });
  // joues roses
  [-1, 1].forEach(s => { const j = new THREE.Mesh(new THREE.CircleGeometry(.09, 32), new THREE.MeshBasicMaterial({ color: '#f28b82', transparent: true, opacity: .85, depthWrite: false })); j.scale.set(1.25, .8, 1); const pt = surface(corps, new THREE.Vector3(s * .72, .08, .72), .008); j.position.copy(pt); j.lookAt(pt.clone().multiplyScalar(2)); j.raycast = () => {}; souple.add(j); });
  // couture du flanc + points de couture
  const couture = [];
  for (let i = 0; i <= 64; i++) { const a = -Math.PI * .92 + i / 64 * Math.PI * 1.84; couture.push(surface(corps, new THREE.Vector3(Math.sin(a), -.18, Math.cos(a) * -1), .004)); }
  souple.add(tube(couture, .012, COUTURE, 128));
  for (let i = 2; i < 63; i += 3) {
    const p = couture[i], q = couture[i + 1], dir = q.clone().sub(p).normalize();
    const point = new THREE.Mesh(new THREE.CapsuleGeometry(.009, .05, 4, 8), toon('#f4efe0'));
    point.position.copy(p); point.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(-dir.z, .35, dir.x).normalize());
    point.raycast = () => {}; souple.add(point);
  }
  // pattes (pivots posés sur la surface)
  const membres = [];
  const place = (cote, avant) => {
    const h = patte(cote, avant);
    const ancre = avant ? surface(corps, new THREE.Vector3(cote * .8, -.35, .62)) : surface(corps, new THREE.Vector3(cote * .95, -.3, -.42));
    h.position.copy(ancre).multiplyScalar(.9);
    // orientation de repos
    if (avant) h.rotation.set(0, cote * -.9, cote * .35);
    else h.rotation.set(0, cote * .55, cote * .25);
    h.userData.genou.rotation.y = avant ? cote * -.2 : cote * 1.9;
    h.userData.genou.rotation.x = avant ? .55 : .15;
    h.userData.cheville.rotation.set(avant ? -.3 : -.1, avant ? 0 : cote * -1.3, 0);
    souple.add(h); membres.push(h);
    h.userData.ancreRepos = h.position.clone();
    h.userData.ancreDos = surface(corps, V(cote * 1, .02, avant ? .5 : -.45)).multiplyScalar(.93);
    if (!avant) { racine.updateMatrixWorld(true); poserPatte(h, V(cote * .5, -.15, .85), V(cote * .3, -.2, -1), V(cote * .55, -.05, .85)); }
    h.userData.repos = { h: h.quaternion.clone(), g: h.userData.genou.quaternion.clone(), c: h.userData.cheville.quaternion.clone() };
  };
  place(-1, true); place(1, true); place(-1, false); place(1, false);

  /* ---------------- corps souple : enfoncement + rebond */
  const pos = geo.attributes.position;
  const ressort = { point: new THREE.Vector3(), force: 0, vitesse: 0, cible: 0 };
  function presser(pointMonde) {
    corps.worldToLocal(ressort.point.copy(pointMonde)); ressort.cible = .22;
  }
  function relacher() { ressort.cible = 0; }

  /* ---------------- animation */
  let clin = 2 + Math.random() * 3;
  function maj(dt, t) {
    // ressort amorti (rebond de peluche)
    const k = 120, amort = 9;
    ressort.vitesse += ((ressort.cible - ressort.force) * k - ressort.vitesse * amort) * dt;
    ressort.force += ressort.vitesse * dt;
    if (Math.abs(ressort.force) > .0005 || ressort.cible) {
      const P = ressort.point, s2 = .32;
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3], by = base[i * 3 + 1], bz = base[i * 3 + 2];
        const d2 = (bx - P.x) ** 2 + (by - P.y) ** 2 + (bz - P.z) ** 2;
        const f = ressort.force * Math.exp(-d2 / s2);
        pos.setXYZ(i, bx - nBase[i * 3] * f, by - nBase[i * 3 + 1] * f, bz - nBase[i * 3 + 2] * f);
      }
      pos.needsUpdate = true; geo.computeVertexNormals();
    } else if (ressort.force !== 0) { pos.array.set(base); pos.needsUpdate = true; geo.computeVertexNormals(); ressort.force = 0; }
    // respiration et léger tassement au rebond
    const r = Math.sin(t * 2.1) * .012;
    souple.scale.set(1 + r + ressort.force * .15, 1 - r * .8 - ressort.force * .25, 1 + r);
    // clignement
    clin -= dt;
    const fermeture = clin < 0 ? Math.max(0, 1 - Math.abs(clin + .09) / .09) : 0;
    if (clin < -.18) clin = 2.5 + Math.random() * 3.5;
    yeux.forEach(o => { o.userData.paupiere.scale.y = .001 + fermeture * 1.05; });
    // les pupilles suivent doucement le regard
    membres.forEach(m => { if (m.userData.retour) { m.rotation.x += (m.userData.repos.h.x - m.rotation.x) * dt * 2; } });
  }
  function regarder(dx, dy) {
    yeux.forEach(o => { const u = o.userData; u.pupille.position.x = dx * .06; u.pupille.position.y = .06 + dy * .05; u.reflet.position.x = .035 + dx * .06; u.reflet.position.y = .1 + dy * .05; u.reflet2.position.x = -.04 + dx * .06; });
  }

  /* ---------------- poses */
  const epingles = new THREE.Group(); racine.add(epingles); epingles.visible = false;
  function poser(mode) {
    pivot.rotation.set(0, 0, 0); pivot.position.y = 0;
    membres.forEach(m => { m.position.copy(m.userData.ancreRepos); m.quaternion.copy(m.userData.repos.h); m.userData.genou.quaternion.copy(m.userData.repos.g); m.userData.cheville.quaternion.copy(m.userData.repos.c); });
    epingles.visible = false;
    if (mode !== 'dos') return;
    // sur le dos : ventre vers le ciel, tête vers le haut du plateau
    pivot.rotation.x = Math.PI;
    racine.updateMatrixWorld(true);
    const boite = new THREE.Box3().setFromObject(corps); pivot.position.y = -.3 - boite.min.y;
    racine.updateMatrixWorld(true);
    membres.forEach(m => {
      const { cote, avant } = m.userData;
      // ancre sur le flanc, à mi-hauteur
      m.position.copy(m.userData.ancreDos); m.updateMatrixWorld(true);
      if (avant) poserPatte(m, V(cote * .85, -.45, -.35), V(cote * .45, -.35, -.85), V(cote * .4, 0, -.9));
      else poserPatte(m, V(cote * .8, -.5, .4), V(cote * .4, -.25, .95), V(cote * .35, 0, .95));
    });
    racine.updateMatrixWorld(true);
    epingles.clear();
    membres.forEach(m => {
      const pt = new THREE.Vector3(); m.userData.cheville.getWorldPosition(pt); racine.worldToLocal(pt);
      const e = epingle(); e.position.set(pt.x, -.36, pt.z); e.rotation.z = m.userData.cote * -.14; e.rotation.x = m.userData.avant ? .14 : -.14; epingles.add(e);
    });
    epingles.visible = true;
  }

  return { racine, pivot, corps, membres, yeux, maj, presser, relacher, regarder, poser };
}
