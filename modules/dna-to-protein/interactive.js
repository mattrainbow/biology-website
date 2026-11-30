/* DNA to protein: a 3D teaching model built with three.js (loaded before this file). */
IX.define('dna-to-protein', function (root) {
  root.innerHTML = "<div class=\"dna\"><header class=\"top\">\n  <div class=\"tools\">\n    <button class=\"pill\" id=\"dna-stack\" type=\"button\" aria-pressed=\"true\">Bases: stacked<\/button>\n    <button class=\"pill\" id=\"dna-homeBtn\" type=\"button\">Title page<\/button>\n    <button class=\"pill\" id=\"dna-spin\" type=\"button\" aria-pressed=\"true\">Auto-rotate<\/button>\n    <button class=\"pill\" id=\"dna-scaleBtn\" type=\"button\" aria-pressed=\"false\" aria-controls=\"dna-scaleCard\">Codon vs. amino acid size<\/button>\n  <\/div>\n<\/header>\n\n<div class=\"stage\" id=\"dna-stage\">\n  <canvas id=\"dna-c\" role=\"img\" aria-label=\"Interactive 3D model of DNA being copied into RNA and built into a protein. Drag to rotate.\"><\/canvas>\n  <div class=\"hint\">Drag or use the arrow buttons to rotate \u00b7 pinch or Ctrl/\u2318 + scroll to zoom \u00b7 Auto-rotate turns it on its own<\/div>\n  <div class=\"legend\" aria-label=\"Base colours\">\n    <span class=\"lg\"><i class=\"tile b-A\">A<\/i><em>Adenine \u00b7 large, pointed<\/em><\/span>\n    <span class=\"lg\"><i class=\"tile b-G\">G<\/i><em>Guanine \u00b7 large, flat<\/em><\/span>\n    <span class=\"lg\"><i class=\"tile b-T\">T<\/i><em>Thymine \u00b7 small, notched<\/em><\/span>\n    <span class=\"lg\"><i class=\"tile b-U\">U<\/i><em>Uracil (RNA) \u00b7 small, notched<\/em><\/span>\n    <span class=\"lg\"><i class=\"tile b-C\">C<\/i><em>Cytosine \u00b7 small, flat<\/em><\/span>\n    <span class=\"lg\">Sugar pyramids: base at 5&prime;, point at 3&prime; &middot; gray = deoxyribose (DNA), <span style=\"color:#ff8a12\">orange = ribose (RNA)<\/span> &middot; dark gray spheres are phosphates<\/span>\n    <span class=\"lg\"><i class=\"dot\" style=\"background:#565a63\"><\/i>C<i class=\"dot\" style=\"background:#ff2a2a\"><\/i>O<i class=\"dot\" style=\"background:#2f6bff\"><\/i>N<i class=\"dot\" style=\"background:#ffd90f\"><\/i>S<i class=\"dot\" style=\"background:#ffffff\"><\/i>H atoms<\/span>\n  <\/div>\n  <div class=\"pad\" role=\"group\" aria-label=\"Rotate and zoom the model\">\n    <button type=\"button\" class=\"pb\" data-k=\"in\" aria-label=\"Zoom in\">+<\/button>\n    <button type=\"button\" class=\"pb\" data-k=\"up\" aria-label=\"Rotate up\">&#9650;<\/button>\n    <button type=\"button\" class=\"pb\" data-k=\"out\" aria-label=\"Zoom out\">&minus;<\/button>\n    <button type=\"button\" class=\"pb\" data-k=\"left\" aria-label=\"Rotate left\">&#9664;<\/button>\n    <button type=\"button\" class=\"pb\" data-k=\"reset\" aria-label=\"Reset the view\">&#10226;<\/button>\n    <button type=\"button\" class=\"pb\" data-k=\"right\" aria-label=\"Rotate right\">&#9654;<\/button>\n    <span><\/span>\n    <button type=\"button\" class=\"pb\" data-k=\"down\" aria-label=\"Rotate down\">&#9660;<\/button>\n    <span><\/span>\n  <\/div>\n  <div class=\"phase\" id=\"dna-phase\" aria-hidden=\"true\"><b class=\"pt\" id=\"dna-phT\"><\/b><span class=\"ps\" id=\"dna-phS\"><\/span><\/div>\n  <div class=\"teach\" id=\"dna-teach\"><b class=\"tt\">A TEACHING MODEL:<\/b> <span class=\"ln\">Be aware that, for the sake of clarity,<\/span> <span class=\"ln\">the nucleotides in the DNA and RNA<\/span> <span class=\"ln\">are highly stylized rather than<\/span> <span class=\"ln\">showing the actual atoms,<\/span> <span class=\"ln\">the timing of events is distorted,<\/span> <span class=\"ln\">and real living cells only open up<\/span> <span class=\"ln\">about 8 base-pairs of the double helix<\/span> <span class=\"ln\">at any given moment<\/span> <span class=\"ln\">when transcribing the messenger RNA.<\/span><\/div>\n  <div class=\"rnote\" id=\"dna-rnote\"><span class=\"ln\">RNA contains the sugar <b class=\"rib\">ribose<\/b><svg class=\"pyr\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><polygon points=\"8,1 1,14 9,14\" fill=\"#ff8a12\"/><polygon points=\"8,1 9,14 15,12\" fill=\"#c25f00\"/><\/svg><\/span> <span class=\"ln\">whereas DNA contains the sugar <b class=\"deo\">deoxyribose<\/b><svg class=\"pyr\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><polygon points=\"8,1 1,14 9,14\" fill=\"#e4e8ef\"/><polygon points=\"8,1 9,14 15,12\" fill=\"#a3aab6\"/><\/svg><\/span> <span class=\"ln\">which contains one less oxygen atom than ribose,<\/span> <span class=\"ln\">a change that makes the DNA double helix<\/span> <span class=\"ln\">more stable than RNA.<\/span><\/div>\n  <section class=\"scale\" id=\"dna-scaleCard\" role=\"dialog\" aria-label=\"True-scale comparison\" hidden>\n    <button class=\"x\" id=\"dna-scaleX\" type=\"button\" aria-label=\"Close\">&times;<\/button>\n    <h3>Does the messenger RNA have to be the same length as the protein it is building? No!<\/h3>\n    <svg viewBox=\"0 0 400 150\" role=\"img\" aria-label=\"Bars drawn to scale: an amino acid residue is 0.37 nanometers, a stacked codon 0.84, a stretched codon 1.8\">\n      <text x=\"10\" y=\"16\" class=\"st\">One amino acid in a stretched-out protein<\/text>\n      <rect x=\"10\" y=\"22\" width=\"37\" height=\"14\" rx=\"2\" class=\"bar-aa\"/>\n      <text x=\"56\" y=\"34\" class=\"sv\">about 0.37 nm<\/text>\n      <text x=\"10\" y=\"64\" class=\"st\">One codon, stacked as a three-base-pair mini-helix<\/text>\n      <rect x=\"10\" y=\"70\" width=\"28\" height=\"14\" rx=\"2\" class=\"bar-nt\"/><rect x=\"38\" y=\"70\" width=\"28\" height=\"14\" rx=\"2\" class=\"bar-nt\"/><rect x=\"66\" y=\"70\" width=\"28\" height=\"14\" rx=\"2\" class=\"bar-nt\"/>\n      <text x=\"103\" y=\"82\" class=\"sv\">about 0.84 nm<\/text>\n      <text x=\"10\" y=\"112\" class=\"st\">One codon, stretched out along the mRNA<\/text>\n      <rect x=\"10\" y=\"118\" width=\"60\" height=\"14\" rx=\"2\" class=\"bar-nt\"/><rect x=\"70\" y=\"118\" width=\"60\" height=\"14\" rx=\"2\" class=\"bar-nt\"/><rect x=\"130\" y=\"118\" width=\"60\" height=\"14\" rx=\"2\" class=\"bar-nt\"/>\n      <text x=\"199\" y=\"130\" class=\"sv\">about 1.8 nm<\/text>\n      <line x1=\"290\" y1=\"140\" x2=\"390\" y2=\"140\" class=\"ln1\"/><line x1=\"290\" y1=\"136\" x2=\"290\" y2=\"144\" class=\"ln1\"/><line x1=\"390\" y1=\"136\" x2=\"390\" y2=\"144\" class=\"ln1\"/>\n      <text x=\"340\" y=\"132\" text-anchor=\"middle\" class=\"sv\">1 nm<\/text>\n    <\/svg>\n    <p>Even tightly stacked, a codon is about 2.3 times longer than one amino acid; fully stretched, it is about 5 times longer.<\/p>\n    <p>That does not matter. The mRNA and the growing protein never lie alongside each other. Each tRNA, an L about 7&ndash;8 nm long, links the codon in the decoding center to the amino acid at the peptidyl transferase center, and each cycle adds one residue at the same spot while the mRNA moves exactly three nucleotides. The two chains never have to stay length-matched.<\/p>\n    <p>In this animation the amino acids are drawn several times larger than true scale, relative to the nucleotides, so that their atoms can be seen. That is why the protein appears to match the codon spacing.<\/p>\n    <p class=\"fine\">Approximate values: residue 0.34&ndash;0.40 nm; stacked A-form rise 0.28 nm per base pair; stretched single-stranded RNA roughly 0.55&ndash;0.65 nm per nucleotide.<\/p>\n  <\/section>\n  <div class=\"intro\" id=\"dna-intro\" role=\"dialog\" aria-label=\"Introduction\">\n    <div class=\"intro-in\">\n      <span class=\"kick\">The Central Dogma of Molecular Biology<\/span>\n      <h2>From DNA to Protein<\/h2>\n      <p class=\"flow\">DNA makes RNA makes Protein<\/p>\n      <p class=\"tm\">A Teaching Model<\/p>\n      <p class=\"sub\"><span class=\"ln\">Watch one short gene unwind,<\/span> <span class=\"ln\">get copied into messenger RNA,<\/span> <span class=\"ln\">and be read by a ribosome<\/span> <span class=\"ln\">that builds a ten-amino-acid protein,<\/span> <span class=\"ln\">which then folds into an alpha helix.<\/span><\/p>\n      <p class=\"by\"><span class=\"ln\">Created and directed by<\/span> <span class=\"ln\"><b>Matthew James Rainbow, Ph.D.<\/b><\/span> <span class=\"ln desc\">Professor of General and Molecular Cell Biology and Biochemistry<\/span> <span class=\"ln desc\">Antelope Valley College &middot; Lancaster, California, USA<\/span> <span class=\"ln gap\">Built with Claude, an AI assistant made by Anthropic,<\/span> <span class=\"ln\">which wrote the code to his specifications.<\/span><\/p>\n      <button class=\"go\" id=\"dna-introGo\" type=\"button\">Begin<\/button>\n    <\/div>\n  <\/div>\n  <div class=\"caps\">\n    <p class=\"cap cap-flat\" id=\"dna-capFlat\" aria-hidden=\"true\">Now the base-pairs are being shown at right-angles to their true orientation so you can see more clearly why A and T base-pair together and why G and C base-pair together.<\/p>\n    <p class=\"cap cap-stack\" id=\"dna-capStack\" aria-hidden=\"true\">Now the base-pairs are being shown &ldquo;stacked&rdquo; on top of each other the way they really are in a DNA Double Helix.<\/p>\n  <\/div>\n<\/div>\n\n<section class=\"panel\" aria-label=\"Walkthrough\">\n  <ol class=\"steps\" id=\"dna-steps\"><\/ol>\n  <div class=\"body\">\n    <div class=\"copy\" aria-live=\"polite\">\n      <p class=\"where\" id=\"dna-where\"><\/p>\n      <h2 id=\"dna-title\"><\/h2>\n      <p class=\"txt\" id=\"dna-text\"><\/p>\n    <\/div>\n    <div class=\"nav\">\n      <button class=\"link\" id=\"dna-replay\" type=\"button\">Replay step<\/button>\n      <button class=\"btn primary\" id=\"dna-playBtn\" type=\"button\" aria-pressed=\"false\">Play all<\/button>\n      <button class=\"btn\" id=\"dna-stopBtn\" type=\"button\" aria-pressed=\"false\">Stop<\/button>\n      <button class=\"btn\" id=\"dna-back\" type=\"button\">Back<\/button>\n      <button class=\"btn primary\" id=\"dna-next\" type=\"button\">Next<\/button>\n    <\/div>\n  <\/div>\n  <div class=\"readout\">\n    <div class=\"ro-head\"><span>mRNA codons<\/span><span id=\"dna-status\"><\/span><\/div>\n    <div class=\"strip\" id=\"dna-strip\" role=\"list\" aria-label=\"mRNA codons and the amino acids they call for\"><\/div>\n  <\/div>\n<\/section><\/div>";

  'use strict';

  /* ---------- boot ---------- */
  var run = null;
  function poke() { dirty = true; if (run) run.request(); }
  var stageEl = document.getElementById('dna-stage');
  var canvas = document.getElementById('dna-c');
  function fail(msg) {
    var d = document.createElement('div');
    d.className = 'fail';
    d.textContent = msg;
    stageEl.appendChild(d);
  }
  if (!window.THREE) { fail('The 3D library did not load. Check your connection and reload the page.'); return; }
  var T = window.THREE;
  var renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'default' });
  } catch (err) {
    fail('WebGL is not available in this browser, so the 3D view cannot start.');
    return;
  }
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------- small helpers ---------- */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function E(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function sub(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ---------- biology data ---------- */
  var N = 41, SP = 0.36, R = 0.6, GAP = 0.9, TWIST = 0.6, STK = 0.52, WV = 6;
  var OFF = 4;                                   /* four non-coding nucleotides at the 5' end of the mRNA */
  var NCOD = 11, NAA = 10, YF = -5.2;            /* ten sense codons plus the UAA stop codon */
  /* 4 non-coding | AUG Met | UUC Phe | AGC Ser | CGU Arg | GCC Ala | UGC Cys | GUG Val | UAC Tyr | AAG Lys | GAG Glu | UAA stop | 4 non-coding */
  var CODING = 'CGAC' + 'ATG' + 'TTC' + 'AGC' + 'CGT' + 'GCC' + 'TGC' + 'GTG' + 'TAC' + 'AAG' + 'GAG' + 'TAA' + 'GATC';
  var COMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
  var RCOMP = { A: 'U', U: 'A', G: 'C', C: 'G' };
  var MRNA = CODING.replace(/T/g, 'U');
  var CODONS = [];
  for (var ci = 0; ci < NCOD; ci++) CODONS.push(MRNA.substr(OFF + ci * 3, 3));
  var AA = {
    AUG: ['Met', 'Methionine'], UUC: ['Phe', 'Phenylalanine'], AGC: ['Ser', 'Serine'], CGU: ['Arg', 'Arginine'],
    GCC: ['Ala', 'Alanine'], GAG: ['Glu', 'Glutamate'], GUG: ['Val', 'Valine'], UAC: ['Tyr', 'Tyrosine'],
    AAG: ['Lys', 'Lysine'], UGC: ['Cys', 'Cysteine'], UAA: ['Stop', 'Stop codon']
  };
  var AA_COL = ['#ef476f', '#f78c6b', '#f2c14e', '#a8d46f', '#2fc99a', '#1b9aaa', '#4ea8de', '#7b8cff', '#a678de', '#d36fd0', '#ff7aa8'];
  function xOf(i) { return (i - (N - 1) / 2) * SP; }
  function cx(c) { return xOf(OFF + 3 * c + 1); }   /* middle nucleotide of codon c */

  var STEPS = [
    { name: 'Helix', where: 'In the nucleus', title: 'DNA is a double helix',
      text: 'Two strands twist around each other. Each rung is a pair of bases, and the order of the bases is the code. The large bases (A and G, the purines) always pair with the small ones (T and C, the pyrimidines): A with T, G with C. A fits its point into T\'s notch, while G and C meet flat. Each strand is a chain of sugars (the gray pyramids are deoxyribose) joined by phosphates (the dark gray spheres). On every sugar the flat base faces the 5′ end and the point faces the 3′ end, so the two strands run in opposite directions (antiparallel). Drag to turn it around.' },
    { name: 'Unwind', where: 'In the nucleus', title: 'The helix unwinds',
      text: 'To read a gene, the cell first loosens the twist. Enzymes called topoisomerases relieve the strain so the two strands can lie flat and come apart.' },
    { name: 'Unzip', where: 'In the nucleus', title: 'Helicase unzips the strands',
      text: 'A helicase enzyme (the ring) travels along the DNA and breaks the bonds between paired bases. In a real cell only a short stretch opens at a time. Here the whole gene opens so you can see every base.' },
    { name: 'Transcribe', where: 'In the nucleus', title: 'RNA polymerase builds the mRNA',
      text: 'RNA polymerase slides along the template strand and assembles a matching RNA copy, one nucleotide at a time. RNA uses U (uracil) in place of T, so an A on the template pairs with a U. The RNA grows from its 5′ end to its 3′ end, antiparallel to the template, so it reads the same as the coding strand. Its sugars are ribose, shown as bright orange pyramids so the RNA stands out from the gray deoxyribose of the DNA.' },
    { name: 'Release', where: 'Leaving the nucleus', title: 'The mRNA leaves and the DNA closes',
      text: 'The finished messenger RNA (mRNA) peels off and heads out of the nucleus. Behind it the DNA zips shut and winds back into its helix, unchanged.' },
    { name: 'Translate', where: 'In the cytoplasm', title: 'The ribosome reads the codons',
      text: 'The ribosome reads the mRNA one codon at a time. The AUG start codon always codes for methionine, so every protein begins with Met. There are three tRNA sites: A (aminoacyl, where a new charged tRNA enters), P (peptidyl, holding the growing chain) and E (exit). EF-Tu brings each charged tRNA in on GTP. The ribosome then forms the peptide bond, releasing a water molecule, and EF-G uses GTP to ratchet it forward one codon, moving the tRNAs from A to P to E. At the UAA stop codon a release factor enters the A site, the chain is freed and the ribosome falls apart. Amino acids are drawn with every atom: carbon dark gray, oxygen red, nitrogen blue, sulfur yellow, hydrogen small white half-spheres.' },

    { name: 'Fold', where: 'In the cytoplasm', title: 'The chain folds into an alpha helix',
      text: 'At the stop codon the chain is released: Met, Phe, Ser, Arg, Ala, Cys, Val, Tyr, Lys, Glu. The yellow sulfur atom at one end belongs to methionine, which begins every protein. The chain\u2019s backbone coils into a right-handed alpha helix. Each backbone C=O accepts a hydrogen bond (the soft yellow clouds) from the N\u2013H four residues further along, and every side chain points outward from the helix core.' }
  ];

  var NB = '\u2011';   /* non-breaking hyphen keeps EF-Tu and EF-G in one piece */
  var PT = [
    ['1 \u00b7 DNA is a double helix'],
    ['2 \u00b7 The helix unwinds'],
    ['3 \u00b7 Helicase unzips', 'the strands'],
    ['4 \u00b7 RNA polymerase', 'builds the mRNA'],
    ['5 \u00b7 The mRNA leaves', 'and the DNA closes'],
    ['6 \u00b7 The ribosome', 'reads the codons'],
    ['7 \u00b7 The chain folds', '(in this particular example,', 'into an alpha helix).']
  ];
  var PHASE = [
    ['Two antiparallel strands;', 'A pairs with T, G pairs with C,', 'and the base order is the code.'],
    ['Topoisomerases relieve the strain,', 'so the two strands can lie flat.'],
    ['Helicase breaks the bonds', 'between paired bases,', 'and opens the gene.'],
    ['RNA Polymerase reads the Anti-sense strand', 'to build the messenger RNA', 'in the process called \u201cTranscription.\u201d'],
    ['The finished mRNA', 'leaves the nucleus,', 'while the DNA zips shut, unchanged.'],
    ['AUG always codes for methionine,', 'so every protein begins with Met.', 'EF' + NB + 'Tu delivers each tRNA,', 'the peptide bond forms,', 'EF' + NB + 'G ratchets the ribosome,', 'and a release factor', 'ends the chain.'],
    ['Main-chain hydrogen bonding', 'between the backbone C=O (carbonyl) groups', 'and the NH (amide) groups', 'of amino acids five amino acids', 'further along the chain', 'coil the polypeptide chain', 'into a right-handed alpha helix.']
  ];
  function lines(el, arr) {
    el.textContent = '';
    arr.forEach(function (t) { var d = document.createElement('span'); d.className = 'ln'; d.textContent = t; el.appendChild(d); });
  }


  /* ---------- scene ---------- */
  renderer.setClearColor(0x000000, 0);
  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(38, 1, 0.1, 200);
  var rig = new T.Group();
  rig.rotation.order = 'YXZ';
  scene.add(rig);
  var content = new T.Group();
  rig.add(content);
  scene.add(new T.HemisphereLight(0xffffff, 0x8896b8, 0.9));
  var key = new T.DirectionalLight(0xffffff, 0.9); key.position.set(4, 6, 8); scene.add(key);
  var rim = new T.DirectionalLight(0xa9b8ff, 0.35); rim.position.set(-6, -3, -5); scene.add(rim);

  var sphG = new T.SphereGeometry(1, 14, 10);
  var cylG = new T.CylinderGeometry(1, 1, 1, 8, 1, false);
  var mat = new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, metalness: 0.05 });

  var S = { bbA: 0, bbB: N, rbb: 2 * N, aa: 3 * N };
  var NS = 3 * N + NAA;
  var C = { lnkA: 0, lnkB: N - 1, rlnk: 2 * (N - 1), alnk: 3 * (N - 1) };
  var NC = C.alnk + (NAA - 1);

  var spheres = new T.InstancedMesh(sphG, mat, NS);
  var cyl = new T.InstancedMesh(cylG, mat, NC);
  spheres.frustumCulled = false; cyl.frustumCulled = false;
  spheres.instanceMatrix.setUsage(T.DynamicDrawUsage);
  cyl.instanceMatrix.setUsage(T.DynamicDrawUsage);
  /* the old sugar spheres, links and amino acid beads are gone: cyl and spheres are no longer added to the scene */

  var BC = {
    A: new T.Color('#f2b134'), T: new T.Color('#3a9bdc'), G: new T.Color('#4cb872'),
    C: new T.Color('#e2527f'), U: new T.Color('#9a74e0')
  };
  var COL_DNA = new T.Color('#8da2c9'), COL_RNA = new T.Color('#ff8f66'), COL_AAL = new T.Color('#9aa3c0');
  var i;

  /* Base plates. Purines (A, G) are long, pyrimidines (T, U, C) short, and all share one width.
     Lengths in each pair add up to the same rung, so A fits a point into T's notch and G meets C flat.
     yc is where the letter sits along the plate. */
  var HC = 0.14;
  var SPEC = {
    A: { L: 0.80, w: 0.30, th: 0.093, yc: 0.40 },
    G: { L: 0.68, w: 0.30, th: 0.093, yc: 0.40 },
    T: { L: 0.48, w: 0.30, th: 0.093, yc: 0.22 },
    C: { L: 0.46, w: 0.30, th: 0.093, yc: 0.28 }      /* th is the flat-mode thickness (2/3 of the old 0.14); stacked plates grow to 1.7x that */
  };
  SPEC.U = SPEC.T;
  var GEO_OF = { A: 'A', G: 'G', T: 'T', U: 'T', C: 'C' };
  function plate(type) {
    var L = SPEC[type].L, shp = new T.Shape(), tip;
    if (type === 'A') tip = [[0.5, L - HC], [0, L], [-0.5, L - HC]];        /* chevron pointing out */
    else if (type === 'T') tip = [[0.5, L], [0, L - HC], [-0.5, L]];        /* chevron notch pointing in */
    else tip = [[0.5, L], [-0.5, L]];                                        /* flat end */
    var pts = [[-0.18, 0], [0.18, 0], [0.5, 0.1]].concat(tip, [[-0.5, 0.1]]);
    shp.moveTo(pts[0][0], pts[0][1]);
    for (var q = 1; q < pts.length; q++) shp.lineTo(pts[q][0], pts[q][1]);
    shp.closePath();
    var g = new T.ExtrudeGeometry(shp, { depth: 1, bevelEnabled: false });
    g.translate(0, 0, -0.5);
    return g;
  }
  var geos = { A: plate('A'), G: plate('G'), T: plate('T'), C: plate('C') };
  var cnt = { A: 0, G: 0, T: 0, C: 0 };
  var dcnt = { A: 0, G: 0, T: 0, C: 0, U: 0 };
  function slot(letter) {
    var g = GEO_OF[letter], d = dcnt[letter];
    dcnt[letter] += 2;                       /* two letter faces per base */
    return { g: g, idx: cnt[g]++, sp: SPEC[letter], letter: letter, d: d };
  }
  var slotA = [], slotB = [], slotR = [];
  for (i = 0; i < N; i++) {
    slotA.push(slot(CODING.charAt(i)));
    slotB.push(slot(COMP[CODING.charAt(i)]));
    slotR.push(slot(MRNA.charAt(i)));
  }
  var plates = {};
  ['A', 'G', 'T', 'C'].forEach(function (g) {
    var pm = new T.InstancedMesh(geos[g], mat, cnt[g]);
    pm.frustumCulled = false;
    pm.instanceMatrix.setUsage(T.DynamicDrawUsage);
    content.add(pm);
    plates[g] = pm;
  });

  /* Black capital letters, one on each face of every base. */
  var LS = 0.26;
  function letterTex(ch) {
    var cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    var g2 = cv.getContext('2d');
    g2.clearRect(0, 0, 128, 128);
    g2.fillStyle = '#000';
    g2.font = '700 104px Arial, Helvetica, sans-serif';
    g2.textAlign = 'center'; g2.textBaseline = 'middle';
    g2.fillText(ch, 64, 70);
    var tx = new T.CanvasTexture(cv);
    tx.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    return tx;
  }
  var planeG = new T.PlaneGeometry(1, 1);
  var letterMats = {}, decals = {};
  ['A', 'T', 'G', 'C', 'U'].forEach(function (L) {
    letterMats[L] = new T.MeshBasicMaterial({
      map: letterTex(L), transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    var dm = new T.InstancedMesh(planeG, letterMats[L], dcnt[L]);
    dm.frustumCulled = false;
    dm.instanceMatrix.setUsage(T.DynamicDrawUsage);
    content.add(dm);
    decals[L] = dm;
  });

  for (i = 0; i < N; i++) {
    spheres.setColorAt(S.bbA + i, COL_DNA); spheres.setColorAt(S.bbB + i, COL_DNA);
    spheres.setColorAt(S.rbb + i, COL_RNA);
    plates[slotA[i].g].setColorAt(slotA[i].idx, BC[slotA[i].letter]);
    plates[slotB[i].g].setColorAt(slotB[i].idx, BC[slotB[i].letter]);
    plates[slotR[i].g].setColorAt(slotR[i].idx, BC[slotR[i].letter]);
    if (i < N - 1) {
      cyl.setColorAt(C.lnkA + i, COL_DNA); cyl.setColorAt(C.lnkB + i, COL_DNA); cyl.setColorAt(C.rlnk + i, COL_RNA);
    }
  }
  for (var pk in plates) plates[pk].instanceColor.needsUpdate = true;

  /* Sugars are square pyramids: flat base toward the 5' end, point toward the 3' end.
     Slots 0..N-1 coding strand, N..2N-1 template strand, 2N..3N-1 mRNA. */
  var PR = 0.153, PH = 0.24, PHR = 0.065, LBH = 0.22;   /* each 1.3x the earlier volume: 1.3^(1/3) = 1.091 in every dimension */
  var NP = 3 * (N - 1);                       /* phosphates: N-1 per strand */
  var pyrG = new T.ConeGeometry(1, 1, 4, 1);
  pyrG.rotateY(Math.PI / 4);                  /* flat sides, not corners, face along the axes */
  var pyr = new T.InstancedMesh(pyrG, new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, metalness: 0.05, flatShading: true }), 3 * N);
  var COL_DEOXY = new T.Color('#d8dce4'), COL_RIBO = new T.Color('#ff8a12');   /* ribose is bright orange so RNA stands out from the gray deoxyribose of DNA */
  for (i = 0; i < N; i++) {
    pyr.setColorAt(i, COL_DEOXY); pyr.setColorAt(N + i, COL_DEOXY); pyr.setColorAt(2 * N + i, COL_RIBO);
  }
  pyr.instanceColor.needsUpdate = true;
  var phos = new T.InstancedMesh(sphG, new T.MeshStandardMaterial({ color: 0x515762, roughness: 0.55, metalness: 0.02 }), NP);
  [pyr, phos].forEach(function (mm) {
    mm.frustumCulled = false; mm.instanceMatrix.setUsage(T.DynamicDrawUsage); content.add(mm);
  });

  /* Black labels that always face the viewer and stay upright: R on ribose, dR on deoxyribose, P on phosphate. */
  function labelMat(txt, cw, fs) {
    var cv = document.createElement('canvas');
    cv.width = cw; cv.height = 128;
    var g3 = cv.getContext('2d');
    g3.fillStyle = '#000';
    g3.font = '700 ' + fs + 'px Arial, Helvetica, sans-serif';
    g3.textAlign = 'center'; g3.textBaseline = 'middle';
    g3.fillText(txt, cw / 2, 70);
    var tx = new T.CanvasTexture(cv);
    tx.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    return new T.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false });
  }
  var lblPlane = new T.PlaneGeometry(1, 1);
  var lblR = new T.InstancedMesh(lblPlane, labelMat('R', 128, 104), N);
  var lblDR = new T.InstancedMesh(lblPlane, labelMat('dR', 192, 92), 2 * N);
  var lblP = new T.InstancedMesh(lblPlane, labelMat('P', 128, 104), NP);
  [lblR, lblDR, lblP].forEach(function (mm) {
    mm.visible = false;                       /* R, dR and P labels are switched off */
    mm.frustumCulled = false; mm.instanceMatrix.setUsage(T.DynamicDrawUsage); content.add(mm);
  });
  var tmpCol = new T.Color();
  for (i = 0; i < NAA; i++) {
    spheres.setColorAt(S.aa + i, tmpCol.set(AA_COL[i]));
    if (i > 0) cyl.setColorAt(C.alnk + i - 1, COL_AAL);
  }
  spheres.instanceColor.needsUpdate = true;
  cyl.instanceColor.needsUpdate = true;

  var _rinv = new T.Quaternion(), rtLocal = new T.Vector3(1, 0, 0);
  /* translucent machines */
  function shell(color, op) {
    return new T.Mesh(sphG, new T.MeshStandardMaterial({ color: color, transparent: true, opacity: op, roughness: 0.6, depthWrite: false }));
  }
  var poly = shell(0x6fe8d0, 0.62), ribL = shell(0x4f7cff, 0.2), ribS = shell(0x9b6bff, 0.26);
  var heliG = new T.Group();
  var heli = new T.Mesh(new T.TorusGeometry(1.1, 0.14, 10, 28), new T.MeshStandardMaterial({ color: 0x6c63ff, roughness: 0.4 }));
  heli.rotation.y = Math.PI / 2;
  heliG.add(heli);
  poly.visible = ribL.visible = ribS.visible = heliG.visible = false;
  content.add(poly); content.add(ribL); content.add(ribS); content.add(heliG);

  /* ---- soft billboards: glows, labels and the A, P, E site shading ---- */
  function cloudTex(r, g, b, peak) {
    var cv = document.createElement('canvas'); cv.width = cv.height = 128;
    var g5 = cv.getContext('2d'), gr = g5.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + peak + ')');
    gr.addColorStop(0.4, 'rgba(' + r + ',' + g + ',' + b + ',' + (peak * 0.45) + ')');
    gr.addColorStop(0.75, 'rgba(' + r + ',' + g + ',' + b + ',' + (peak * 0.1) + ')');
    gr.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    g5.fillStyle = gr; g5.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(cv);
  }
  function textTex(txt, color, px, spaced, pill) {
    var cv = document.createElement('canvas'), g6 = cv.getContext('2d');
    var font = '700 ' + px + 'px Arial, Helvetica, sans-serif', gap = spaced ? px * 0.42 : 0, i2, w = 0, pad = pill ? px * 0.5 : 8;
    g6.font = font;
    for (i2 = 0; i2 < txt.length; i2++) w += g6.measureText(txt.charAt(i2)).width + gap;
    w = Math.ceil(w - gap + pad * 2); var h = Math.ceil(px * 1.6);
    cv.width = w; cv.height = h;
    g6.font = font; g6.textBaseline = 'middle'; g6.textAlign = 'left';
    if (pill) {
      g6.fillStyle = 'rgba(255,60,60,0.16)'; g6.strokeStyle = color; g6.lineWidth = 2.5;
      g6.beginPath(); g6.moveTo(h / 2, 2); g6.lineTo(w - h / 2, 2); g6.arc(w - h / 2, h / 2, h / 2 - 2, -Math.PI / 2, Math.PI / 2);
      g6.lineTo(h / 2, h - 2); g6.arc(h / 2, h / 2, h / 2 - 2, Math.PI / 2, Math.PI * 1.5); g6.closePath(); g6.fill(); g6.stroke();
    }
    g6.fillStyle = color;
    var x = pad;
    for (i2 = 0; i2 < txt.length; i2++) { g6.fillText(txt.charAt(i2), x, h / 2 + 1); x += g6.measureText(txt.charAt(i2)).width + gap; }
    var tx = new T.CanvasTexture(cv);
    tx.generateMipmaps = false; tx.minFilter = T.LinearFilter;
    return { tex: tx, aspect: w / h };
  }
  function billMat(tex, additive) {
    return new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0, blending: additive ? T.AdditiveBlending : T.NormalBlending });
  }
  function bill(tex, additive, parent) {
    var m = new T.Mesh(planeG, billMat(tex, additive));
    m.visible = false; m.renderOrder = 2; (parent || content).add(m);
    return m;
  }
  function textBill(txt, color, px, hgt, spaced, pill, parent) {
    var t = textTex(txt, color, px, spaced, pill), m = bill(t.tex, false, parent);
    m.userData.w = hgt * t.aspect; m.userData.h = hgt;
    return m;
  }
  function showBill(m, x, y, z, a, sx, sy) {
    if (a < 0.01) { m.visible = false; return; }
    m.visible = true; m.material.opacity = Math.min(1, a);
    m.position.set(x, y, z); m.quaternion.copy(_rinv);
    m.scale.set(sx, sy, 1);
  }
  /* the E, P and A tRNA sites are shaded on the ribosome in three quiet tints */
  function siteTex(r, g, b) {
    var cv = document.createElement('canvas'); cv.width = 128; cv.height = 256;
    var g7 = cv.getContext('2d'), k2, ins;
    for (k2 = 0; k2 < 12; k2++) {
      ins = 6 + k2 * 4.5;
      g7.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',0.05)';
      g7.beginPath();
      if (g7.roundRect) g7.roundRect(ins, ins * 1.2, 128 - 2 * ins, 256 - 2 * ins * 1.2, 26);
      else g7.rect(ins, ins * 1.2, 128 - 2 * ins, 256 - 2 * ins * 1.2);
      g7.fill();
    }
    return new T.CanvasTexture(cv);
  }
  /* a round badge with a bold black letter, in the site's tint, so the site names are easy to read */
  function badgeTex(letter, col) {
    var cv = document.createElement('canvas'); cv.width = cv.height = 128;
    var g9 = cv.getContext('2d');
    g9.fillStyle = col; g9.beginPath(); g9.arc(64, 64, 58, 0, Math.PI * 2); g9.fill();
    g9.lineWidth = 5; g9.strokeStyle = 'rgba(0,0,0,0.55)'; g9.stroke();
    g9.fillStyle = '#000'; g9.font = '800 84px Arial, Helvetica, sans-serif'; g9.textAlign = 'center'; g9.textBaseline = 'middle';
    g9.fillText(letter, 64, 70);
    var tx = new T.CanvasTexture(cv); tx.generateMipmaps = false; tx.minFilter = T.LinearFilter;
    return tx;
  }
  /* the E, P and A sites are soft slabs in the model's own space, not camera-facing sprites: a few thin slices across the depth of the
     codon (parallel to the reading-frame planes' faces) plus a few cross slices, so from any angle each one fills the same box as the codon
     between its two reading-frame planes */
  var siteMat = [siteTex(110, 150, 255), siteTex(90, 225, 150), siteTex(255, 180, 80)].map(function (tx) {
    var m = billMat(tx, false); m.side = T.DoubleSide; return m;
  });
  var SITE_FACE = [-0.45, -0.15, 0.15, 0.45], SITE_CROSS = [-0.33, 0, 0.33];
  var siteSl = siteMat.map(function (m) {
    var arr = [], i4, q4, ms;
    for (i4 = 0; i4 < SITE_FACE.length + SITE_CROSS.length; i4++) {
      ms = new T.Mesh(planeG, m); ms.renderOrder = 2; ms.visible = false; ms.frustumCulled = false;
      if (i4 >= SITE_FACE.length) ms.rotation.y = Math.PI / 2;
      content.add(ms); arr.push(ms);
    }
    return arr;
  });
  var badgeBill = [bill(badgeTex('E', '#9db8ff'), false), bill(badgeTex('P', '#7fe6b0'), false), bill(badgeTex('A', '#ffc06a'), false)];
  /* a flat name plate: black text on a light tint, always facing the viewer */
  function plateTex(text, bg, sub, px, outline) {
    var cv = document.createElement('canvas'), g8 = cv.getContext('2d'), w, w1, w2, x0;
    px = px || 64;
    g8.font = '700 ' + px + 'px Arial, Helvetica, sans-serif'; w1 = g8.measureText(text).width;
    g8.font = '700 ' + Math.round(px * 0.6) + 'px Arial, Helvetica, sans-serif'; w2 = sub ? g8.measureText(sub).width + 3 : 0;
    w = Math.ceil(w1 + w2 + px * 0.9); cv.width = w; cv.height = Math.ceil(px * 1.9);
    if (bg) { g8.fillStyle = bg; g8.fillRect(0, 0, w, cv.height); }
    g8.fillStyle = '#000'; g8.textBaseline = 'alphabetic'; x0 = (w - w1 - w2) / 2;
    g8.font = '700 ' + px + 'px Arial, Helvetica, sans-serif';
    if (outline) { g8.strokeStyle = outline; g8.lineWidth = px * 0.16; g8.lineJoin = 'round'; g8.strokeText(text, x0, px * 1.28); }
    g8.fillText(text, x0, px * 1.28);
    if (sub) { g8.font = '700 ' + Math.round(px * 0.6) + 'px Arial, Helvetica, sans-serif'; g8.fillText(sub, x0 + w1 + 3, px * 1.28 + px * 0.34); }
    var tx = new T.CanvasTexture(cv); tx.generateMipmaps = false; tx.minFilter = T.LinearFilter;
    return { tex: tx, aspect: w / cv.height };
  }
  var polLabel = (function () {
    var p = plateTex('RNA Polymerase', null, '', 64, '#9af2e0'), m = bill(p.tex, false);
    m.material.depthTest = false; m.renderOrder = 6;      /* never hidden behind the DNA, so it can be read all the way through transcription */
    m.userData.h = 0.4; m.userData.w = 0.4 * p.aspect; return m;
  })();
  /* "Start Codon" (green) and "Stop Codon" (red) labels, shown during the pause before translation */
  var startLab = textBill('Start Codon', '#35ff78', 64, 0.42, false, false), stopLab = textBill('Stop Codon', '#ff4141', 64, 0.42, false, false);
  startLab.material.depthTest = false; startLab.renderOrder = 6; stopLab.material.depthTest = false; stopLab.renderOrder = 6;
  /* a tan note on the reading frame, set in the same tan as the reading-frame planes */
  var frameNote = (function () {
    var L = ['The proper one of three possible reading frames', 'is established by upstream signals', 'on the 5\u2032 end of the messenger RNA (not shown here),', 'which will get the ribosome on the message', 'in the proper reading frame'];
    var px = 54, lh = px * 1.4, cv = document.createElement('canvas'), g9 = cv.getContext('2d'), w = 0, i3;
    g9.font = '600 ' + px + 'px Arial, Helvetica, sans-serif';
    for (i3 = 0; i3 < L.length; i3++) w = Math.max(w, g9.measureText(L[i3]).width);
    cv.width = Math.ceil(w + 24); cv.height = Math.ceil(lh * L.length + 12);
    g9.font = '600 ' + px + 'px Arial, Helvetica, sans-serif'; g9.fillStyle = '#cdb08a'; g9.textAlign = 'center'; g9.textBaseline = 'middle';
    for (i3 = 0; i3 < L.length; i3++) g9.fillText(L[i3], cv.width / 2, 6 + lh * (i3 + 0.5));
    var tx = new T.CanvasTexture(cv); tx.generateMipmaps = false; tx.minFilter = T.LinearFilter;
    var m = bill(tx, false); m.material.depthTest = false; m.renderOrder = 6;
    m.userData.h = L.length * 0.36; m.userData.w = m.userData.h * cv.width / cv.height; return m;
  })();
  var HOLD = 11.3;   /* seconds: tan note in (0.6), green in at 2.6, red in at 6.1 (full at 6.6), all three stay 4 s until 10.6, then fade out (0.6) */
  var ribLabel = textBill('Ribosome', '#a3a8b3', 56, 0.3, true, false);
  var eCloud = bill(cloudTex(255, 238, 40, 0.9), true);                /* stored energy in the aminoacyl bond */
  var waterCloud = [0, 1, 2].map(function () { return bill(cloudTex(90, 160, 255, 0.95), false); });

  /* ---- transfer RNAs: one for each codon, drawn with only the anticodon it really has ---- */
  var hemiG0 = new T.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  /* ---- a folded tRNA, drawn extremely thin: two stacked helices at right angles (an L), with the anticodon loop,
          D loop, T loop, variable loop and the single-stranded CCA end, and every base pair a rung ---- */
  var trnaShape = (function () {
    var V = function (x, y, z) { return new T.Vector3(x, y, z); }, PI = Math.PI;
    var RISE = 0.12, PITCH = RISE * 11, RH = 0.13;                 /* A-form RNA: 11 base pairs per turn */
    /* a straight double-helical column from P toward the corner Q; pt(s, phase) is a point on one backbone strand */
    function col(P, Q) {
      var d = Q.clone().sub(P), len = d.length(); d.normalize();
      var u = V(1, 0, 0), v = new T.Vector3().crossVectors(d, u);
      return { P: P, d: d, u: u, v: v, len: len, pt: function (s, ph) {
        var a = ph + 6.2831853 * s / PITCH;
        return P.clone().addScaledVector(d, s).addScaledVector(u, RH * Math.cos(a)).addScaledVector(v, RH * Math.sin(a));
      } };
    }
    /* the two columns of the L meet at the corner (0, 1.3, -1.3), where the D loop and T loop touch */
    var cA = col(V(0, 0.2, 0), V(0, 1.3, -1.3)), cB = col(V(0, 2.5, 0), V(0, 1.3, -1.3));
    function run(c, ph, s0, s1) {
      var pts = [], n = Math.max(2, Math.ceil(Math.abs(s1 - s0) / 0.03)), k;
      for (k = 0; k <= n; k++) pts.push(c.pt(s0 + (s1 - s0) * k / n, ph));
      return pts;
    }
    /* a hairpin loop joining the two strand ends, bulging past the end of the column and a little to one side */
    function cap(c, e1, e2, side) {
      var mid = e1.clone().add(e2).multiplyScalar(0.5), C = mid.clone().addScaledVector(c.d, 0.45).addScaledVector(c.u, 0.3 * side), pts = [], k, t;
      for (k = 0; k <= 8; k++) { t = k / 8; pts.push(e1.clone().multiplyScalar((1 - t) * (1 - t)).addScaledVector(C, 2 * t * (1 - t)).addScaledVector(e2, t * t)); }
      return pts;
    }
    function link(a, b, off) { return [a, a.clone().add(b).multiplyScalar(0.5).add(off), b]; }
    function tube(pts, r) { return new T.TubeGeometry(new T.CatmullRomCurve3(pts), Math.max(16, pts.length * 2), r || 0.032, 6, false); }
    /* anticodon column: anticodon loop (bottom), 5-bp anticodon stem, 4-bp D stem, D loop at the corner
       acceptor column: 7-bp acceptor stem (with the single-stranded CCA end), 5-bp T stem, T loop at the corner */
    var anti = [cA.pt(0.05, PI), V(-0.5, 0.08, 0), V(-SP, 0, 0), V(0, 0, 0), V(SP, 0, 0), V(0.5, 0.08, 0), cA.pt(0.05, 0)];
    var tail = [cB.pt(0.12, PI), V(0.02, 2.55, 0.02), V(0, 2.62, 0)];
    var tubes = [
      tube(run(cA, 0, 1.23, 0.05)),                      /* D-stem 3' strand running into the anticodon-stem 5' strand */
      tube(anti),                                        /* anticodon loop */
      tube(run(cA, PI, 0.05, 0.68)),                     /* anticodon-stem 3' strand */
      tube(run(cA, PI, 0.75, 1.23)),                     /* D-stem 5' strand */
      tube(cap(cA, cA.pt(1.23, PI), cA.pt(1.23, 0), -1)),/* D loop */
      tube(run(cB, 0, 0.12, 0.96)),                      /* acceptor-stem 5' strand */
      tube(run(cB, 0, 1.0, 1.6)),                        /* T-stem 5' strand */
      tube(cap(cB, cB.pt(1.6, 0), cB.pt(1.6, PI), 1)),   /* T loop */
      tube(run(cB, PI, 1.6, 0.12)),                      /* T-stem 3' strand running into the acceptor-stem 3' strand */
      tube(link(cB.pt(0.96, 0), cA.pt(0.75, PI), V(0.12, 0, 0.2)), 0.026),   /* short linker, acceptor stem to D stem */
      tube(link(cA.pt(0.68, PI), cB.pt(1.0, 0), V(-0.12, 0, 0.2)), 0.026)    /* variable loop, anticodon stem to T stem */
    ];
    /* every base pair is one straight rung from one backbone to the other, built as a thin square rod */
    var segs = [];
    function rungs(c, s0, n) { for (var k = 0; k < n; k++) { var s = s0 + RISE * (k + 0.5); segs.push([c.pt(s, 0), c.pt(s, PI), c.d]); } }
    rungs(cA, 0.05, 5); rungs(cA, 0.75, 4); rungs(cB, 0.12, 7); rungs(cB, 1.0, 5);
    var pos = [], idx = [], rr = 0.016, n, h;
    for (n = 0; n < segs.length; n++) {
      var a = segs[n][0], b = segs[n][1], dir = b.clone().sub(a).normalize();
      var p1 = new T.Vector3().crossVectors(dir, segs[n][2]).normalize().multiplyScalar(rr), p2 = new T.Vector3().crossVectors(dir, p1).normalize().multiplyScalar(rr);
      var base = pos.length / 3, ends = [a, b], e, sgn = [[1, 1], [1, -1], [-1, -1], [-1, 1]], q;
      for (e = 0; e < 2; e++) for (q = 0; q < 4; q++) {
        pos.push(ends[e].x + sgn[q][0] * p1.x + sgn[q][1] * p2.x, ends[e].y + sgn[q][0] * p1.y + sgn[q][1] * p2.y, ends[e].z + sgn[q][0] * p1.z + sgn[q][1] * p2.z);
      }
      for (q = 0; q < 4; q++) { h = (q + 1) % 4; idx.push(base + q, base + h, base + 4 + q, base + h, base + 4 + h, base + 4 + q); }
    }
    var rg = new T.BufferGeometry(); rg.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); rg.setIndex(idx);
    return { tubes: tubes, tail: tube(tail, 0.034), rungs: rg };
  })();
  /* the release factor is a protein, not an RNA: a blebby red body that mimics the L of a tRNA,
     built from overlapping lumpy lobes along the same two arms, with a few extra blebs on the surface */
  function makeRF() {
    var g = new T.Group(), mats = [], k, V = function (x, y, z) { return new T.Vector3(x, y, z); };
    var m = new T.MeshStandardMaterial({ color: 0xd9544d, roughness: 0.6, transparent: true, opacity: 0 }); mats.push(m);
    var yAx = V(0, 1, 0), corner = V(0, 1.3, -1.3), seed = 1.3;
    function lobes(start, n, r0, r1) {
      var d = corner.clone().sub(start), dir = d.clone().normalize(), q = new T.Quaternion().setFromUnitVectors(yAx, dir), i, t, r, b, w;
      for (i = 0; i < n; i++) {
        t = 0.08 + 0.78 * i / (n - 1); r = r0 + (r1 - r0) * i / (n - 1); seed += 1.7;
        b = new T.Mesh(blobGeo(seed, 0.2, 3.2, 0), m);
        b.position.copy(start).addScaledVector(d, t); b.quaternion.copy(q);
        w = 1 + 0.12 * Math.sin(seed * 2.1); b.scale.set(r * w, r * 1.45, r * (2 - w));
        g.add(b);
      }
    }
    lobes(V(0, 0.2, 0), 4, 0.27, 0.34);          /* the arm that mimics the anticodon stem */
    lobes(V(0, 2.5, 0), 4, 0.25, 0.34);          /* the arm that mimics the acceptor stem */
    var cb = new T.Mesh(blobGeo(9.1, 0.22, 2.8, 0), m); cb.position.copy(corner).add(V(0, 0.02, 0.05)); cb.scale.set(0.46, 0.44, 0.44); g.add(cb);
    var spots = [[0.3, 0.55, 0.05], [-0.28, 0.95, -0.4], [0.32, 1.7, -0.5], [-0.3, 2.0, -0.35], [0.28, 2.25, -0.05], [-0.25, 0.4, 0.0], [0.3, 1.2, -0.95], [-0.32, 1.4, -1.1]];
    for (k = 0; k < spots.length; k++) {
      var bl = new T.Mesh(blobGeo(20 + k * 2.3, 0.3, 3.5, 0), m);
      bl.position.set(spots[k][0], spots[k][1], spots[k][2]); bl.scale.setScalar(0.13 + 0.03 * (k % 3)); g.add(bl);
    }
    var pl = plateTex('Release Factor', '#e8827a', '', 60);
    var lm2 = new T.MeshBasicMaterial({ map: pl.tex, transparent: true, opacity: 0, depthTest: false });
    mats.push(lm2);
    var lab = new T.Mesh(planeG, lm2); lab.renderOrder = 5; lab.scale.set(0.4 * pl.aspect, 0.4, 1); lab.position.y = 0.82; g.add(lab);
    g.visible = false; content.add(g);
    return { g: g, mats: mats, plates: [], decals: [], label: lab, a: -1 };
  }
  function makeTRNA(codon, isRF) {
    if (isRF) return makeRF();
    var g = new T.Group(), mats = [], plts = [], decs = [], i2;
    function M(col, rough) { var m = new T.MeshStandardMaterial({ color: col, roughness: rough || 0.5, transparent: true, opacity: 0 }); mats.push(m); return m; }
    var bm = M(isRF ? 0xd9544d : 0x8f7bd0);
    trnaShape.tubes.forEach(function (geo) { g.add(new T.Mesh(geo, bm)); });
    g.add(new T.Mesh(trnaShape.tail, bm));
    var rm = new T.MeshBasicMaterial({ color: isRF ? 0xffc7c0 : 0xcdbcff, transparent: true, opacity: 0, side: T.DoubleSide }); mats.push(rm);
    g.add(new T.Mesh(trnaShape.rungs, rm));      /* base pairs: lighter lines across each helix */
    for (i2 = 0; i2 < 3; i2++) {
      if (isRF) continue;
      /* the ribose of each anticodon nucleotide: a bright orange pyramid, base end toward 5' (+x) and point toward 3' (-x), like the ones on the mRNA */
      var sg = new T.Mesh(pyrG, M(0xff8a12, 0.5));
      sg.scale.set(PR, PH, PR); sg.rotation.z = Math.PI / 2; sg.position.set((i2 - 1) * SP, 0.04, 0); g.add(sg);   /* the ribose sits right where the base attaches */
      var L = RCOMP[codon.charAt(i2)], grp = new T.Group();
      grp.position.set((i2 - 1) * SP, 0, 0);
      var pm = M(BC[L].getHex(), 0.45);
      var am = new T.Mesh(geos[GEO_OF[L]], pm);
      am.scale.set(SPEC[L].w, 1, SPEC[L].th);
      am.rotation.z = Math.PI; am.rotation.y = Math.PI / 2;
      am.userData.th = SPEC[L].th;
      plts.push(am); grp.add(am);
      for (var f2 = 0; f2 < 2; f2++) {
        var lm = new T.MeshBasicMaterial({ map: letterMats[L].map, transparent: true, depthWrite: false, opacity: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
        mats.push(lm);
        var dl = new T.Mesh(planeG, lm); dl.renderOrder = 3;
        dl.scale.setScalar(LS);
        dl.userData.th = SPEC[L].th; dl.userData.yc = SPEC[L].yc; dl.userData.sg = f2 === 0 ? 1 : -1;
        decs.push(dl); grp.add(dl);
      }
      g.add(grp);
    }
    /* phosphates (purple) lie between the orange riboses: one on each side of the three anticodon nucleotides */
    [-1.5, -0.5, 0.5, 1.5].forEach(function (q) {
      var ph = new T.Mesh(sphG, bm); ph.scale.setScalar(0.085); ph.position.set(q * SP, q * q > 1 ? 0.07 : 0.05, 0); g.add(ph);
    });
    var pl = isRF ? plateTex('Release Factor', '#e8827a', '', 60) : plateTex('tRNA', '#a995e0', AA[codon][0].toUpperCase(), 62);
    var lm2 = new T.MeshBasicMaterial({ map: pl.tex, transparent: true, opacity: 0, depthTest: false });
    mats.push(lm2);
    var lab = new T.Mesh(planeG, lm2); lab.renderOrder = 5; lab.scale.set(0.4 * pl.aspect, 0.4, 1); lab.position.y = 0.82; g.add(lab);
    g.visible = false; content.add(g);
    return { g: g, mats: mats, plates: plts, decals: decs, label: lab, a: -1 };
  }
  var trs = [], rf = makeTRNA('', true);
  for (i = 0; i < NAA; i++) trs.push(makeTRNA(CODONS[i], false));
  /* labels are drawn without depth testing; give each a draw order that rises with arrival, so the newest label is always in front, from any viewing angle */
  for (i = 0; i < NAA; i++) trs[i].label.renderOrder = 7 + i * 0.1;
  rf.label.renderOrder = 7 + NAA * 0.1;
  function setTRNAAlpha(o, a) {
    if (a < 0.01) { o.g.visible = false; o.a = 0; return; }
    o.g.visible = true;
    if (Math.abs(o.a - a) > 0.004) { o.a = a; for (var k3 = 0; k3 < o.mats.length; k3++) o.mats[k3].opacity = a; }
  }

  /* ---- elongation factors, each carrying a red GTP label ---- */
  /* a lumpy, amorphous protein body: a sphere pushed in and out by a few smooth waves */
  function blobGeo(seed, amp, fr, bend) {
    var geo = new T.SphereGeometry(1, 30, 20), pa = geo.attributes.position, v = new T.Vector3(), k, r;
    for (k = 0; k < pa.count; k++) {
      v.fromBufferAttribute(pa, k).normalize();
      r = 1 + amp * (Math.sin(fr * v.x + seed) * Math.cos(fr * 0.8 * v.y + seed * 1.7) + 0.7 * Math.sin(fr * 1.3 * v.z + seed * 2.3) * Math.sin(fr * 0.9 * v.x - seed) + 0.4 * Math.sin(fr * 1.9 * (v.x + v.y) + seed * 0.6));
      v.multiplyScalar(r);
      v.y += bend * v.x * v.x;
      pa.setXYZ(k, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }
  function makeFactor(name, col, size, seed, amp, fr, bend, sx, sy, sz) {
    var g = new T.Group(), m = new T.MeshStandardMaterial({ color: col, roughness: 0.6, transparent: true, opacity: 0 });
    var body = new T.Mesh(blobGeo(seed, amp, fr, bend), m); body.scale.set(size * sx, size * sy, size * sz);
    g.add(body);
    g.visible = false; content.add(g);
    return {
      g: g, m: m, size: size,
      name: textBill(name, '#9aa0ab', 48, 0.3, false, false),
      gtp: textBill('GTP', '#ff5a5a', 46, 0.3, false, true),
      gdp: textBill('GDP', '#ff5a5a', 46, 0.3, false, true),
      pi: textBill('P', '#ff5a5a', 46, 0.3, false, true),
      flash: bill(cloudTex(255, 240, 50, 1.0), true), flash2: bill(cloudTex(255, 240, 50, 1.0), true), flash3: bill(cloudTex(255, 240, 50, 1.0), true)   /* three stacked glows: about three times as bright */
    };
  }
  var efTu = makeFactor('EF-Tu', 0x5f7f98, 0.51, 2.2, 0.26, 3.4, 0.0, 1.0, 1.0, 0.9), efG = makeFactor('EF-G', 0x9b7f6a, 0.45, 4.1, 0.3, 2.7, 0.12, 1.33, 1.0, 0.93);

  /* ---------- the protein: every atom of the 10-residue peptide M F S R A E V Y K C ---------- */
/* All-atom builder for the 10-residue peptide M F S R A E V Y K C.
   Pure JS, no dependencies. Units are angstroms.
   solve(ef) returns canonical coordinates: ef = 0 extended strand, ef = 1 right-handed alpha helix. */
var Prot = (function () {
  'use strict';
  var D2R = Math.PI / 180;
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function mul(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function unit(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

  /* place atom d so that |c-d| = bond, angle(b,c,d) = ang, dihedral(a,b,c,d) = dih (degrees) */
  function nerf(a, b, c, bond, ang, dih) {
    var th = ang * D2R, ph = dih * D2R;
    var bc = unit(sub(c, b));
    var n = unit(cross(sub(b, a), bc));
    var m = cross(n, bc);
    var x = -bond * Math.cos(th), y = bond * Math.sin(th) * Math.cos(ph), z = bond * Math.sin(th) * Math.sin(ph);
    return [c[0] + x * bc[0] + y * m[0] + z * n[0],
            c[1] + x * bc[1] + y * m[1] + z * n[1],
            c[2] + x * bc[2] + y * m[2] + z * n[2]];
  }
  function dihedral(a, b, c, d) {
    var b0 = sub(a, b), b1 = unit(sub(c, b)), b2 = sub(d, c);
    var v = sub(b0, mul(b1, dot(b0, b1))), w = sub(b2, mul(b1, dot(b2, b1)));
    return Math.atan2(dot(cross(b1, v), w), dot(v, w)) / D2R;
  }
  function angle(a, b, c) { return Math.acos(dot(unit(sub(a, b)), unit(sub(c, b)))) / D2R; }

  var HLEN = { C: 1.09, N: 1.01, O: 0.96, S: 1.34 };

  /* Side chains. sc: [name, element, [ref1, ref2, ref3], bond, angle at ref3, dihedral]. The new atom bonds to ref3.
     Dihedral may be a number or 'cN' / 'cN+180' (the Nth chi angle plus an offset).
     H rules: sp3h1 / sp3h2 / sp2h1 take the heavy neighbours; ch3, nh3, sp2h2 take [parent, reference]; oh takes [parent, reference, dihedral, angle]. */
  var SPEC = {
    M: { chi: [-65, 180, 70], sc: [
      ['CG', 'C', ['N', 'CA', 'CB'], 1.52, 114.0, 'c1'],
      ['SD', 'S', ['CA', 'CB', 'CG'], 1.81, 112.7, 'c2'],
      ['CE', 'C', ['CB', 'CG', 'SD'], 1.79, 100.9, 'c3']],
      H: [['CB', 'sp3h2', ['CA', 'CG']], ['CG', 'sp3h2', ['CB', 'SD']], ['CE', 'ch3', ['SD', 'CG']]] },
    F: { chi: [-65, 90], sc: [
      ['CG', 'C', ['N', 'CA', 'CB'], 1.51, 113.8, 'c1'],
      ['CD1', 'C', ['CA', 'CB', 'CG'], 1.39, 120.0, 'c2'],
      ['CD2', 'C', ['CA', 'CB', 'CG'], 1.39, 120.0, 'c2+180'],
      ['CE1', 'C', ['CB', 'CG', 'CD1'], 1.39, 120.0, 180],
      ['CE2', 'C', ['CB', 'CG', 'CD2'], 1.39, 120.0, 180],
      ['CZ', 'C', ['CG', 'CD1', 'CE1'], 1.39, 120.0, 0]],
      extra: [['CE2', 'CZ']],
      H: [['CB', 'sp3h2', ['CA', 'CG']], ['CD1', 'sp2h1', ['CG', 'CE1']], ['CD2', 'sp2h1', ['CG', 'CE2']],
          ['CE1', 'sp2h1', ['CD1', 'CZ']], ['CE2', 'sp2h1', ['CD2', 'CZ']], ['CZ', 'sp2h1', ['CE1', 'CE2']]] },
    S: { chi: [-65], sc: [
      ['OG', 'O', ['N', 'CA', 'CB'], 1.43, 110.8, 'c1']],
      H: [['CB', 'sp3h2', ['CA', 'OG']], ['OG', 'oh', ['CB', 'CA', 180, 108.5]]] },
    R: { chi: [-65, 180, 180, 180], sc: [
      ['CG', 'C', ['N', 'CA', 'CB'], 1.52, 113.8, 'c1'],
      ['CD', 'C', ['CA', 'CB', 'CG'], 1.52, 111.3, 'c2'],
      ['NE', 'N', ['CB', 'CG', 'CD'], 1.46, 112.0, 'c3'],
      ['CZ', 'C', ['CG', 'CD', 'NE'], 1.33, 124.2, 'c4'],
      ['NH1', 'N', ['CD', 'NE', 'CZ'], 1.33, 118.0, 0],
      ['NH2', 'N', ['CD', 'NE', 'CZ'], 1.33, 118.0, 180]],
      H: [['CB', 'sp3h2', ['CA', 'CG']], ['CG', 'sp3h2', ['CB', 'CD']], ['CD', 'sp3h2', ['CG', 'NE']],
          ['NE', 'sp2h1', ['CD', 'CZ']], ['NH1', 'sp2h2', ['CZ', 'NE']], ['NH2', 'sp2h2', ['CZ', 'NE']]] },
    A: { chi: [], sc: [],
      H: [['CB', 'ch3', ['CA', 'N']]] },
    E: { chi: [-65, 180, 0], sc: [
      ['CG', 'C', ['N', 'CA', 'CB'], 1.52, 113.8, 'c1'],
      ['CD', 'C', ['CA', 'CB', 'CG'], 1.52, 113.0, 'c2'],
      ['OE1', 'O', ['CB', 'CG', 'CD'], 1.25, 118.4, 'c3'],
      ['OE2', 'O', ['CB', 'CG', 'CD'], 1.25, 118.4, 'c3+180']],
      H: [['CB', 'sp3h2', ['CA', 'CG']], ['CG', 'sp3h2', ['CB', 'CD']]] },
    V: { chi: [175], sc: [
      ['CG1', 'C', ['N', 'CA', 'CB'], 1.52, 110.5, 'c1'],
      ['CG2', 'C', ['N', 'CA', 'CB'], 1.52, 110.5, 'c1+120']],
      H: [['CB', 'sp3h1', ['CA', 'CG1', 'CG2']], ['CG1', 'ch3', ['CB', 'CA']], ['CG2', 'ch3', ['CB', 'CA']]] },
    Y: { chi: [-90, 90], sc: [
      ['CG', 'C', ['N', 'CA', 'CB'], 1.51, 113.8, 'c1'],
      ['CD1', 'C', ['CA', 'CB', 'CG'], 1.39, 120.0, 'c2'],
      ['CD2', 'C', ['CA', 'CB', 'CG'], 1.39, 120.0, 'c2+180'],
      ['CE1', 'C', ['CB', 'CG', 'CD1'], 1.39, 120.0, 180],
      ['CE2', 'C', ['CB', 'CG', 'CD2'], 1.39, 120.0, 180],
      ['CZ', 'C', ['CG', 'CD1', 'CE1'], 1.39, 120.0, 0],
      ['OH', 'O', ['CD1', 'CE1', 'CZ'], 1.38, 120.0, 180]],
      extra: [['CE2', 'CZ']],
      H: [['CB', 'sp3h2', ['CA', 'CG']], ['CD1', 'sp2h1', ['CG', 'CE1']], ['CD2', 'sp2h1', ['CG', 'CE2']],
          ['CE1', 'sp2h1', ['CD1', 'CZ']], ['CE2', 'sp2h1', ['CD2', 'CZ']], ['OH', 'oh', ['CZ', 'CE1', 180, 109.0]]] },
    K: { chi: [-65, 180, 180, 180], sc: [
      ['CG', 'C', ['N', 'CA', 'CB'], 1.52, 113.8, 'c1'],
      ['CD', 'C', ['CA', 'CB', 'CG'], 1.52, 111.3, 'c2'],
      ['CE', 'C', ['CB', 'CG', 'CD'], 1.52, 111.3, 'c3'],
      ['NZ', 'N', ['CG', 'CD', 'CE'], 1.49, 111.9, 'c4']],
      H: [['CB', 'sp3h2', ['CA', 'CG']], ['CG', 'sp3h2', ['CB', 'CD']], ['CD', 'sp3h2', ['CG', 'CE']],
          ['CE', 'sp3h2', ['CD', 'NZ']], ['NZ', 'nh3', ['CE', 'CD']]] },
    C: { chi: [-65], sc: [
      ['SG', 'S', ['N', 'CA', 'CB'], 1.81, 114.4, 'c1']],
      H: [['CB', 'sp3h2', ['CA', 'SG']], ['SG', 'oh', ['CB', 'CA', 180, 96.0]]] }
  };
  var SEQ = 'MFSRACVYKE';
  var NRES = SEQ.length;
  var AA3 = { M: 'Met', F: 'Phe', S: 'Ser', R: 'Arg', A: 'Ala', E: 'Glu', V: 'Val', Y: 'Tyr', K: 'Lys', C: 'Cys' };

  function chiVal(d, chi) {
    if (typeof d === 'number') return d;
    var m = /^c(\d)([+-]\d+)?$/.exec(d);
    return chi[+m[1] - 1] + (m[2] ? parseInt(m[2], 10) : 0);
  }

  /* ideal local frame: CA at the origin, C along +x, N in the xy plane */
  var L_N = [1.458 * Math.cos(111.2 * D2R), 1.458 * Math.sin(111.2 * D2R), 0], L_CA = [0, 0, 0], L_C = [1.525, 0, 0];

  function hydrogens(co, el, rules) {
    var out = [];
    function put(parent, pos) { out.push({ parent: parent, pos: pos }); }
    rules.forEach(function (r) {
      var cn = r[0], kind = r[1], a = r[2], c = co[cn], L = HLEN[el[cn]];
      var u1, u2, u3, b, n, k;
      if (kind === 'sp3h1') {
        u1 = unit(sub(co[a[0]], c)); u2 = unit(sub(co[a[1]], c)); u3 = unit(sub(co[a[2]], c));
        put(cn, add(c, mul(unit(mul(add(add(u1, u2), u3), -1)), L)));
      } else if (kind === 'sp3h2') {
        u1 = unit(sub(co[a[0]], c)); u2 = unit(sub(co[a[1]], c));
        b = unit(mul(add(u1, u2), -1)); n = unit(cross(u1, u2));
        var ca = Math.cos(54.75 * D2R), sa = Math.sin(54.75 * D2R);
        put(cn, add(c, mul(add(mul(b, ca), mul(n, sa)), L)));
        put(cn, add(c, mul(add(mul(b, ca), mul(n, -sa)), L)));
      } else if (kind === 'sp2h1') {
        u1 = unit(sub(co[a[0]], c)); u2 = unit(sub(co[a[1]], c));
        put(cn, add(c, mul(unit(mul(add(u1, u2), -1)), L)));
      } else if (kind === 'ch3' || kind === 'nh3') {
        [60, 180, 300].forEach(function (d) { put(cn, nerf(co[a[1]], co[a[0]], c, L, 109.5, d)); });
      } else if (kind === 'sp2h2') {
        put(cn, nerf(co[a[1]], co[a[0]], c, L, 120.0, 0));
        put(cn, nerf(co[a[1]], co[a[0]], c, L, 120.0, 180));
      } else if (kind === 'oh') {
        put(cn, nerf(co[a[1]], co[a[0]], c, L, a[3], a[2]));
      }
    });
    return out;
  }

  function template(t) {
    var spec = SPEC[t], co = { N: L_N, CA: L_CA, C: L_C }, el = { N: 'N', CA: 'C', C: 'C', CB: 'C' };
    var bonds = [['CA', 'CB']], names = ['CB'];
    var b = sub(co.CA, co.N), c = sub(co.C, co.CA), a = cross(b, c);
    var cb = add(add(mul(a, -0.58273431), mul(b, 0.56802827)), mul(c, -0.54067466));
    co.CB = mul(unit(cb), 1.53);
    spec.sc.forEach(function (s) {
      co[s[0]] = nerf(co[s[2][0]], co[s[2][1]], co[s[2][2]], s[3], s[4], chiVal(s[5], spec.chi));
      el[s[0]] = s[1]; names.push(s[0]); bonds.push([s[2][2], s[0]]);
    });
    (spec.extra || []).forEach(function (e) { bonds.push(e); });
    var hs = hydrogens(co, el, spec.H);
    var ha = hydrogens(co, el, [['CA', 'sp3h1', ['N', 'C', 'CB']]])[0];
    el.CA = 'C';
    return { co: co, el: el, names: names, bonds: bonds, hs: hs, ha: ha.pos };
  }

  /* ---- global atom table ---- */
  var atoms = [], bonds = [], resAtoms = [], idx = {};
  var hbPairs = [];       /* [index of O(i), index of amide H(i+4)] */
  for (var r = 0; r < NRES; r++) {
    var T = template(SEQ.charAt(r)), first = atoms.length, loc = {};
    var res = r;
    var addAtom = function (el, name, mode, pos, parent) {
      atoms.push({ el: el, name: name, res: res, mode: mode, loc: pos || null, parent: parent === undefined ? -1 : parent, h: el === 'H' });
      return atoms.length - 1;
    };
    var iN = addAtom('N', 'N', 'N');
    var hN = [];
    if (r === 0) {
      [60, 180, -60].forEach(function (d, k) {
        var pos = nerf(L_C, L_CA, L_N, 1.01, 109.5, d);
        hN.push(addAtom('H', 'H' + (k + 1), 'fr', pos, iN));
      });
    } else {
      hN.push(addAtom('H', 'H', 'HN', null, iN));
    }
    var iCA = addAtom('C', 'CA', 'CA');
    var iHA = addAtom('H', 'HA', 'fr', T.ha, iCA);
    var iC = addAtom('C', 'C', 'C');
    var iO = addAtom('O', 'O', 'O');
    var iOXT = -1;
    if (r === NRES - 1) iOXT = addAtom('O', 'OXT', 'OXT');
    var iCB = -1, byName = { N: iN, CA: iCA, C: iC };
    T.names.forEach(function (nm) { byName[nm] = addAtom(T.el[nm], nm, 'fr', T.co[nm]); });
    iCB = byName.CB;
    T.hs.forEach(function (h) { addAtom('H', 'H', 'fr', h.pos, byName[h.parent]); });
    bonds.push([iN, iCA, r, false], [iCA, iC, r, false], [iC, iO, r, false], [iCA, iHA, r, false]);
    hN.forEach(function (h) { bonds.push([iN, h, r, false]); });
    if (iOXT >= 0) bonds.push([iC, iOXT, r, false]);
    T.bonds.forEach(function (bd) { bonds.push([byName[bd[0]], byName[bd[1]], r, false]); });
    for (var q = first; q < atoms.length; q++) {
      if (atoms[q].h && atoms[q].mode === 'fr' && atoms[q].parent >= 0 && q > iHA && !(r === 0 && q <= hN[2])) bonds.push([atoms[q].parent, q, r, false]);
    }
    idx[r] = { N: iN, CA: iCA, C: iC, O: iO, HN: r > 0 ? hN[0] : -1, HA: iHA, CB: iCB, OXT: iOXT };
    resAtoms.push([first, atoms.length - 1]);
  }
  for (var rr = 1; rr < NRES; rr++) bonds.push([idx[rr - 1].C, idx[rr].N, rr, true]);
  for (var hi = 0; hi + 4 < NRES; hi++) hbPairs.push([idx[hi].O, idx[hi + 4].HN]);

  /* ---- conformations ---- */
  var PHI_E = -135, PSI_E = 135, PHI_H = -57.8, PSI_H = -47.0;
  var cache = { ef: -1, out: new Float64Array(atoms.length * 3) };

  function solve(ef) {
    if (Math.abs(ef - cache.ef) < 1e-7) return cache.out;
    cache.ef = ef;
    var phi = PHI_E + (PHI_H - PHI_E) * ef, psi = PSI_E + (PSI_H - PSI_E) * ef;
    var N = [], CA = [], C = [], O = [], HN = [], OXT = null, i;
    N[0] = L_N; CA[0] = L_CA; C[0] = L_C;
    for (i = 0; i < NRES - 1; i++) {
      N[i + 1] = nerf(N[i], CA[i], C[i], 1.329, 116.2, psi);
      CA[i + 1] = nerf(CA[i], C[i], N[i + 1], 1.458, 121.7, 180);
      C[i + 1] = nerf(C[i], N[i + 1], CA[i + 1], 1.525, 111.2, phi);
      HN[i + 1] = nerf(CA[i], C[i], N[i + 1], 1.01, 119.0, 0);
    }
    for (i = 0; i < NRES; i++) {
      var last = i === NRES - 1;
      O[i] = nerf(N[i], CA[i], C[i], last ? 1.25 : 1.231, last ? 117.0 : 120.8, psi + 180);
    }
    OXT = nerf(N[NRES - 1], CA[NRES - 1], C[NRES - 1], 1.25, 117.0, psi);
    var out = cache.out;
    for (var r2 = 0; r2 < NRES; r2++) {
      var ex = unit(sub(C[r2], CA[r2])), tmp = sub(N[r2], CA[r2]);
      var ey = unit(sub(tmp, mul(ex, dot(tmp, ex)))), ez = cross(ex, ey);
      var rg = resAtoms[r2];
      for (var q2 = rg[0]; q2 <= rg[1]; q2++) {
        var at = atoms[q2], p;
        switch (at.mode) {
          case 'N': p = N[r2]; break;
          case 'CA': p = CA[r2]; break;
          case 'C': p = C[r2]; break;
          case 'O': p = O[r2]; break;
          case 'HN': p = HN[r2]; break;
          case 'OXT': p = OXT; break;
          default:
            p = [CA[r2][0] + ex[0] * at.loc[0] + ey[0] * at.loc[1] + ez[0] * at.loc[2],
                 CA[r2][1] + ex[1] * at.loc[0] + ey[1] * at.loc[1] + ez[1] * at.loc[2],
                 CA[r2][2] + ex[2] * at.loc[0] + ey[2] * at.loc[1] + ez[2] * at.loc[2]];
        }
        out[q2 * 3] = p[0]; out[q2 * 3 + 1] = p[1]; out[q2 * 3 + 2] = p[2];
      }
    }
    return out;
  }

  var api = {
    SEQ: SEQ, NRES: NRES, AA3: AA3, atoms: atoms, bonds: bonds, idx: idx, resAtoms: resAtoms, hbPairs: hbPairs,
    solve: solve, nerf: nerf, dihedral: dihedral, angle: angle
  };
  return api;
})();


  var NA = Prot.atoms.length, NB = Prot.bonds.length;
  var AR = 0.09, HR = AR * 0.6;                  /* heavy atoms share one diameter, hydrogens are 3/5 of it */
  var YC = YF + 2 * R + 2.7;                     /* the chain runs along the acceptor ends of the tRNAs */
  var ATOM_COL = { C: '#565a63', O: '#ff2a2a', N: '#2f6bff', S: '#ffd90f' };
  var heavyOf = [], hydOf = [];
  Prot.atoms.forEach(function (a, q) { (a.h ? hydOf : heavyOf).push(q); });
  var atomMesh = new T.InstancedMesh(sphG, new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0.05 }), heavyOf.length);
  heavyOf.forEach(function (q, k) { atomMesh.setColorAt(k, new T.Color(ATOM_COL[Prot.atoms[q].el])); });
  atomMesh.instanceColor.needsUpdate = true;
  var hemiG = new T.SphereGeometry(1, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2);   /* dome points along +y, flat face on the bonded side */
  var hMesh = new T.InstancedMesh(hemiG, new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, side: T.DoubleSide }), hydOf.length);
  var bondPos = new Float32Array(NB * 6);
  var bondGeo = new T.BufferGeometry();
  bondGeo.setAttribute('position', new T.BufferAttribute(bondPos, 3));
  bondGeo.attributes.position.setUsage(T.DynamicDrawUsage);
  var bondLines = new T.LineSegments(bondGeo, new T.LineBasicMaterial({ color: 0x9aa0aa }));

  /* hydrogen bonds: soft yellow clouds with no hard edge, fading to the black behind them */
  var hbTex = (function () {
    var cv = document.createElement('canvas');
    cv.width = cv.height = 128;
    var g4 = cv.getContext('2d'), gr = g4.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,214,70,0.60)');
    gr.addColorStop(0.35, 'rgba(255,205,55,0.32)');
    gr.addColorStop(0.7, 'rgba(255,195,40,0.09)');
    gr.addColorStop(1, 'rgba(255,190,30,0)');
    g4.fillStyle = gr; g4.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(cv);
  })();
  var hbMat = new T.MeshBasicMaterial({ map: hbTex, transparent: true, depthWrite: false, opacity: 0 });
  var hbMesh = new T.InstancedMesh(planeG, hbMat, Prot.hbPairs.length * 3);
  [atomMesh, hMesh, hbMesh].forEach(function (mm) {
    mm.frustumCulled = false; mm.instanceMatrix.setUsage(T.DynamicDrawUsage); mm.visible = false; content.add(mm);
  });
  bondLines.frustumCulled = false; bondLines.visible = false; content.add(bondLines);

  /* Placement. The extended chain lies along +x with residue k above codon k. The alpha helix has its axis along +x too.
     Folding blends the two orientations while the backbone angles (phi, psi) move from strand to helix values. */
  var ext = Prot.solve(0).slice(), hel = Prot.solve(1).slice();
  var QE = new T.Quaternion(), QH = new T.Quaternion(), SC = 0.33;
  var PEX = new T.Vector3(), PHX = new T.Vector3(0, YC, 0);
  (function () {
    function orient(c) {
      var CA = [], k, q;
      for (k = 0; k < NAA; k++) { q = Prot.idx[k].CA * 3; CA.push(new T.Vector3(c[q], c[q + 1], c[q + 2])); }
      var m0 = new T.Vector3(), m1 = new T.Vector3(), cen = new T.Vector3();
      for (k = 0; k < 4; k++) { m0.add(CA[k]); m1.add(CA[NAA - 4 + k]); }
      var e1 = m1.sub(m0).normalize();
      var u = CA[1].clone().sub(CA[0].clone().add(CA[2]).multiplyScalar(0.5));
      var e2 = u.sub(e1.clone().multiplyScalar(u.dot(e1))).normalize();
      var e3 = new T.Vector3().crossVectors(e1, e2);
      var qq = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(e1, e2, e3)).conjugate();
      CA.forEach(function (v) { cen.add(v); });
      return { q: qq, cen: cen.multiplyScalar(1 / NAA), CA: CA };
    }
    var oe = orient(ext), oh = orient(hel);
    QE.copy(oe.q); QH.copy(oh.q);
    var a0 = oe.CA[0].clone().sub(oe.cen).applyQuaternion(QE), a9 = oe.CA[NAA - 1].clone().sub(oe.cen).applyQuaternion(QE);
    SC = 3 * SP / ((a9.x - a0.x) / (NAA - 1));       /* residue spacing in the strand equals the codon spacing */
    PEX.set(cx(0) - SC * a0.x, YC, 0);
  })();

  /* ---- the water released at each peptide bond: ball and stick, atoms the same size as in the amino acids ---- */
  var waters = [0, 1, 2].map(function () {
    var g = new T.Group(), ob = 0.96 * SC, hang = 104.5 * Math.PI / 360;
    var ox = new T.Mesh(sphG, new T.MeshStandardMaterial({ color: 0xff2a2a, roughness: 0.4 }));
    ox.scale.setScalar(AR); g.add(ox);
    var lp = new Float32Array(12);
    [-1, 1].forEach(function (sg, n) {
      var dir = new T.Vector3(sg * Math.sin(hang), -Math.cos(hang), 0);
      var h = new T.Mesh(hemiG, new T.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, side: T.DoubleSide }));
      h.position.copy(dir).multiplyScalar(ob); h.scale.setScalar(HR);
      h.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir);
      g.add(h);
      lp[n * 6 + 3] = dir.x * ob; lp[n * 6 + 4] = dir.y * ob;
    });
    var lg = new T.BufferGeometry();
    lg.setAttribute('position', new T.BufferAttribute(lp, 3));
    g.add(new T.LineSegments(lg, new T.LineBasicMaterial({ color: 0x9aa0aa })));
    g.visible = false; content.add(g);
    return g;
  });

  /* ---------- instance writers ---------- */
  var _m = new T.Matrix4(), _q = new T.Quaternion(), _qi = new T.Quaternion();
  var _s = new T.Vector3(), _p = new T.Vector3(), _d = new T.Vector3(), _up = new T.Vector3(0, 1, 0);
  function setS(idx, p, r) {
    if (r < 0.001) r = 0.0001;
    _s.set(r, r, r); _m.compose(p, _qi, _s); spheres.setMatrixAt(idx, _m);
  }
  function hideS(idx) { _p.set(0, 0, 0); _s.set(0.0001, 0.0001, 0.0001); _m.compose(_p, _qi, _s); spheres.setMatrixAt(idx, _m); }
  function hideC(idx) { _p.set(0, 0, 0); _s.set(0.0001, 0.0001, 0.0001); _m.compose(_p, _qi, _s); cyl.setMatrixAt(idx, _m); }
  function setC(idx, a, b, r) {
    _d.subVectors(b, a);
    var len = _d.length();
    if (len < 0.0001 || r < 0.001) { hideC(idx); return; }
    _p.addVectors(a, b).multiplyScalar(0.5);
    _q.setFromUnitVectors(_up, _d.multiplyScalar(1 / len));
    _s.set(r, len, r);
    _m.compose(_p, _q, _s);
    cyl.setMatrixAt(idx, _m);
  }

  /* place one base plate: p is the backbone end, (0,dy,dz) points from the backbone toward the partner base */
  var _bx = new T.Vector3(), _by = new T.Vector3(), _bz = new T.Vector3();
  var _du = new T.Vector3(), _dn = new T.Vector3(), _dx = new T.Vector3(), _dc = new T.Vector3();
  var upLocal = new T.Vector3(0, 1, 0);
  /* stackA: 0 = bases flat as originally drawn, 1 = bases stacked. stackTo is where the button has sent it. */
  var stackA = 1, stackTo = 1, stkAng = Math.PI / 2, baseC = 0, baseS = 1;
  var _tg = new T.Vector3(), _cp = new T.Vector3();
  /* unit vector from a toward b (falls back to +x if they coincide) */
  function tang(a, b) {
    _tg.subVectors(b, a);
    var l = _tg.length();
    if (l < 1e-5) _tg.set(1, 0, 0); else _tg.multiplyScalar(1 / l);
    return _tg;
  }
  var camLocal = new T.Vector3(0, 0, 1), _pz = new T.Vector3(), _px = new T.Vector3(), _pl = new T.Vector3(), _pm = new T.Vector3();
  /* pyramid centred on p: point along t (toward 3'), one flat face toward the base direction (0,dy,dz) */
  function setPyr(idx, p, t, dy, dz, s) {
    if (s < 0.002) s = 0.0001;
    _pz.set(0, dy, dz);
    _pz.addScaledVector(t, -_pz.dot(t));
    if (_pz.length() < 1e-4) { _pz.set(0, 0, 1); _pz.addScaledVector(t, -t.z); }
    _pz.normalize();
    _px.crossVectors(t, _pz);
    _bx.copy(_px).multiplyScalar(PR * s);
    _by.copy(t).multiplyScalar(PH * s);
    _bz.copy(_pz).multiplyScalar(PR * s);
    _m.makeBasis(_bx, _by, _bz); _m.setPosition(p);
    pyr.setMatrixAt(idx, _m);
  }
  function setPh(idx, p, s) {
    if (s < 0.002) s = 0.0001;
    _s.set(PHR * s, PHR * s, PHR * s);
    _m.compose(p, _qi, _s);
    phos.setMatrixAt(idx, _m);
  }
  /* label floats just in front of its object, turned to face the camera so it never flips or tilts */
  function setLbl(mesh, idx, p, off, s, ar) {
    if (s < 0.002) s = 0.0001;
    _pl.copy(p).addScaledVector(camLocal, off * s);
    _s.set(LBH * ar * s, LBH * s, 1);
    _m.compose(_pl, _rinv, _s);
    mesh.setMatrixAt(idx, _m);
  }
  function orientDecal(dl) {
    var sg = dl.userData.sg, ud = dl.userData;
    _dn.set(sg * baseS, 0, sg * baseC);                       /* tRNA base plates turn about the vertical, like the others */
    var off = ud.th * (1 + 0.7 * baseS) * 0.5 + 0.004;
    dl.position.set(_dn.x * off, -ud.yc, _dn.z * off);
    _du.copy(upLocal).addScaledVector(_dn, -upLocal.dot(_dn));
    var ul = _du.length();
    if (ul < 0.08) _du.set(0, 1, 0); else _du.multiplyScalar(1 / ul);
    _dx.crossVectors(_du, _dn);
    _m.makeBasis(_dx, _du, _dn);
    dl.quaternion.setFromRotationMatrix(_m);
  }
  function setBase(sl, p, dy, dz, s, a) {
    var sp = sl.sp;
    if (s < 0.002) s = 0.0001;
    /* the plate turns about its own rung axis. baseC = 1: broad face along the helix axis (original look).
       baseS = 1: broad face across the axis, so the bases stack like coins. In between it is mid-flip. */
    _bx.set(baseC * sp.w * s, -baseS * dz * sp.w * s, baseS * dy * sp.w * s);
    _by.set(0, dy * s, dz * s);
    var thk = sp.th * (1 + 0.7 * baseS);
    _bz.set(-baseS * thk * s, -baseC * dz * thk * s, baseC * dy * thk * s);
    _m.makeBasis(_bx, _by, _bz);
    _m.setPosition(p);
    plates[sl.g].setMatrixAt(sl.idx, _m);
    /* letters on both faces; a turns the letter's "up" away from the base's own axis */
    var ca = Math.cos(a), sa = Math.sin(a), ls = LS * s;
    var off = (thk * 0.5 + 0.004) * s, yc = sp.yc * s, dm = decals[sl.letter];
    for (var f = 0; f < 2; f++) {
      var sg = f === 0 ? 1 : -1;
      _dn.set(-baseS * sg, -baseC * dz * sg, baseC * dy * sg);  /* normal of this broad face, whichever way the plate is turned */
      /* keep the letter upright on screen: its "up" is the screen's up projected onto this face */
      _du.copy(upLocal).addScaledVector(_dn, -upLocal.dot(_dn));
      var dlen = _du.length();
      if (dlen < 0.08) _du.set(0, ca * dy, ca * dz);          /* face is edge-on, so the choice is invisible */
      else _du.multiplyScalar(1 / dlen);
      _dx.crossVectors(_du, _dn);
      _dc.set(p.x + _dn.x * off, p.y + dy * yc + _dn.y * off, p.z + dz * yc + _dn.z * off);
      _bx.copy(_dx).multiplyScalar(ls); _by.copy(_du).multiplyScalar(ls); _bz.copy(_dn).multiplyScalar(ls);
      _m.makeBasis(_bx, _by, _bz); _m.setPosition(_dc);
      dm.setMatrixAt(sl.d + f, _m);
    }
  }

  /* ---- a faint green cloud under the common part of each amino acid (N, C-alpha, C, O and their hydrogens) ---- */
  var gcAtoms = [], gcBonds = [], gcSet = {};
  (function () {
    var k, q, idx;
    for (k = 0; k < NAA; k++) {
      idx = Prot.idx[k];
      [idx.N, idx.CA, idx.C, idx.O, idx.HN, idx.HA, idx.OXT].forEach(function (q2) { if (q2 >= 0 && !gcSet[q2]) { gcSet[q2] = 1; gcAtoms.push(q2); } });
    }
    Prot.atoms.forEach(function (at, q3) { if (at.h && at.parent >= 0 && gcSet[at.parent] && Prot.atoms[at.parent].name === 'N' && !gcSet[q3]) { gcSet[q3] = 1; gcAtoms.push(q3); } });
    Prot.bonds.forEach(function (bd) { if (gcSet[bd[0]] && gcSet[bd[1]]) gcBonds.push(bd); });
  })();
  var gcMesh = new T.InstancedMesh(planeG, new T.MeshBasicMaterial({ map: cloudTex(70, 235, 115, 0.28), transparent: true, depthWrite: false }), gcAtoms.length + gcBonds.length);
  gcMesh.frustumCulled = false; gcMesh.instanceMatrix.setUsage(T.DynamicDrawUsage); gcMesh.visible = false; gcMesh.renderOrder = 1; content.add(gcMesh);
  var _pq2 = new T.Quaternion();

  /* ---------- draw the peptide ---------- */
  var wp = new Float32Array(NA * 3);
  var _pq = new T.Quaternion(), _pv = new T.Vector3(), _pw = new T.Vector3(), _pd = new T.Vector3();
  var HBT = [0.2, 0.5, 0.8], HBS = [0.6, 0.76, 0.6];
  var TF = 10.293;   /* u at which everything flies apart: 0.3 s after the release factor binds at u = 10.25 */
  var protDrift = new T.Vector3(), protCen = 0;
  function protein(f, any, show, join, rdx, rdy, rdz, scl, rot) {
    var k, q, i3, rg, s0, rq;
    atomMesh.visible = hMesh.visible = bondLines.visible = gcMesh.visible = any;
    if (!any) { hbMesh.visible = false; return; }

    var c = Prot.solve(f), cxm = 0, cym = 0, czm = 0;
    for (k = 0; k < NAA; k++) { q = Prot.idx[k].CA * 3; cxm += c[q]; cym += c[q + 1]; czm += c[q + 2]; }
    cxm /= NAA; cym /= NAA; czm /= NAA;
    _pq.copy(QE).slerp(QH, f);
    var px = lerp(PEX.x, PHX.x, protCen), py = lerp(PEX.y, PHX.y, protCen);
    for (q = 0; q < NA; q++) {
      i3 = q * 3;
      _pv.set(c[i3] - cxm, c[i3 + 1] - cym, c[i3 + 2] - czm).applyQuaternion(_pq).multiplyScalar(SC);
      wp[i3] = _pv.x + px + protDrift.x; wp[i3 + 1] = _pv.y + py + protDrift.y; wp[i3 + 2] = _pv.z + protDrift.z;
    }
    /* an amino acid still arriving on its tRNA is shifted and scaled about its alpha carbon */
    for (k = 0; k < NAA; k++) {
      s0 = scl[k];
      if (!show[k] || (s0 === 1 && rdx[k] === 0 && rdy[k] === 0 && rdz[k] === 0 && rot[k] < 0.001)) continue;
      var cai = Prot.idx[k].CA * 3, cax = wp[cai], cay = wp[cai + 1], caz = wp[cai + 2], cbi = Prot.idx[k].CB;
      rq = null;
      if (rot[k] > 0.001 && cbi >= 0) {
        /* a newly arrived amino acid is turned so its common part faces down and its R-group points up */
        _pd.set(wp[cbi * 3] - cax, wp[cbi * 3 + 1] - cay, wp[cbi * 3 + 2] - caz).normalize();
        _q.setFromUnitVectors(_pd, _up);
        _pq2.identity().slerp(_q, rot[k]); rq = _pq2;
      }
      rg = Prot.resAtoms[k];
      for (q = rg[0]; q <= rg[1]; q++) {
        i3 = q * 3;
        _pv.set(wp[i3] - cax, wp[i3 + 1] - cay, wp[i3 + 2] - caz);
        if (rq) _pv.applyQuaternion(rq);
        wp[i3] = cax + rdx[k] + _pv.x * s0; wp[i3 + 1] = cay + rdy[k] + _pv.y * s0; wp[i3 + 2] = caz + rdz[k] + _pv.z * s0;
      }
    }

    var r, a, pi3, dl;
    for (k = 0; k < heavyOf.length; k++) {
      q = heavyOf[k]; a = Prot.atoms[q].res; i3 = q * 3;
      r = show[a] ? AR * Math.max(scl[a], 0.0001) : 0.0001;
      _pw.set(wp[i3], wp[i3 + 1], wp[i3 + 2]); _s.set(r, r, r); _m.compose(_pw, _qi, _s);
      atomMesh.setMatrixAt(k, _m);
    }
    for (k = 0; k < hydOf.length; k++) {
      q = hydOf[k]; a = Prot.atoms[q]; i3 = q * 3; pi3 = a.parent * 3;
      _pd.set(wp[i3] - wp[pi3], wp[i3 + 1] - wp[pi3 + 1], wp[i3 + 2] - wp[pi3 + 2]);
      dl = _pd.length();
      if (dl < 1e-6) _pd.set(0, 1, 0); else _pd.multiplyScalar(1 / dl);
      _q.setFromUnitVectors(_up, _pd);
      r = show[a.res] ? HR * Math.max(scl[a.res], 0.0001) : 0.0001;
      _pw.set(wp[i3], wp[i3 + 1], wp[i3 + 2]); _s.set(r, r, r); _m.compose(_pw, _q, _s);
      hMesh.setMatrixAt(k, _m);
    }
    atomMesh.instanceMatrix.needsUpdate = true; hMesh.instanceMatrix.needsUpdate = true;
    var gi = 0, gq, gr, gsz;
    for (k = 0; k < gcAtoms.length; k++) {
      gq = gcAtoms[k]; gr = Prot.atoms[gq].res; i3 = gq * 3;
      gsz = show[gr] ? 0.62 * Math.max(scl[gr], 0.0001) : 0.0001;
      _pw.set(wp[i3] - camLocal.x * 0.2, wp[i3 + 1] - camLocal.y * 0.2, wp[i3 + 2] - camLocal.z * 0.2); _s.set(gsz, gsz, 1); _m.compose(_pw, _rinv, _s);
      gcMesh.setMatrixAt(gi++, _m);
    }
    for (k = 0; k < gcBonds.length; k++) {
      gr = gcBonds[k][2]; i3 = gcBonds[k][0] * 3; var j3 = gcBonds[k][1] * 3, gv = gcBonds[k][3] ? (show[gr] && join[gr]) : show[Prot.atoms[gcBonds[k][0]].res];
      gsz = gv ? 0.55 * Math.max(scl[gr], 0.0001) : 0.0001;
      _pw.set((wp[i3] + wp[j3]) / 2 - camLocal.x * 0.2, (wp[i3 + 1] + wp[j3 + 1]) / 2 - camLocal.y * 0.2, (wp[i3 + 2] + wp[j3 + 2]) / 2 - camLocal.z * 0.2);
      _s.set(gsz, gsz, 1); _m.compose(_pw, _rinv, _s);
      gcMesh.setMatrixAt(gi++, _m);
    }
    gcMesh.instanceMatrix.needsUpdate = true;

    /* covalent bonds as gray lines; each peptide bond appears at the moment it forms */
    var b, bd, vis, a1, a2;
    for (b = 0; b < NB; b++) {
      bd = Prot.bonds[b];
      vis = show[bd[2]] && (!bd[3] || join[bd[2]]);
      a1 = bd[0] * 3; a2 = (vis ? bd[1] : bd[0]) * 3;
      bondPos[b * 6] = wp[a1]; bondPos[b * 6 + 1] = wp[a1 + 1]; bondPos[b * 6 + 2] = wp[a1 + 2];
      bondPos[b * 6 + 3] = wp[a2]; bondPos[b * 6 + 4] = wp[a2 + 1]; bondPos[b * 6 + 5] = wp[a2 + 2];
    }
    bondGeo.attributes.position.needsUpdate = true;

    /* hydrogen-bond clouds, between each C=O and the N-H four residues along, fading in as the helix forms */
    var hbOp = E(sub(f, 0.55, 1));
    hbMesh.visible = hbOp > 0.004;
    if (hbMesh.visible) {
      hbMat.opacity = 0.85 * hbOp;
      var n = 0, t, o3, h3;
      for (k = 0; k < Prot.hbPairs.length; k++) {
        o3 = Prot.hbPairs[k][0] * 3; h3 = Prot.hbPairs[k][1] * 3;
        for (t = 0; t < 3; t++) {
          _pw.set(lerp(wp[o3], wp[h3], HBT[t]), lerp(wp[o3 + 1], wp[h3 + 1], HBT[t]), lerp(wp[o3 + 2], wp[h3 + 2], HBT[t]));
          _s.set(HBS[t], HBS[t], 1); _m.compose(_pw, _rinv, _s);
          hbMesh.setMatrixAt(n++, _m);
        }
      }
      hbMesh.instanceMatrix.needsUpdate = true;
    }
  }

  /* ---------- state ---------- */
  var step = 0;
  var P = [0, 0, 0, 0, 0, 0, 0];               /* progress of steps 1..6, each 0..1 */
  var DUR = [0, 3.2, 5, 7, 5.5, 86.9, 10];      /* seconds to play each step forward */
  var spin = 0, autoRot = false, tNow = 0, aT = 0, stopped = false, autoPlay = false, autoGo = false, dirty = true;   /* off by default so the 5' end of the sense strand stays on the left */
  var rotX = 0.28, rotY = 0.65, rotZ = -0.08, zoom = 1,   /* default view: the 5' end (left) is nearer and a little higher, the 3' end farther and a little lower */ vX = 0, vY = 0, lastInteract = -10, autoBlend = 0, lastMove = 0;
  var SW = 1, SH = 1, dist = 14, lastCC = -1;

  var dyD = new Float32Array(N), dzD = new Float32Array(N), dyR = new Float32Array(N), dzR = new Float32Array(N);
  var posA = [], posB = [], tipA = [], tipB = [], rbbP = [], rtipP = [], rS = [], chainP = [], chainOn = [];
  for (i = 0; i < N; i++) {
    posA.push(new T.Vector3()); posB.push(new T.Vector3()); tipA.push(new T.Vector3()); tipB.push(new T.Vector3());
    rbbP.push(new T.Vector3()); rtipP.push(new T.Vector3()); rS.push(0);
  }
  for (i = 0; i < NAA; i++) { chainP.push(new T.Vector3()); chainOn.push(false); }
  var v1 = new T.Vector3(), v2 = new T.Vector3();

  /* ---------- labels that follow 3D points ---------- */
  var TAGS = {};
  var TAG_SUFFIX = {
    above: 'translate(-50%,-100%) translate(0,-8px)',
    below: 'translate(-50%,0) translate(0,8px)',
    right: 'translate(0,-50%) translate(10px,0)',
    left: 'translate(-100%,-50%) translate(-10px,0)'
  };
  [['dna', 'DNA double helix', 'above'], ['sense', 'Sense Strand', 'left'], ['anti', 'Antisense (Template) Strand', 'right'], ['hel', 'Helicase', 'above'],
   ['mrna', 'Sense Strand (mRNA)', 'left'],
   ['a5', '5′', 'left'], ['a3', '3′', 'right'], ['b3', '3′', 'left'], ['b5', '5′', 'right'],
   ['m5', '5′', 'above'], ['m3', '3′', 'above'],
   ['chain', 'Amino acid chain', 'above'], ['prot', 'Protein: alpha helix', 'above']
  ].forEach(function (d) {
    var el = document.createElement('div');
    el.className = 'tag'; el.textContent = d[1];
    stageEl.appendChild(el);
    TAGS[d[0]] = { el: el, suffix: TAG_SUFFIX[d[2]], p: new T.Vector3(), a: 0, shown: false };
  });
  function setTag(k, x, y, z, a) { var t = TAGS[k]; t.p.set(x, y, z); t.a = a; }
  var _tv = new T.Vector3();
  function placeTags() {
    for (var k in TAGS) {
      var t = TAGS[k];
      if (t.a < 0.03) { if (t.shown) { t.el.style.opacity = '0'; t.shown = false; } continue; }
      _tv.copy(t.p); content.localToWorld(_tv); _tv.project(camera);
      if (_tv.z > 1) { if (t.shown) { t.el.style.opacity = '0'; t.shown = false; } continue; }
      var x = (_tv.x * 0.5 + 0.5) * SW, y = (1 - (_tv.y * 0.5 + 0.5)) * SH;
      t.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) ' + t.suffix;
      t.el.style.opacity = t.a.toFixed(2);
      t.shown = true;
    }
  }

  /* ---- reading-frame dividers: thin tan slabs standing between the codons of the mRNA ---- */
  var rnoteEl = document.getElementById('dna-rnote'), lastRN = -1;   /* the ribose / deoxyribose note fades in during transcription and stays */
  var frameMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
  var frameMesh = new T.InstancedMesh(new T.BoxGeometry(0.05, 1, 1), frameMat, NCOD + 1);
  (function () {
    for (var c3 = 0; c3 <= NCOD; c3++) {
      _s.set(1, 1.4, 0.8); _pl.set(xOf(OFF + 3 * c3 - 0.5), YF + 0.35, 0); _m.compose(_pl, _qi, _s);
      frameMesh.setMatrixAt(c3, _m);
      /* tan between codons; green on either side of the start codon, red on either side of the stop codon */
      frameMesh.setColorAt(c3, new T.Color(c3 <= 1 ? 0x2dff75 : (c3 >= NCOD - 1 ? 0xff3232 : 0x9a8467)));
    }
    frameMesh.instanceColor.needsUpdate = true;
    frameMesh.frustumCulled = false; frameMesh.visible = false; content.add(frameMesh);
  })();
  /* ---------- the per-frame scene update ---------- */
  var readoutState = { made: 0, u: 0, p3: 0, p5: 0, p6: 0 };

  /* ---------- little helpers for the translation choreography ---------- */
  function rnd(a, b) { var q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); }
  var _j = new T.Vector3();
  /* smooth, never-repeating-looking thermal jiggle from a few incommensurate sine waves */
  function jit(seed, t, amp) {
    _j.set(
      Math.sin(t * 2.1 + seed * 1.3) + 0.6 * Math.sin(t * 5.3 + seed * 2.9) + 0.3 * Math.sin(t * 11.7 + seed * 4.1),
      Math.sin(t * 1.7 + seed * 2.3 + 1.0) + 0.6 * Math.sin(t * 6.1 + seed * 1.1) + 0.3 * Math.sin(t * 9.9 + seed * 3.7),
      Math.sin(t * 2.6 + seed * 0.7 + 2.0) + 0.6 * Math.sin(t * 4.7 + seed * 3.3) + 0.3 * Math.sin(t * 12.9 + seed * 1.9)
    ).multiplyScalar(amp / 1.9);
    return _j;
  }
  /* draws a factor with its labels. hy runs 0 to 1 after the GTP splits; fl is the red flash beneath it */
  function factorDraw(F, a, hy, fl) {
    if (a < 0.01) { F.g.visible = false; F.name.visible = F.gtp.visible = F.gdp.visible = F.pi.visible = F.flash.visible = F.flash2.visible = F.flash3.visible = false; return; }
    F.g.visible = true; F.m.opacity = 0.5 * a;
    var p = F.g.position, sz = F.size, ux = upLocal.x, uy = upLocal.y, uz = upLocal.z, rx = rtLocal.x, rz = rtLocal.z;
    var fz = camLocal.z * 0.45, fx = camLocal.x * 0.45, fy = camLocal.y * 0.45, hs = E(hy), sw = E(sub(hy, 0, 0.1));
    var dn = -(sz * 0.92);                          /* the GTP sits on the protein's surface, not beside it */
    showBill(F.name, p.x + ux * (sz + 0.12) + fx, p.y + uy * (sz + 0.12) + fy, p.z + uz * (sz + 0.12) + fz, a * 0.9, F.name.userData.w, F.name.userData.h);
    showBill(F.gtp, p.x + ux * dn + fx, p.y + uy * dn + fy, p.z + uz * dn + fz, a * (1 - sw), F.gtp.userData.w, F.gtp.userData.h);
    showBill(F.gdp, p.x + ux * dn - rx * 0.18 * hs + fx, p.y + uy * dn + fy, p.z + uz * dn - rz * 0.18 * hs + fz, a * sw, F.gdp.userData.w, F.gdp.userData.h);
    var px2 = 0.5 + 1.5 * hs, py2 = dn + 0.8 * hs;
    showBill(F.pi, p.x + rx * px2 + ux * py2 + fx, p.y + uy * py2 + fy, p.z + rz * px2 + uz * py2 + fz, a * sw * (1 - E(sub(hy, 0.45, 1))), F.pi.userData.w, F.pi.userData.h);
    var fk, fb = [F.flash, F.flash2, F.flash3], fm = [1, 0.7, 0.45], fsz;
    for (fk = 0; fk < 3; fk++) {
      fsz = (1.5 + 1.3 * fl) * fm[fk];
      showBill(fb[fk], p.x + ux * (dn - 0.1) - camLocal.x * 0.3, p.y + uy * (dn - 0.1) - camLocal.y * 0.3, p.z + uz * (dn - 0.1) - camLocal.z * 0.3, fl * a, fsz, fsz);
    }
  }

  function update(dt) {
    var p1 = P[1], p2 = P[2], p3 = P[3], p4 = P[4], p5 = P[5], p6 = P[6];
    stkAng = stackA * Math.PI / 2; baseC = Math.cos(stkAng); baseS = Math.sin(stkAng);
    var zb = E(sub(p4, 0.7, 1));
    var tw = 1 - E(p1) * (1 - zb);
    if (tw > 0.999 && autoRot) spin = (spin + dt * 0.8) % 6.283185;
    var q2 = E(sub(p2, 0.12, 1)), q4 = E(sub(p4, 0.45, 0.95));
    var x, th, cy, sz, sep, rad, rin, k;
    var dv = 1 - E(sub(p5 * 12.414, 0, 0.15));              /* the DNA stays in the nucleus, so it shrinks away when translation starts */

    /* DNA */
    for (i = 0; i < N; i++) {
      x = xOf(i);
      th = (i * TWIST + spin) * tw; cy = Math.cos(th); sz = Math.sin(th);
      sep = E((q2 * (N + WV) - i) / WV) * (1 - E((q4 * (N + WV) - i) / WV));
      rad = R + GAP * sep;
      posA[i].set(x, rad * cy, rad * sz); posB[i].set(x, -rad * cy, -rad * sz);
      dyD[i] = cy; dzD[i] = sz;
      setBase(slotA[i], posA[i], -cy, -sz, dv, Math.PI);
      setBase(slotB[i], posB[i], cy, sz, dv, 0);
    }

    /* sugars and phosphates: the coding strand runs 5' to 3' toward +x, the template strand the opposite way */
    for (i = 0; i < N; i++) {
      var ia = Math.max(i - 1, 0), ib = Math.min(i + 1, N - 1);
      setPyr(i, posA[i], tang(posA[ia], posA[ib]), -dyD[i], -dzD[i], dv);
      setPyr(N + i, posB[i], tang(posB[ib], posB[ia]), dyD[i], dzD[i], dv);
      setLbl(lblDR, i, posA[i], 0.15, dv, 1.5);
      setLbl(lblDR, N + i, posB[i], 0.15, dv, 1.5);
    }
    for (i = 0; i < N - 1; i++) {
      _pm.addVectors(posA[i], posA[i + 1]).multiplyScalar(0.5);
      setPh(i, _pm, dv); setLbl(lblP, i, _pm, 0.11, dv, 1);
      _pm.addVectors(posB[i], posB[i + 1]).multiplyScalar(0.5);
      setPh(N - 1 + i, _pm, dv); setLbl(lblP, N - 1 + i, _pm, 0.11, dv, 1);
    }

    /* helicase ring rides the unzipping front */
    var hs = E(Math.min(p2 * 10, (1 - p2) * 8));
    var hx = xOf(clamp(q2 * (N + WV) - WV * 0.35, -1, N));
    heliG.visible = hs > 0.01;
    heliG.position.set(hx, 0, 0); heliG.scale.setScalar(hs > 0.01 ? hs : 0.01);

    /* polymerase rides the template while mRNA is built */
    var fi3 = clamp((p3 - 0.09) / 0.91, 0, 1) * (N + 2) - 1;   /* the polymerase settles on first, then copying begins */
    var ps = E(Math.min(p3 * 11, (1 - p3) * 8));
    var px = xOf(clamp(fi3, 0, N - 1));
    poly.visible = ps > 0.01;
    poly.position.set(px, -0.55, 0); poly.scale.set(0.95 * ps + 0.001, 1.15 * ps + 0.001, 1.1 * ps + 0.001);

    /* mRNA: built beside the template, then peeled off to its free position */
    var r4 = E(sub(p4, 0, 0.55));
    var rmf = 1, drop = 16 * E(sub(p6, 0, 0.8)), made = 0, j, s, rj, ax, ay, az, dy, dz;
    for (j = 0; j < N; j++) {
      s = E(fi3 - j + 1);
      if (s > 0.001) made = j + 1;
      rj = E(r4 * 1.6 - 0.6 * j / (N - 1));
      ax = xOf(j); ay = posB[j].y + 2 * R + 0.7 * (1 - s); az = 1.4 * (1 - s);
      _p.set(lerp(ax, xOf(j), rj), lerp(ay, YF, rj) - drop, lerp(az, 0, rj) + 2 * Math.sin(Math.PI * rj));
      dy = -Math.cos(Math.PI * rj); dz = Math.sin(Math.PI * rj);
      rbbP[j].copy(_p);
      rS[j] = s * rmf;                       /* the mRNA fades away during the fold */
      dyR[j] = dy; dzR[j] = dz;
      if (s * rmf < 0.002) setBase(slotR[j], rbbP[j], dy, dz, 0, 0);
      else setBase(slotR[j], rbbP[j], dy, dz, s * rmf, Math.PI * (1 - rj));
    }
    for (j = 0; j < N - 1; j++) {
      var ls = Math.min(rS[j], rS[j + 1]);
      _pm.addVectors(rbbP[j], rbbP[j + 1]).multiplyScalar(0.5);
      setPh(2 * (N - 1) + j, _pm, ls); setLbl(lblP, 2 * (N - 1) + j, _pm, 0.11, ls, 1);
    }
    /* mRNA grows 5' to 3', so its pyramids point the same way as the coding strand (+x) */
    for (j = 0; j < N; j++) {
      var n1 = (j < N - 1 && (rS[j + 1] > 0.3 || rmf < 1)) ? j + 1 : j, n0 = j > 0 ? j - 1 : j;
      setPyr(2 * N + j, rbbP[j], tang(rbbP[n0], rbbP[n1]), dyR[j], dzR[j], rS[j]);
      setLbl(lblR, j, rbbP[j], 0.15, rS[j], 1);
    }

    /* ---------- translation ----------
       u counts cycles: 0 to 1 initiation, then nine elongation cycles (1 to 10), then termination (10 to 12).
       One u-unit is 7 s. Every dynamic event starts at least 0.3 s after the start of any other, except that the wiggle starts with the flash that causes it.
         0.000 EF-Tu carries a charged tRNA in   0.286 GTP hydrolysis: yellow flash AND the 0.7 s wiggle begin together   0.371 EF-Tu lets go and leaves
         0.471 yellow energy flash, peptide bond forms and water leaves, all together   0.586 amino acid swings into the chain   0.643 EF-G arrives from below
         (at u = 10.293, 0.3 s after the release factor binds at 10.25, the subunits, tRNAs, release factor and chain all fly apart together)
         0.743 EF-G's GTP splits: yellow flash and the ribosome ratchets one codon together   0.800 old E-site tRNA ejected   0.914 EF-G leaves downward   1.000 next tRNA arrives */
    var LEAD = 0.2, SCAN = 0.5, U = LEAD + SCAN + 11.714, uu = p5 * U, uuL = uu - LEAD, u = uuL - SCAN;   /* u < 0: the assembled ribosome scans in from the 5' end and locks onto the start codon */
    rtLocal.set(1, 0, 0).applyQuaternion(_rinv);
    var rIdx = 0, jj, sj;
    if (u >= 10) rIdx = 9;
    else if (u >= 1) { jj = Math.floor(u) - 1; sj = u - 1 - jj; rIdx = jj + E(sub(sj, 0.743, 0.814)); }
    var xr = cx(rIdx), scn = clamp(uuL / SCAN, 0, 1), lock = E(sub(scn, 0.9, 1)), rbump = 0;
    if (u < 0) {
      var qn = clamp(scn / 0.8, 0, 1) * 6, qi = Math.min(Math.floor(qn), 5), qf = qn - qi, x0s = xOf(0) - 3.4;
      xr = x0s + (cx(0) - x0s) * (qi + E(sub(qf, 0.5, 1))) / 6;                       /* ratchets forward in small steps, pausing between them */
      rbump = E(sub(qf, 0.3, 0.55)) * (1 - E(sub(qf, 0.55, 0.9))) * (1 - lock);       /* the small subunit lurches ahead of the large one at each step */
    }
    var ra = 1 + 0.05 * Math.sin(Math.PI * sub(u, 0.05, 0.3)), det = E(sub(u, TF, TF + 0.9));   /* a small pulse as it locks on */
    var rfade = E(sub(uu, 0.09, 0.2)) * (1 - E(sub(det, 0.1, 1)));
    var gapL = 0.45 * (1 - lock), gapS = 0.4 * (1 - lock);                              /* loosely open while scanning, clamped shut at the start codon */
    var xs = xr + 12 * det;                          /* the subunits slide off toward the 3' end of the mRNA, one up and one down */

    /* the two ribosomal subunits clamp the mRNA; at the stop codon they drift off into the distance */
    ribL.visible = ribS.visible = rfade > 0.01;
    var sL = ra * (1 - 0.25 * det);
    var xL = xs - 0.12 * rbump, yL = YF + 2.93 + gapL + 3.6 * det;     /* the large subunit, now about 14% larger; its lower edge is where it always was */
    ribL.position.set(xL, yL, 0);
    ribL.scale.set(2.05 * sL + 0.001, 1.38 * sL + 0.001, 1.7 * sL + 0.001);
    ribL.material.opacity = 0.2 * rfade;
    ribS.position.set(xs + 0.26 * rbump, YF - 0.35 - gapS - 3.2 * det, 0);
    ribS.scale.set(1.65 * sL + 0.001, 1.4 * sL + 0.001, 1.05 * sL + 0.001);
    ribS.material.opacity = 0.26 * rfade;

    /* E, P and A site shading, and the Ribosome label across the top; they stay with the large subunit */
    var siteA = rfade;
    for (k = 0; k < 3; k++) {
      /* each site sits exactly over its codon (between that codon's two reading-frame planes), rides with the large subunit and scales with it */
      var sxk = xs + (k - 1) * 3 * SP * sL, syk = yL - 1.03 * sL, sOn = siteA > 0.01, ii;
      siteMat[k].opacity = Math.min(1, siteA) * 0.36;
      for (ii = 0; ii < siteSl[k].length; ii++) {
        var sm = siteSl[k][ii];
        sm.visible = sOn;
        if (ii < SITE_FACE.length) { sm.position.set(sxk, syk, SITE_FACE[ii] * sL); sm.scale.set(1.02 * sL, 4.0 * sL, 1); }
        else { sm.position.set(sxk + SITE_CROSS[ii - SITE_FACE.length] * sL, syk, 0); sm.scale.set(0.95 * sL, 4.0 * sL, 1); }
      }
      showBill(badgeBill[k], xs + (k - 1) * 3 * SP + camLocal.x * 0.5, YF - 0.62 - gapS - 3.2 * det + camLocal.y * 0.5, camLocal.z * 0.5, siteA, 0.5, 0.5);
    }
    showBill(ribLabel, xs + camLocal.x * 0.5, YF - 1.35 - gapS - 3.2 * det + camLocal.y * 0.5, camLocal.z * 0.5, siteA * 0.85, ribLabel.userData.w, ribLabel.userData.h);

    /* charged tRNAs: each appears from nowhere, diffuses to its site, and is flung off two body-lengths from the E site */
    var show = [], join = [], rdx = [], rdy = [], rdz = [], scl = [], rot = [], any = false, c, o, t0, dA, a, ea, te, dE, ee, eE, al, sx;
    for (c = 0; c < NAA; c++) {
      o = trs[c];
      t0 = c === 0 ? 0.15 : c; dA = c === 0 ? 0.35 : 0.2;
      a = clamp((u - t0) / dA, 0, 1); ea = E(a);
      te = c < 8 ? c + 2.8 : TF;
      dE = c < 8 ? 0.28 : 0.4;
      ee = clamp((u - te) / dE, 0, 1); eE = E(ee);
      al = (u > t0 ? E(sub(a, 0, 0.35)) : 0) * (1 - E(sub(ee, 0.25, 0.9)));
      sx = rnd(c, 4) < 0.5 ? -1 : 1;
      var arrX = sx * (2.0 + 1.8 * rnd(c, 1)) * (1 - ea), arrY = (1.6 + 1.8 * rnd(c, 2)) * (1 - ea), arrZ = -(2.5 + 2.0 * rnd(c, 3)) * (1 - ea);
      jit(c, aT, 0.24 * (1 - ea));
      arrX += _j.x; arrY += _j.y; arrZ += _j.z;
      /* right after EF-Tu's GTP flash (u - c = 0.33), the newly delivered tRNA wiggles back and forth five times over about 0.7 s
         (0.167 of a codon step at 56 s per 13.4 steps), pivoting at its anticodon, as the pairing is tested; the amino acid on its acceptor end swings with it */
      var wtau = c >= 1 ? clamp((u - c - 0.286) / 0.1, 0, 1) : 0, wig = (wtau > 0 && wtau < 1) ? 0.2 * Math.sin(Math.PI * wtau) * Math.sin(6.2831853 * 5 * wtau) : 0;
      var wob = _j.x * 0.5 + wig, wob2 = _j.y * 0.5;
      show[c] = u > t0 ? 1 : 0; any = any || show[c] === 1;
      join[c] = (c === 0 || u >= c + 0.471) ? 1 : 0;
      scl[c] = u > t0 ? Math.max(E(sub(a, 0, 0.35)), 0.0001) : 0.0001;
      rot[c] = c === 0 ? 1 - E(sub(u, 0.6, 0.72)) : (u < c ? 1 : 1 - E(sub(u - c, 0.586, 0.657)));
      rdx[c] = (a < 1 ? arrX : 0) - 2.7 * Math.sin(wig); rdy[c] = (a < 1 ? arrY : 0) + 2.7 * (Math.cos(wig) - 1); rdz[c] = a < 1 ? arrZ : 0;
      if (al > 0.01) {
        jit(c + 30, aT, 0.2 * eE);
        o.g.position.set(cx(c) + arrX - eE * 3.0 + _j.x, YF + 2 * R + arrY + eE * 2.4 + _j.y, arrZ - eE * 3.8 + _j.z);
        o.g.rotation.set(wob2, 0, wob);
        o.label.quaternion.copy(o.g.quaternion).conjugate().multiply(_rinv);
        o.label.position.set(camLocal.x * 0.3, 0.82 + camLocal.y * 0.3, camLocal.z * 0.3);
        setTRNAAlpha(o, al);
        for (k = 0; k < o.plates.length; k++) {
          o.plates[k].rotation.y = stkAng;
          o.plates[k].scale.z = o.plates[k].userData.th * (1 + 0.7 * baseS);
        }
        for (k = 0; k < o.decals.length; k++) orientDecal(o.decals[k]);
      } else setTRNAAlpha(o, 0);
    }
    /* the release factor: a tRNA look-alike that reads the stop codon */
    a = clamp((u - 10) / 0.25, 0, 1); ea = E(a);
    ee = clamp((u - TF) / 0.5, 0, 1); eE = E(ee);
    al = (u > 10 ? E(sub(a, 0, 0.35)) : 0) * (1 - E(sub(ee, 0.2, 0.9)));
    jit(77, aT, 0.24 * (1 - ea) + 0.2 * eE);
    if (al > 0.01) {
      rf.g.position.set(cx(10) + 2.2 * (1 - ea) + 2.6 * eE + _j.x, YF + 2 * R + 1.8 * (1 - ea) + 2.6 * eE + _j.y, 3.0 * (1 - ea) - 3.5 * eE + _j.z);
      rf.g.rotation.set(_j.y * 0.5, 0, _j.x * 0.5);
      setTRNAAlpha(rf, al);
      rf.label.quaternion.copy(rf.g.quaternion).conjugate().multiply(_rinv);
      rf.label.position.set(camLocal.x * 0.3, 0.82 + camLocal.y * 0.3, camLocal.z * 0.3);
    } else setTRNAAlpha(rf, 0);

    /* energy stored in the aminoacyl bond (red cloud), which flashes when the peptide bond forms */
    var ec = u < 1 ? 0 : clamp(Math.floor(u), 1, 9), es = u - ec, eop = 0, esz = 1.1, atk, dec;
    if (u < 1) eop = 0.5 * E(sub(u, 0.25, 0.45)) * (1 - E(sub(u, 0.76, 0.92)));
    else if (u < 10) {
      if (es < 0.471) eop = 0.55 * E(sub(es, 0.06, 0.2));
      else {
        atk = clamp((es - 0.471) / 0.02, 0, 1); dec = 1 - E(clamp((es - 0.491) / 0.035, 0, 1));
        eop = (0.55 + 0.75 * atk) * dec; esz = 1.1 + 0.8 * atk * dec;
      }
    }
    if (eop > 0.01 && trs[ec].g.visible) {
      showBill(eCloud, trs[ec].g.position.x - camLocal.x * 0.3, trs[ec].g.position.y + 2.55 - camLocal.y * 0.3, trs[ec].g.position.z - camLocal.z * 0.3, eop * trs[ec].a, esz, esz);
    } else eCloud.visible = false;

    /* reading-frame dividers: in once the mRNA is free and still, out once the protein is finished */
    var fa = E(sub(p4, 0.9, 1)) * (1 - E(sub(u, 11.3, 11.714)));
    frameMesh.visible = fa > 0.01; frameMat.opacity = 0.5 * fa;
    var rn = E(sub(p3, 0.35, 0.55));
    if (Math.abs(rn - lastRN) > 0.004) { rnoteEl.style.opacity = rn.toFixed(3); lastRN = rn; }
    var hl = (step >= 5 && P[5] === 0 && P[4] >= 1) ? holdT : -1, hOut = 1 - E(sub(hl, 10.6, 11.2)), ta = hl < 0 ? 0 : E(sub(hl, 0.5, 1.1)) * hOut, la = hl < 0 ? 0 : E(sub(hl, 2.6, 3.1)) * hOut, lb = hl < 0 ? 0 : E(sub(hl, 6.1, 6.6)) * hOut;
    showBill(startLab, cx(0), YF - 0.64, 0.5, la, startLab.userData.w, startLab.userData.h);
    showBill(frameNote, cx(5), YF - 1.5, 0.5, ta, frameNote.userData.w, frameNote.userData.h);
    showBill(stopLab, cx(10), YF - 0.64, 0.5, lb, stopLab.userData.w, stopLab.userData.h);

    /* the factors */
    var fc = u < 1 ? 1 : clamp(Math.floor(u), 1, 9), fs = u - fc;
    var tuOn = u >= 1 && u < 10 && fs < 0.443, gOn = u >= 1 && u < 10 && fs >= 0.63;
    if (tuOn) {
      var tp = trs[fc].g.position, ta = trs[fc].a * E(sub(fs, 0, 0.1)) * (1 - E(sub(fs, 0.371, 0.443))), lv = E(sub(fs, 0.371, 0.443));
      jit(88 + fc, aT, 0.1);
      /* EF-Tu holds the charged tRNA by its acceptor end and carries it in; after GTP hydrolysis it lets go and drifts away */
      efTu.g.position.set(tp.x + 0.8 + 1.3 * lv + _j.x, tp.y + 1.75 + 2.2 * lv + _j.y, tp.z - 0.9 - 0.6 * lv + _j.z);
      factorDraw(efTu, ta, clamp((fs - 0.286) / 0.14, 0, 1), fs < 0.286 ? 0 : clamp((fs - 0.286) / 0.014, 0, 1) * (1 - E(clamp((fs - 0.3) / 0.07, 0, 1))) * 0.75);
    } else factorDraw(efTu, 0, 0, 0);
    if (gOn) {
      var ga = E(sub(fs, 0.643, 0.729)), gl = E(sub(fs, 0.914, 1.0));
      jit(99 + fc, aT, 0.2 * (1 - ga) + 0.06);
      /* EF-G docks low, on the small subunit at the A-site side beside the mRNA, well away from where EF-Tu works up by the large subunit */
      efG.g.position.set(xr + 1.2 + 0.5 * (1 - ga) + 0.5 * gl + _j.x, YF - 0.75 - 3.6 * (1 - ga) - 3.6 * gl + _j.y, -1.35 - 0.6 * (1 - ga) - 0.6 * gl + _j.z);   /* rises in from below and drops out below, in plain view, not from behind */
      factorDraw(efG, ga * (1 - E(sub(fs, 0.94, 1.0))) * rfade, clamp((fs - 0.743) / 0.14, 0, 1),
        fs < 0.743 ? 0 : clamp((fs - 0.743) / 0.014, 0, 1) * (1 - E(clamp((fs - 0.757) / 0.04, 0, 1))));
    } else factorDraw(efG, 0, 0, 0);

    /* the polypeptide: every atom, delivered on its tRNA, joined at the peptide bond, then folded into an alpha helix */
    var f = E(sub(p6, 0, 0.95));
    protCen = E(p6);   /* the chain glides slowly to center stage while it folds */
    protDrift.set(0, 0.45, 1.1).multiplyScalar(E(sub(u, TF, TF + 0.7)) * (1 - protCen));   /* the finished chain drifts off with everything else at release, then settles into its fold */
    protein(f, any, show, join, rdx, rdy, rdz, scl, rot);

    /* water leaves each new peptide bond, with a pale blue cloud behind it, and falls off the bottom of the screen */
    for (c = 1; c < NAA; c++) {
      var tt = (u - (c + 0.471)) / 0.657, wg = waters[c % 3], wc = waterCloud[c % 3];
      if (tt <= 0 || tt >= 1 || !any) { if (wg.userData.c === c || wg.userData.c === undefined) { wg.visible = false; wc.visible = false; } continue; }
      wg.userData.c = c;
      var i1 = Prot.idx[c - 1].C * 3, i2n = Prot.idx[c].N * 3, fall = 15 * Math.pow(tt, 1.5), wa = E(sub(tt, 0, 0.08)) * (1 - E(sub(tt, 0.88, 1)));
      wg.visible = true;
      wg.position.set((wp[i1] + wp[i2n]) / 2 + 0.5 * tt * (rnd(c, 9) - 0.5) + upLocal.x * fall + camLocal.x * 0.5,
                      (wp[i1 + 1] + wp[i2n + 1]) / 2 + upLocal.y * fall + camLocal.y * 0.5,
                      (wp[i1 + 2] + wp[i2n + 2]) / 2 + upLocal.z * fall + camLocal.z * 0.5);
      wg.rotation.set(tt * 7, tt * 11, tt * 5);
      wg.scale.setScalar(Math.max(0.0001, (0.35 + 0.65 * E(sub(tt, 0, 0.1))) * (1 - E(sub(tt, 0.9, 1)) * 0.9)));
      showBill(wc, wg.position.x - camLocal.x * 0.95, wg.position.y - camLocal.y * 0.95, wg.position.z - camLocal.z * 0.95, wa, 2.6, 2.6);
    }
    for (var pg in plates) plates[pg].instanceMatrix.needsUpdate = true;
    for (var dg in decals) decals[dg].instanceMatrix.needsUpdate = true;
    pyr.instanceMatrix.needsUpdate = true; phos.instanceMatrix.needsUpdate = true;
    lblR.instanceMatrix.needsUpdate = true; lblDR.instanceMatrix.needsUpdate = true; lblP.instanceMatrix.needsUpdate = true;

    /* labels */
    setTag('dna', 0, 1.1, 0, 1 - E(sub(p1, 0.2, 0.5)));
    /* strand-identity labels ride on the DNA strands for as long as the DNA is on stage */
    /* out beyond the ends of the strands (past the 5'/3' tags), so they never sit over any part of a strand */
    setTag('sense', posA[0].x - 1.0, posA[0].y, posA[0].z, dv);
    setTag('anti', posB[N - 1].x + 1.0, posB[N - 1].y, posB[N - 1].z, dv);
    var ea = 1 - E(sub(p4, 0.15, 0.6));
    setTag('a5', posA[0].x, posA[0].y, posA[0].z, ea);
    setTag('a3', posA[N - 1].x, posA[N - 1].y, posA[N - 1].z, ea);
    setTag('b3', posB[0].x, posB[0].y, posB[0].z, ea);
    setTag('b5', posB[N - 1].x, posB[N - 1].y, posB[N - 1].z, ea);
    var ma = 1 - E(sub(p5 * 12.414, 0.045, 0.15));
    setTag('m5', rbbP[0].x, rbbP[0].y + 0.3, rbbP[0].z, E(rS[0]) * ma);
    setTag('m3', rbbP[N - 1].x, rbbP[N - 1].y + 0.3, rbbP[N - 1].z, E(rS[N - 1]) * ma);
    setTag('hel', hx, 1.35, 0, hs);
    showBill(polLabel, px + upLocal.x * 0.95 + camLocal.x * 0.62, -0.55 + upLocal.y * 0.95 + camLocal.y * 0.62, upLocal.z * 0.95 + camLocal.z * 0.62, ps, polLabel.userData.w, polLabel.userData.h);
    setTag('mrna', rbbP[0].x - 0.9, rbbP[0].y - 0.1, rbbP[0].z, E(sub(p3, 0.2, 0.28)) * (1 - E(sub(p6, 0.6, 0.9))));
    setTag('chain', cx(0), YC + 2.1, 0, E(sub(u, 0.82, 0.92)) * (1 - E(sub(p6, 0.07, 0.2))));
    setTag('prot', 0, YC + 2.1, 0, E(sub(p6, 0.8, 1)));

    /* camera framing follows progress, so it reverses cleanly */
    var fy = -1.9 * E(p4) - 0.95 * E(p5) + 1.65 * E(p6);
    content.position.set(0, -fy + 1.1, 0);          /* everything rides a little high, clear of the readout at the bottom */
    dist = 14 + 1.5 * E(p4) + 0.5 * E(p5) - 4 * E(p6);

    readoutState.made = made; readoutState.u = u;
    readoutState.p3 = p3; readoutState.p5 = p5; readoutState.p6 = p6;
  }

  /* ---------- progress through the steps, one after another ---------- */
  var holdT = 0;                                 /* a two-second pause once the reading-frame planes are in view, before translation starts */
  function advance(dt) {
    var moving = false, k;
    for (k = 6; k > step; k--) {
      if (P[k] > 0) { P[k] = Math.max(0, P[k] - dt / (DUR[k] * 0.45)); if (k === 5 && P[5] === 0) holdT = 0; return true; }
    }
    for (k = 1; k <= step; k++) {
      if (P[k] < 1) {
        if (k === 5 && P[5] === 0 && holdT < HOLD) { holdT += dt; return true; }
        P[k] = Math.min(1, P[k] + dt / DUR[k]); moving = true; break;
      }
    }
    return moving;
  }

  /* ---------- panel UI ---------- */
  var elSteps = document.getElementById('dna-steps'), elWhere = document.getElementById('dna-where');
  var elTitle = document.getElementById('dna-title'), elText = document.getElementById('dna-text');
  var btnBack = document.getElementById('dna-back'), btnNext = document.getElementById('dna-next');
  var btnReplay = document.getElementById('dna-replay'), btnSpin = document.getElementById('dna-spin');
  var elStatus = document.getElementById('dna-status'), elStrip = document.getElementById('dna-strip');
  var stepBtns = [], bars = [], lastBar = [];
  STEPS.forEach(function (s, k) {
    var li = document.createElement('li');
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'step-btn';
    b.setAttribute('aria-label', 'Step ' + (k + 1) + ': ' + s.name);
    b.innerHTML = '<span class="bar"><i></i></span><span class="lbl"><b>' + (k + 1) + '</b><span class="lt">' + s.name + '</span></span>';
    b.addEventListener('click', function () { jumpTo(k); });
    li.appendChild(b); elSteps.appendChild(li);
    stepBtns.push(b); bars.push(b.querySelector('i')); lastBar.push(-1);
  });
  function paintBars() {
    for (var k = 0; k < bars.length; k++) {
      var v = k === 0 ? 1 : P[k];
      if (Math.abs(v - lastBar[k]) > 0.004) { bars[k].style.transform = 'scaleX(' + v.toFixed(3) + ')'; lastBar[k] = v; }
    }
  }
  function ui() {
    var s = STEPS[step];
    elWhere.textContent = s.where; elTitle.textContent = s.title; elText.textContent = s.text;
    stepBtns.forEach(function (b, k) { if (k === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    btnBack.disabled = step === 0; btnReplay.disabled = step === 0;
    btnNext.textContent = step < STEPS.length - 1 ? 'Next: ' + STEPS[step + 1].name : 'Start over';
    var ph = document.getElementById('dna-phase');
    lines(document.getElementById('dna-phT'), PT[step]);
    lines(document.getElementById('dna-phS'), PHASE[step]);
    ph.classList.remove('in'); void ph.offsetWidth; ph.classList.add('in');
    ph.setAttribute('aria-hidden', 'true');
    var tch = document.getElementById('dna-teach');   /* the Teaching Model note is up for phases 1 to 4 only */
    if (step >= 4) tch.classList.remove('on'); else if (introUp === false) tch.classList.add('on');
    poke();
  }
  var intro = document.getElementById('dna-intro'), introUp = true, introTimer = 0;
  function closeIntro() {
    if (!introUp) return; introUp = false; intro.classList.add('gone'); if (step < 4) document.getElementById('dna-teach').classList.add('on');
    introTimer = setTimeout(function () { intro.style.display = 'none'; }, 900);
    poke();
  }
  document.getElementById('dna-introGo').addEventListener('click', closeIntro);
  /* back to the title page: reset the animation, the view and the auto-rotate default, and show the title card again */
  function goHome() {
    toggleScale(false);
    jumpTo(0); holdT = 0;
    resetView(); autoRot = false; btnSpin.setAttribute('aria-pressed', 'false');
    clearTimeout(introTimer); intro.style.display = '';
    void intro.offsetWidth; intro.classList.remove('gone'); introUp = true;
    document.getElementById('dna-teach').classList.remove('on');
    try { document.getElementById('dna-introGo').focus({ preventScroll: true }); } catch (e) {}
    poke();
  }
  document.getElementById('dna-homeBtn').addEventListener('click', goHome);
  /* keep the text panel the same height for every step, so the stage (and the picture on it) never resizes when the step changes */
  var copyEl = root.querySelector('.copy'), fixT = 0;
  function fixCopyHeight() {
    var tt = elTitle.textContent, tw = elText.textContent, ww = elWhere.textContent, mx = 0, k;
    copyEl.style.minHeight = '0px';
    for (k = 0; k < STEPS.length; k++) {
      elWhere.textContent = STEPS[k].where; elTitle.textContent = STEPS[k].title; elText.textContent = STEPS[k].text;
      mx = Math.max(mx, copyEl.offsetHeight);
    }
    elWhere.textContent = ww; elTitle.textContent = tt; elText.textContent = tw;
    copyEl.style.minHeight = mx + 'px';
  }
  window.addEventListener('resize', function () { clearTimeout(fixT); fixT = setTimeout(fixCopyHeight, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fixCopyHeight);
  setTimeout(fixCopyHeight, 0);
  var scaleCard = document.getElementById('dna-scaleCard'), scaleBtn = document.getElementById('dna-scaleBtn');
  function toggleScale(on) { scaleCard.hidden = !on; scaleBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  scaleBtn.addEventListener('click', function () { toggleScale(scaleCard.hidden); });
  document.getElementById('dna-scaleX').addEventListener('click', function () { toggleScale(false); });
  var btnStop = document.getElementById('dna-stopBtn');
  function setStopped(b) {
    stopped = b; btnStop.textContent = b ? 'Resume' : 'Stop'; btnStop.setAttribute('aria-pressed', b ? 'true' : 'false');
    btnStop.classList.toggle('stopped', b); poke();
  }
  btnStop.addEventListener('click', function () { setStopped(!stopped); });
  var btnPlay = document.getElementById('dna-playBtn');
  function setPlay(b) { autoPlay = b; btnPlay.textContent = b ? 'Playing\u2026' : 'Play all'; btnPlay.setAttribute('aria-pressed', b ? 'true' : 'false'); poke(); }
  btnPlay.addEventListener('click', function () {
    if (autoPlay) { setPlay(false); return; }
    closeIntro(); jumpTo(0); autoGo = true; goTo(1); autoGo = false; setPlay(true);   /* plays all seven phases straight through from the start */
  });
  function goTo(n) { if (!autoGo) setPlay(false); setStopped(false); step = clamp(n, 0, STEPS.length - 1); if (step < 5) holdT = 0; ui(); }
  /* jump straight to the start of a phase: earlier phases are already finished, this one plays from its beginning */
  function jumpTo(n) { if (!autoGo) setPlay(false); setStopped(false); n = clamp(n, 0, STEPS.length - 1); for (var j = 1; j <= 6; j++) P[j] = j < n ? 1 : 0; if (n <= 5) holdT = 0; step = n; ui(); }
  btnNext.addEventListener('click', function () { goTo(step < STEPS.length - 1 ? step + 1 : 0); });
  btnBack.addEventListener('click', function () { goTo(step - 1); });
  btnReplay.addEventListener('click', function () { setStopped(false); for (var k = step; k <= 6; k++) if (k >= 1) P[k] = 0; if (step <= 5) holdT = 0; poke(); });
  btnSpin.addEventListener('click', function () {
    autoRot = !autoRot; btnSpin.setAttribute('aria-pressed', autoRot ? 'true' : 'false'); poke();
  });
  btnSpin.setAttribute('aria-pressed', autoRot ? 'true' : 'false');
  var btnStack = document.getElementById('dna-stack');
  function paintStack() {
    btnStack.textContent = stackTo ? 'Bases: stacked' : 'Bases: flat';
    btnStack.setAttribute('aria-pressed', stackTo ? 'true' : 'false');
  }
  /* captions stay hidden until the first toggle, then follow the flip exactly: each one's opacity is the flip progress itself */
  var capsOn = false, lastCF = -1, lastCS = -1;
  var capFlat = document.getElementById('dna-capFlat'), capStack = document.getElementById('dna-capStack');
  function paintCaps() {
    var f = capsOn ? 1 - stackA : 0, s2 = capsOn ? stackA : 0;
    if (Math.abs(f - lastCF) > 0.002) { capFlat.style.opacity = f.toFixed(3); capFlat.setAttribute('aria-hidden', f > 0.5 ? 'false' : 'true'); lastCF = f; }
    if (Math.abs(s2 - lastCS) > 0.002) { capStack.style.opacity = s2.toFixed(3); capStack.setAttribute('aria-hidden', s2 > 0.5 ? 'false' : 'true'); lastCS = s2; }
  }
  btnStack.addEventListener('click', function () { stackTo = stackTo ? 0 : 1; capsOn = true; paintStack(); poke(); });
  paintStack();
  root.addEventListener('keydown', function (ev) {   /* only while this interactive has focus, so the page keeps its own keys */
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var tg = ev.target.tagName; if (tg === 'INPUT' || tg === 'SELECT' || tg === 'TEXTAREA') return;
    if (ev.key === 'Escape' && !scaleCard.hidden) { toggleScale(false); return; }
    if ((ev.key === 'h' || ev.key === 'H') && !introUp) { goHome(); return; }
    if (introUp) { if (ev.key === 'Escape') closeIntro(); return; }
    if (ev.key === 'ArrowRight') goTo(step + 1);
    else if (ev.key === 'ArrowLeft') goTo(step - 1);
    else if (ev.key >= '1' && ev.key <= '7') jumpTo(Number(ev.key) - 1);
    else return;
    ev.preventDefault();
  });

  /* codon readout: the 5' non-coding stretch, each codon, then the 3' non-coding stretch */
  var cells = [{ start: 0, n: OFF, utr: true }];
  for (var c = 0; c < NCOD; c++) cells.push({ start: OFF + 3 * c, n: 3, codon: c });
  cells.push({ start: OFF + 3 * NCOD, n: N - OFF - 3 * NCOD, utr: true });
  var chips = cells.map(function (cell) {
    var el = document.createElement('div');
    el.className = 'cod'; el.setAttribute('role', 'listitem');
    var tiles = document.createElement('span'); tiles.className = 'tiles';
    var tl = [];
    for (var kk = 0; kk < cell.n; kk++) {
      var t = document.createElement('span'); t.className = 'tile empty'; t.textContent = MRNA.charAt(cell.start + kk);
      tiles.appendChild(t); tl.push(t);
    }
    var aa = document.createElement('span'); aa.className = 'aa';
    el.appendChild(tiles); el.appendChild(aa); elStrip.appendChild(el);
    return { el: el, tiles: tl, aa: aa, cell: cell };
  });
  var lastSig = '', lastActive = -2, lastStatus = '';
  function paintReadout() {
    var rs_ = readoutState, made = rs_.made, p5 = rs_.p5, p6 = rs_.p6, u = rs_.u;
    var cc = 0, shown = 0, active = -1, k4;
    if (p5 > 0) {
      if (u < 1) { cc = 0; shown = u >= 0.6 ? 1 : 0; }
      else if (u < 10) {
        var fl2 = Math.floor(u), sf = u - fl2;
        cc = fl2 + (sf >= 0.814 ? 1 : 0);
        shown = 1; for (k4 = 1; k4 < NAA; k4++) if (u >= k4 + 0.471) shown++;
      } else { cc = 10; shown = u >= 10.25 ? NCOD : NAA; }
      active = p6 < 0.01 ? cc : -1;
    }
    var sig = made + '|' + active + '|' + shown;
    if (sig !== lastSig) {
      lastSig = sig;
      chips.forEach(function (ch) {
        var cell = ch.cell, k2;
        for (k2 = 0; k2 < cell.n; k2++) {
          ch.tiles[k2].className = (cell.start + k2 < made) ? 'tile b-' + MRNA.charAt(cell.start + k2) : 'tile empty';
        }
        if (cell.utr) {
          ch.aa.textContent = made > cell.start ? 'non-coding' : '';
          ch.aa.className = 'aa';
          ch.el.classList.remove('active');
        } else {
          var c2 = cell.codon;
          if (c2 < shown) {
            var a = AA[CODONS[c2]];
            ch.aa.textContent = a[0];
            ch.aa.className = 'aa on' + (c2 === NCOD - 1 ? ' stop' : '');
            ch.aa.style.setProperty('--aac', c2 === NCOD - 1 ? 'var(--muted)' : AA_COL[c2]);
          } else { ch.aa.textContent = ''; ch.aa.className = 'aa'; }
          if (c2 === active) ch.el.classList.add('active'); else ch.el.classList.remove('active');
        }
      });
      if (active !== lastActive && active >= 0) {
        var chip = chips[active + 1].el;
        var left = chip.offsetLeft - elStrip.clientWidth / 2 + chip.offsetWidth / 2;
        try { elStrip.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' }); } catch (e1) { elStrip.scrollLeft = left; }
      }
      lastActive = active;
    }
    var st;
    if (p6 > 0.01) st = 'Protein released: ' + NAA + ' amino acids, folding into an alpha helix';
    else if (p5 > 0) {
      var sj2 = u - Math.floor(u), nm = function (q) { return AA[CODONS[q]][1]; };
      if (u < 0) st = 'Scanning: the assembled ribosome ratchets along the mRNA from the 5\u2032 end, looking for the AUG start codon';
      else if (u < 1) st = 'Initiation: Met-tRNA sits in the P site on the AUG start codon';
      else if (u < 10) {
        var cA = Math.floor(u);
        if (sj2 < 0.286) st = 'Codon ' + (cA + 1) + ' of ' + NAA + ' (' + CODONS[cA] + '): EF-Tu·GTP delivers ' + nm(cA) + '-tRNA to the A site';
        else if (sj2 < 0.443) st = 'GTP is hydrolysed and EF-Tu lets go, leaving ' + nm(cA) + '-tRNA in the A site';
        else if (sj2 < 0.643) st = 'Peptide bond forms: the chain moves to the A-site tRNA and water is released';
        else if (sj2 < 0.914) st = 'EF-G·GTP hydrolysis ratchets the ribosome one codon along the mRNA';
        else st = 'tRNAs have shifted: A to P, P to E; the old E-site tRNA has left';
      }
      else if (u < TF) st = 'Stop codon UAA reaches the A site: release factor binds';
      else st = 'The chain is released and the ribosome subunits fall off the mRNA';
    }
    else if (rs_.p3 >= 1) st = 'mRNA complete: ' + N + ' nucleotides';
    else if (made > 0) st = made + ' of ' + N + ' nucleotides copied';
    else st = 'Appears once the DNA is copied';
    if (st !== lastStatus) { elStatus.textContent = st; elStatus.title = st; lastStatus = st; }
  }

  /* ---------- input: rotate, zoom, reset ---------- */
  var pointers = {}, pCount = 0, pinchD = 0, dragging = false;
  function pDist() {
    var ids = Object.keys(pointers);
    if (ids.length < 2) return 0;
    var a = pointers[ids[0]], b = pointers[ids[1]];
    return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
  }
  canvas.addEventListener('pointerdown', function (ev) {
    try { canvas.setPointerCapture(ev.pointerId); } catch (e2) { /* ignore */ }
    pointers[ev.pointerId] = { x: ev.clientX, y: ev.clientY }; pCount++;
    if (pCount === 1) { dragging = true; vX = vY = 0; }
    if (pCount === 2) pinchD = pDist();
    lastInteract = tNow; poke();
  });
  canvas.addEventListener('pointermove', function (ev) {
    var pt = pointers[ev.pointerId];
    if (!pt) return;
    var dx = ev.clientX - pt.x, dy = ev.clientY - pt.y;
    pt.x = ev.clientX; pt.y = ev.clientY;
    if (pCount === 1) {
      rotY += dx * 0.006; rotX = clamp(rotX + dy * 0.006, -1.3, 1.3);
      vY = dx * 0.006; vX = dy * 0.006; lastMove = performance.now();
    } else if (pCount === 2) {
      var d = pDist();
      if (pinchD > 0 && d > 0) zoom = clamp(zoom * pinchD / d, 0.45, 1.8);
      pinchD = d;
    }
    lastInteract = tNow; poke();
  });
  function endPtr(ev) {
    if (!pointers[ev.pointerId]) return;
    delete pointers[ev.pointerId]; pCount = Math.max(0, pCount - 1);
    if (pCount < 2) pinchD = 0;
    if (pCount === 0) { dragging = false; if (performance.now() - lastMove > 90) { vX = vY = 0; } }
    lastInteract = tNow;
  }
  canvas.addEventListener('pointerup', endPtr);
  canvas.addEventListener('pointercancel', endPtr);
  canvas.addEventListener('wheel', function (ev) {   /* plain scrolling moves the page; pinch or Ctrl + scroll zooms */
    if (!ev.ctrlKey && !ev.metaKey) return;
    ev.preventDefault();
    zoom = clamp(zoom * Math.exp(ev.deltaY * 0.0012), 0.45, 1.8);
    lastInteract = tNow; poke();
  }, { passive: false });
  function resetView() { rotX = 0.28; rotY = 0.65; rotZ = -0.08; zoom = 1; vX = vY = 0; poke(); }
  canvas.addEventListener('dblclick', resetView);

  /* on-screen rotate and zoom buttons: hold to keep turning, tap with the keyboard to nudge */
  var hold = { x: 0, y: 0, z: 0 };
  var PADMAP = { up: [-1, 0, 0], down: [1, 0, 0], left: [0, -1, 0], right: [0, 1, 0], 'in': [0, 0, -1], out: [0, 0, 1] };
  function releaseHold() { hold.x = hold.y = hold.z = 0; }
  Array.prototype.forEach.call(root.querySelectorAll('.pb'), function (b) {
    var k = b.getAttribute('data-k'), m = PADMAP[k];
    b.addEventListener('pointerdown', function (ev) {
      ev.preventDefault();
      if (k === 'reset') { resetView(); return; }
      hold.x = m[0]; hold.y = m[1]; hold.z = m[2]; vX = vY = 0; lastInteract = tNow; poke();
    });
    b.addEventListener('click', function (ev) {
      if (ev.detail !== 0) return;               /* real mouse and touch taps are handled by pointerdown */
      if (k === 'reset') { resetView(); return; }
      rotY += m[1] * 0.2; rotX = clamp(rotX + m[0] * 0.2, -1.3, 1.3); zoom = clamp(zoom * Math.exp(m[2] * 0.2), 0.45, 1.8);
      lastInteract = tNow; poke();
    });
  });
  window.addEventListener('pointerup', releaseHold);
  window.addEventListener('pointercancel', releaseHold);
  window.addEventListener('blur', releaseHold);

  /* ---------- sizing and loop ---------- */
  var defFit = 1;
  function resize(w, h, d) {
    SW = Math.max(1, Math.floor(w)); SH = Math.max(1, Math.floor(h));
    renderer.setPixelRatio(d); renderer.setSize(SW, SH, false);
    camera.aspect = SW / SH; camera.updateProjectionMatrix();
    /* default size: the action (about 15.6 units wide) must fit between the text columns at the left and right of the stage */
    var asp0 = SW / SH, fit0 = Math.pow(Math.max(1, 1.6 / asp0), 0.9);
    var fr0 = SW < 900 ? 0.88 : clamp((SW - 768) / SW, 0.42, 0.95);
    /* the nearer (5') end must also stay inside the middle of the stage, so allow for the default turn */
    var hl0 = 7.8, xl0 = hl0 * Math.cos(0.65) * Math.cos(0.08), zl0 = hl0 * Math.sin(0.65) * Math.cos(0.08);
    defFit = Math.max(1, (zl0 + xl0 / (fr0 * Math.tan(camera.fov * Math.PI / 360) * asp0)) / (14 * fit0));
    dirty = true; frame(0);
  }
  ui();

  /* one frame; returns true while anything is still moving, so the shared runner can rest when the scene is still */
  function frame(dt) {
    tNow += dt;
    if (!stopped) aT += dt;                          /* the Stop button freezes progress and the molecular jiggle; the view stays free to move */
    var moving = stopped ? false : advance(dt);
    if (autoPlay && !stopped && !moving && P[step] >= 1) {          /* Play all: move on to the next phase as soon as this one has finished */
      if (step < 6) { autoGo = true; goTo(step + 1); autoGo = false; moving = true; } else setPlay(false);
    }
    if (!dragging) {
      if (Math.abs(vX) > 0.0001 || Math.abs(vY) > 0.0001) {
        rotY += vY; rotX = clamp(rotX + vX, -1.3, 1.3); vX *= 0.93; vY *= 0.93; dirty = true;
      } else { vX = vY = 0; }
    }
    var target = (autoRot && !dragging && tNow - lastInteract > 2.5) ? 1 : 0;
    autoBlend += (target - autoBlend) * Math.min(1, dt * 2);
    if (Math.abs(target - autoBlend) < 0.002) autoBlend = target;
    if (stackA !== stackTo) {                          /* ease the bases between flat and stacked */
      stackA += (stackTo - stackA) * Math.min(1, dt * 7);
      if (Math.abs(stackTo - stackA) < 0.002) stackA = stackTo;
      dirty = true;
    }
    if (hold.x || hold.y || hold.z) {
      rotY += hold.y * dt * 1.8; rotX = clamp(rotX + hold.x * dt * 1.8, -1.3, 1.3);
      zoom = clamp(zoom * Math.exp(hold.z * dt * 1.2), 0.45, 1.8);
      lastInteract = tNow; dirty = true;
    }
    if (autoBlend > 0.002) rotY += dt * 0.45 * autoBlend;     /* slow turntable spin, about one lap every 14 seconds */
    if (!(dirty || moving || autoRot || autoBlend > 0.002)) return false;
    rig.rotation.set(rotX, rotY, rotZ);
    _rinv.copy(rig.quaternion).conjugate();
    upLocal.set(0, 1, 0).applyQuaternion(_rinv);      /* screen-up, expressed in the model's own frame */
    camLocal.set(0, 0, 1).applyQuaternion(_rinv);     /* direction toward the viewer, in the model's frame */
    update(dt);
    var asp = camera.aspect, fit = Math.pow(Math.max(1, 1.6 / asp), 0.9);
    var dfe = 1 + (defFit - 1) * (1 - 0.6 * E(P[6]));      /* the default size relaxes a little once the small folded protein is all that is left */
    camera.position.set(0, 0, dist * zoom * fit * dfe);
    renderer.render(scene, camera);
    placeTags();
    paintBars(); paintReadout(); paintCaps();
    dirty = false;
    return true;
  }
  run = IX.runner(canvas, { resize: resize, frame: frame });
  run.measure(); run.request();

  /* used by tools/thumbnails.py and for debugging in the browser console */
  root.interactive = {
    thumbnail: function () {   /* mid-translation: ribosome, tRNAs and the growing chain */
      run.stop(); clearTimeout(introTimer); introUp = false; intro.style.display = 'none';
      ['dna-teach', 'dna-phase', 'dna-rnote'].forEach(function (id) { document.getElementById(id).style.display = 'none'; });
      Array.prototype.forEach.call(root.querySelectorAll('.hint,.legend,.pad,.tag,.caps'), function (e) { e.style.display = 'none'; });
      Array.prototype.forEach.call(root.querySelectorAll('.top,.panel'), function (e) { e.style.display = 'none'; });
      var box = root.querySelector('.dna'); box.style.padding = '0'; box.style.borderRadius = '0'; stageEl.style.border = '0'; stageEl.style.borderRadius = '0';
      resize(stageEl.clientWidth, stageEl.clientHeight, 1);
      for (var k = 1; k <= 4; k++) P[k] = 1;
      P[5] = 5.25 / 12.414; P[6] = 0; step = 5; holdT = HOLD; aT = 3; rotX = 0.22; rotY = 0.5; zoom = 0.5;
      dirty = true; frame(0); run.stop();
    },
    state: function () { return { step: step, P: P.slice(), stopped: stopped, autoPlay: autoPlay, intro: introUp, tier: run.tier() }; },
    frame: frame
  };
});
