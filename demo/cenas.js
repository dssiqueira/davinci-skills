// Cenas em Three.js que ilustram o uso das skills DaVinci.
// Cada cena é determinística: quadro(t) desenha o instante t (em segundos),
// o que permite tanto a animação ao vivo quanto a captura quadro a quadro.
//
// Uso: const cena = await criarCena(canvas, 'fluxo' | 'transformacao' | 'eixos');
//      cena.quadro(t); cena.periodo; cena.quadroEstatico
import * as THREE from 'three';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

export const COR = {
  fundo: 0x0e3a64, fundo2: 0x0a2e51, grade: 0x2f6496, construcao: 0x8ec5ec,
  tinta: 0xf3f7fb, sanguinea: 0xffa585, roxo: 0x7c3aed, azul: 0x3b82f6, cinza: 0x9aa7b8
};
const css = (c) => '#' + c.toString(16).padStart(6, '0');

// ---------- utilidades ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const entre = (t, a, b) => suave((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;

function linhas(pares, cor, largura, { tracejada = false, opacidade = 1 } = {}) {
  const g = new LineSegmentsGeometry();
  g.setPositions(pares.flat());
  const m = new LineMaterial({ color: cor, linewidth: largura, transparent: true, opacity: opacidade,
    dashed: tracejada, dashSize: 0.12, gapSize: 0.09, worldUnits: false });
  const l = new LineSegments2(g, m);
  if (tracejada) l.computeLineDistances();
  return l;
}
function contorno(w, h, cor, largura, opts) {
  const x = w / 2, y = h / 2;
  return linhas([[-x, -y, 0, x, -y, 0], [x, -y, 0, x, y, 0], [x, y, 0, -x, y, 0], [-x, y, 0, -x, -y, 0]], cor, largura, opts);
}
function circulo(r, n, cor, largura, opts, plano = 'xy') {
  const p = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2;
    const P = (q) => plano === 'xz' ? [Math.cos(q) * r, 0, Math.sin(q) * r] : [Math.cos(q) * r, Math.sin(q) * r, 0];
    p.push([...P(a), ...P(b)]);
  }
  return linhas(p, cor, largura, opts);
}
function bloco(w, h, cor, opacidade = 1) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: opacidade, depthWrite: false }));
}
function blocoArredondado(w, h, r, cor, opacidade = 1) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return new THREE.Mesh(new THREE.ShapeGeometry(s, 8),
    new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: opacidade, depthWrite: false }));
}
// Texto em textura de canvas, desenhado em alta resolução.
function rotulo(texto, { tam = 44, cor = COR.tinta, peso = 600, fam = 'Barlow Condensed', altura = 0.32, fundo = null, pad = 14 } = {}) {
  const c = document.createElement('canvas'), x = c.getContext('2d');
  x.font = `${peso} ${tam}px "${fam}"`;
  const w = Math.ceil(x.measureText(texto).width) + pad * 2, h = Math.ceil(tam * 1.35) + pad;
  c.width = w; c.height = h;
  x.font = `${peso} ${tam}px "${fam}"`;
  if (fundo !== null) { x.fillStyle = css(fundo); x.fillRect(0, 0, w, h); }
  x.fillStyle = css(cor); x.textBaseline = 'middle'; x.fillText(texto, pad, h / 2 + 1);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(altura * w / h, altura),
    new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  m.userData.largura = altura * w / h;
  return m;
}
function opacidade(obj, o) {
  obj.traverse((n) => { if (n.material) { n.material.opacity = o * (n.userData.op ?? 1); n.visible = o > 0.003; } });
}
function guardarOpacidade(obj) { obj.traverse((n) => { if (n.material) n.userData.op = n.material.opacity; }); }

function base(canvas, { fov = 32 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(COR.fundo);
  const camera = new THREE.PerspectiveCamera(fov, canvas.width / canvas.height, 0.1, 100);
  const resol = new THREE.Vector2(canvas.width, canvas.height);
  const ajustarLinhas = () => scene.traverse((n) => { if (n.material && n.material.isLineMaterial) n.material.resolution.copy(resol); });
  return { renderer, scene, camera, ajustarLinhas };
}
function gradeDePlanta(tam = 30, passo = 0.5) {
  const p = [], q = [];
  for (let v = -tam; v <= tam + 1e-6; v += passo) {
    const forte = Math.abs((v / passo) % 4) < 1e-6;
    (forte ? q : p).push([v, 0, -tam, v, 0, tam], [-tam, 0, v, tam, 0, v]);
  }
  const g = new THREE.Group();
  g.add(linhas(p, COR.grade, 1, { opacidade: 0.55 }));
  g.add(linhas(q, COR.grade, 1.4, { opacidade: 0.95 }));
  return g;
}

// ---------- cena 1: o fluxo de um projeto ----------
const ETAPAS = ['contexto', 'direção', 'sistema', 'construção', 'crítica', 'entrega'];

function cenaFluxo(canvas) {
  const { renderer, scene, camera, ajustarLinhas } = base(canvas, { fov: 30 });
  camera.position.set(0, 4.4, 9.6); camera.lookAt(0, 1.0, 0.2);
  scene.fog = new THREE.Fog(COR.fundo, 9, 19);
  scene.add(gradeDePlanta(24, 1));

  // construção vitruviana no chão: círculo e quadrado
  const chao = new THREE.Group();
  chao.add(circulo(5.2, 160, COR.construcao, 1.2, { opacidade: 0.35 }, 'xz'));
  const q = 4.6; chao.add(linhas([[-q, 0, -q, q, 0, -q], [q, 0, -q, q, 0, q], [q, 0, q, -q, 0, q], [-q, 0, q, -q, 0, -q]], COR.construcao, 1.2, { opacidade: 0.25 }));
  chao.position.y = 0.002; scene.add(chao);

  // estações em arco
  const pts = ETAPAS.map((_, i) => { const a = lerp(-0.66, 0.66, i / 5); return new THREE.Vector3(Math.sin(a) * 5.6, 0, -Math.cos(a) * 5.6 + 4.2); });
  const caminho = new THREE.CatmullRomCurve3(pts);
  const amostras = caminho.getPoints(120);
  const trilha = [];
  for (let i = 0; i < amostras.length - 1; i++) trilha.push([amostras[i].x, 0.01, amostras[i].z, amostras[i + 1].x, 0.01, amostras[i + 1].z]);
  const linhaTrilha = linhas(trilha, COR.construcao, 2, { tracejada: true, opacidade: 0.9 });
  linhaTrilha.material.dashSize = 0.18; linhaTrilha.material.gapSize = 0.12;
  linhaTrilha.material.worldUnits = true; linhaTrilha.material.linewidth = 2; linhaTrilha.material.worldUnits = false;
  scene.add(linhaTrilha);

  const estacoes = pts.map((p, i) => {
    const g = new THREE.Group(); g.position.copy(p);
    const anel = circulo(0.62, 64, COR.construcao, 2.2, {}, 'xz'); anel.position.y = 0.02;
    const anelAtivo = circulo(0.62, 64, COR.sanguinea, 3.4, {}, 'xz'); anelAtivo.position.y = 0.03;
    const marca = linhas([[-0.8, 0.02, 0, -0.66, 0.02, 0], [0.66, 0.02, 0, 0.8, 0.02, 0], [0, 0.02, -0.8, 0, 0.02, -0.66], [0, 0.02, 0.66, 0, 0.02, 0.8]], COR.construcao, 1.6);
    const num = rotulo(String(i + 1), { tam: 40, cor: COR.construcao, altura: 0.28 });
    const nome = rotulo(ETAPAS[i], { tam: 46, altura: 0.36 });
    const ntxt = rotulo(`${i + 1}  ${ETAPAS[i]}`, { tam: 46, altura: 0.38 });
    num.visible = false; nome.visible = false;
    ntxt.position.set(0, 0.16, 1.12); g.add(ntxt); g.userData.txt = ntxt;
    g.add(anel, anelAtivo, marca, num, nome);
    scene.add(g);
    return { g, anel, anelAtivo, nome: ntxt };
  });

  // a folha (página em construção)
  const folha = new THREE.Group();
  const W = 1.5, H = 2.0;
  const papel = bloco(W, H, COR.fundo2, 0.92);
  const borda = contorno(W, H, COR.tinta, 2);
  const bordaTrac = contorno(W, H, COR.tinta, 1.6, { tracejada: true }); bordaTrac.material.dashSize = 0.05; bordaTrac.material.gapSize = 0.04;
  folha.add(papel, borda, bordaTrac);
  // conteúdo: título, linhas, bloco de destaque, colunas
  const titulo = bloco(0.9, 0.13, COR.tinta); titulo.position.set(-0.22, 0.72, 0.01);
  const titulo2 = bloco(0.6, 0.13, COR.tinta); titulo2.position.set(-0.37, 0.55, 0.01);
  const textos = [0.36, 0.28, 0.2].map((y, i) => { const b = bloco(1.2 - i * 0.18, 0.035, COR.cinza); b.position.set(-0.6 + (1.2 - i * 0.18) / 2, y, 0.01); return b; });
  const destaque = bloco(0.62, 0.62, COR.sanguinea); destaque.position.set(0.3, -0.3, 0.012);
  const cta = bloco(0.5, 0.14, COR.sanguinea); cta.position.set(-0.4, 0.0, 0.012);
  const lista = [-0.25, -0.38, -0.51, -0.64].map((y) => { const b = bloco(0.48, 0.05, COR.tinta); b.position.set(-0.41, y, 0.01); return b; });
  const colunas = new THREE.Group();
  for (let i = 0; i <= 4; i++) { const x = -0.6 + i * 0.3; colunas.add(linhas([[x, -0.9, 0.02, x, 0.9, 0.02]], COR.construcao, 1.2, { tracejada: true, opacidade: 0.9 })); }
  colunas.children.forEach((c) => { c.material.dashSize = 0.04; c.material.gapSize = 0.04; });
  // lupa e marcação da crítica
  const lupa = new THREE.Group(); lupa.add(circulo(0.24, 48, COR.tinta, 3)); lupa.add(linhas([[0.17, -0.17, 0, 0.36, -0.36, 0]], COR.tinta, 4));
  const marcaErro = circulo(0.11, 32, COR.sanguinea, 3.2);
  const visto = linhas([[-0.07, 0, 0, -0.02, -0.06, 0], [-0.02, -0.06, 0, 0.09, 0.07, 0]], COR.tinta, 3.4);
  // carimbo da entrega
  const carimbo = new THREE.Group();
  const cb = contorno(0.86, 0.34, COR.sanguinea, 3.2); const cb2 = contorno(0.78, 0.26, COR.sanguinea, 1.4);
  const ct = rotulo('aprovado', { tam: 60, cor: COR.sanguinea, peso: 600, altura: 0.2, pad: 6 });
  carimbo.add(cb, cb2, ct); carimbo.rotation.z = 0.16; carimbo.position.set(0.2, 0.1, 0.05);
  folha.add(titulo, titulo2, ...textos, destaque, cta, ...lista, colunas, lupa, marcaErro, visto, carimbo);
  folha.children.forEach((c) => guardarOpacidade(c));
  scene.add(folha);

  // selos do portão de entrega
  const selos = ['axe 0 violações', 'Lighthouse A11y 100', 'teclado ok'].map((s, i) => {
    const r = rotulo(s, { tam: 36, cor: COR.fundo2, fundo: COR.tinta, altura: 0.27, pad: 12 });
    scene.add(r); guardarOpacidade(r); return r;
  });

  guardarOpacidade(linhaTrilha);
  ajustarLinhas();

  const P = 12;           // período do ciclo
  const PASSO = 1.75;     // tempo por estação
  const quadro = (t) => {
    t = ((t % P) + P) % P;
    // posição da folha: anda e para em cada estação
    const k = clamp((t - 0.6) / PASSO, 0, 5.999);
    const idx = Math.floor(k), f = k - idx;
    const u = (idx + entre(f, 0.62, 1)) / 5;
    const pos = caminho.getPoint(clamp(u, 0, 1));
    const fade = entre(t, 0, 0.6) * (1 - entre(t, P - 0.7, P));
    folha.position.set(pos.x, 1.32 + Math.sin(t * 2.2) * 0.04, pos.z);
    folha.scale.setScalar(1.12);
    folha.lookAt(camera.position.x * 0.25 + pos.x * 0.75, camera.position.y, camera.position.z);
    const etapa = clamp(Math.floor(k + 0.38), 0, 5);   // muda ao chegar
    const local = (k + 0.38) - etapa;                    // progresso dentro da etapa
    const no = (i) => etapa > i ? 1 : etapa === i ? entre(local, 0, 0.35) : 0;

    opacidade(papel, fade); opacidade(borda, fade * no(1)); opacidade(bordaTrac, fade * (1 - no(1)));
    [titulo, titulo2].forEach((b) => { opacidade(b, fade); b.material.color.setHex(no(1) > 0.5 ? COR.tinta : COR.cinza); b.scale.y = lerp(0.5, 1, no(1)); });
    textos.forEach((b) => opacidade(b, fade));
    // direção: cor e elemento-assinatura aparecem
    opacidade(destaque, fade * no(1)); destaque.scale.setScalar(lerp(0.6, 1, no(1)));
    opacidade(cta, fade * no(1));
    // sistema: colunas aparecem e o conteúdo encaixa na grade
    opacidade(colunas, fade * no(2) * (1 - 0.65 * no(3)));
    const desalinho = (1 - no(2)) * 0.09;
    lista.forEach((b, i) => { opacidade(b, fade * lerp(0.35, 1, no(3))); b.position.x = -0.41 + Math.sin(i * 2.7 + 1) * desalinho; b.scale.x = lerp(0.82 + (i % 2) * 0.25, 1, no(2)); });
    titulo.position.x = -0.22 + desalinho * 0.8; destaque.position.x = 0.3 - desalinho;
    // construção: blocos preenchidos
    papel.material.color.setHex(no(3) > 0.5 ? COR.fundo2 : COR.fundo);
    // crítica: a lupa varre e marca um problema, que é corrigido
    const tc = etapa === 4 ? local : etapa > 4 ? 1 : 0;
    const ang = tc * Math.PI * 1.6;
    lupa.position.set(Math.cos(ang) * 0.45 - 0.05, Math.sin(ang) * 0.5 + 0.1, 0.06);
    opacidade(lupa, fade * (etapa === 4 ? entre(local, 0, 0.12) * (1 - entre(local, 0.85, 1)) : 0));
    marcaErro.position.set(-0.4, 0.0, 0.07); visto.position.set(-0.4, 0.0, 0.07);
    opacidade(marcaErro, fade * (etapa === 4 ? entre(local, 0.3, 0.42) * (1 - entre(local, 0.62, 0.75)) : 0));
    opacidade(visto, fade * (etapa === 4 ? entre(local, 0.68, 0.8) * (1 - entre(local, 0.95, 1)) : 0));
    // entrega: carimbo e selos
    const ce = etapa === 5 ? local : 0;
    const bate = entre(ce, 0.1, 0.22);
    carimbo.scale.setScalar(lerp(1.8, 1, bate));
    opacidade(carimbo, fade * bate);
    selos.forEach((s, i) => {
      const k2 = entre(ce, 0.3 + i * 0.12, 0.42 + i * 0.12) * fade;
      s.position.set(pos.x - 1.9, 2.15 - i * 0.4, pos.z + 0.2);
      s.position.x += (1 - k2) * 0.3;
      s.lookAt(camera.position);
      opacidade(s, k2);
    });
    // estações: feitas, ativa, por vir
    estacoes.forEach((e, i) => {
      const ativa = i === etapa && fade > 0.5;
      opacidade(e.anelAtivo, ativa ? 1 : 0);
      opacidade(e.anel, ativa ? 0 : i < etapa ? 1 : 0.55);
      e.anel.material.color.setHex(i < etapa ? COR.tinta : COR.construcao);
      opacidade(e.nome, i <= etapa ? 1 : 0.7); e.nome.lookAt(camera.position);
      e.nome.material.color.setHex(i === etapa && fade > 0.5 ? COR.sanguinea : 0xffffff);
    });
    renderer.render(scene, camera);
  };
  return { quadro, periodo: P, quadroEstatico: 0.6 + PASSO * 5 + 1.3 };
}

// ---------- cena 2: de padrão a intenção ----------
function cenaTransformacao(canvas) {
  const { renderer, scene, camera, ajustarLinhas } = base(canvas, { fov: 28 });
  camera.position.set(0, 0, 9.4); camera.lookAt(0, 0, 0);
  const fundoGen = (() => {
    const g = new THREE.PlaneGeometry(5.6, 3.4, 1, 1);
    const cores = [];
    const a = new THREE.Color(COR.roxo), b = new THREE.Color(COR.azul);
    [a, b, a.clone().lerp(b, 0.4), b.clone().lerp(a, 0.2)].forEach((c) => cores.push(c.r, c.g, c.b));
    g.setAttribute('color', new THREE.Float32BufferAttribute(cores, 3));
    return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
  })();
  const fundoDav = bloco(5.6, 3.4, COR.fundo2);
  const molduraDav = contorno(5.6, 3.4, COR.tinta, 2);
  const gradeDav = new THREE.Group();
  for (let i = 1; i < 12; i++) { const x = -2.8 + i * (5.6 / 12); gradeDav.add(linhas([[x, -1.7, 0.001, x, 1.7, 0.001]], COR.grade, 1, { opacidade: 0.9 })); }
  scene.add(fundoGen, fundoDav, molduraDav, gradeDav);
  guardarOpacidade(gradeDav);

  // 13 elementos: estado A (padrão de IA) e estado B (com intenção)
  // [w, h, x, y, cor] ; A usa cantos arredondados, B usa cantos retos
  const A = [
    [4.9, 0.16, 0, 1.45, 0xffffff, 0.25],                                  // barra de navegação
    [3.2, 0.26, 0, 1.0, 0xffffff], [2.2, 0.26, 0, 0.66, 0xffffff],        // título centralizado
    [2.6, 0.08, 0, 0.36, 0xdcd6ff],                                        // subtítulo cinza
    [0.9, 0.26, -0.52, 0.02, 0xffffff], [0.9, 0.26, 0.52, 0.02, 0xffffff, 0.35], // dois botões pílula
    [2.0, 0.42, 0, -0.5, 0xffffff, 0.18],                                  // mockup flutuando
    ...[0, 1, 2].flatMap((c) => [0, 1].map((r) => [1.45, 0.42, -1.6 + c * 1.6, -1.0 - r * 0.0 + (r ? -0.0 : 0), 0xffffff, 0.16]))
  ];
  // cards: 3 colunas x 2 linhas
  for (let i = 0; i < 6; i++) { const c = i % 3, r = Math.floor(i / 3); A[7 + i] = [1.45, 0.3, -1.6 + c * 1.6, -0.95 - r * 0.38, 0xffffff, 0.16]; }
  const B = [
    [5.1, 0.04, 0, 1.38, COR.tinta, 0.5],                                  // filete de navegação
    [2.6, 0.3, -1.15, 0.96, COR.tinta], [1.7, 0.3, -1.6, 0.58, COR.tinta], // título alinhado à esquerda
    [2.0, 0.07, -1.45, 0.24, COR.cinza],                                   // linha fina
    [1.2, 0.3, -1.85, -0.16, COR.sanguinea], [0.8, 0.05, -0.75, -0.25, COR.tinta, 0.8], // CTA e link
    [2.0, 1.9, 1.5, 0.35, COR.sanguinea, 0.9],                             // imagem real, o elemento-assinatura
    [2.4, 0.05, -1.25, -0.72, COR.tinta, 0.9], [2.4, 0.05, -1.25, -0.92, COR.cinza], [2.4, 0.05, -1.25, -1.12, COR.cinza],
    [2.4, 0.05, -1.25, -1.32, COR.cinza], [0.9, 0.34, 1.0, -1.1, COR.tinta], [0.9, 0.08, 2.05, -1.2, COR.construcao]
  ];
  const elems = A.map((a, i) => {
    const b = B[i];
    const ma = blocoArredondado(a[0], a[1], Math.min(a[1] / 2, 0.14), a[4], a[5] ?? 1);
    const mb = bloco(b[0], b[1], b[4], b[5] ?? 1);
    const g = new THREE.Group(); g.add(ma, mb); scene.add(g);
    guardarOpacidade(ma); guardarOpacidade(mb);
    const r = (n) => Math.sin(i * 12.9898 + n * 78.233) * 0.5 + 0.5;
    return { g, ma, mb, a, b, ex: [(r(1) - 0.5) * 2.4, (r(2) - 0.5) * 1.6, 0.6 + r(3) * 1.4], rot: [(r(4) - 0.5) * 1.6, (r(5) - 0.5) * 1.6, (r(6) - 0.5) * 0.9] };
  });
  // ícones genéricos nos cards (círculos)
  const icones = [];
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.07, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false })); scene.add(m); guardarOpacidade(m); icones.push(m); }
  // rótulos
  const r1 = rotulo('por omissão', { tam: 44, altura: 0.3, cor: COR.tinta });
  const r2 = rotulo('com intenção', { tam: 44, altura: 0.3, cor: COR.sanguinea });
  [r1, r2].forEach((r) => { r.position.set(-2.8 + r.userData.largura / 2, 2.0, 0); scene.add(r); guardarOpacidade(r); });
  // cotas de construção que surgem na versão com intenção
  const cotas = new THREE.Group();
  cotas.add(linhas([[-2.75, 1.12, 0.01, -2.75, 0.44, 0.01], [-2.82, 1.12, 0.01, -2.68, 1.12, 0.01], [-2.82, 0.44, 0.01, -2.68, 0.44, 0.01]], COR.construcao, 1.4));
  cotas.add(linhas([[0.5, 1.42, 0.01, 2.5, 1.42, 0.01]], COR.construcao, 1.2, { tracejada: true }));
  cotas.add(circulo(0.95, 64, COR.tinta, 1.4, { opacidade: 0.6 }));
  cotas.children[2].position.set(1.5, 0.35, 0.02);
  scene.add(cotas); guardarOpacidade(cotas);
  ajustarLinhas();

  const P = 8;
  const quadro = (t) => {
    t = ((t % P) + P) % P;
    // 0-1.8 padrão | 1.8-4.0 desmonta e remonta | 4.0-7.0 intenção | 7.0-8.0 volta
    const k = entre(t, 1.8, 4.0);
    const volta = entre(t, 7.0, 7.9);
    const explode = Math.sin(Math.PI * k);
    const troca = k > 0.5;
    const vis = (1 - volta);
    elems.forEach((e, i) => {
      const s = (j) => lerp(e.a[j], e.b[j], suave(clamp((k - 0.15) / 0.7)));
      e.g.position.set(s(2) + e.ex[0] * explode, s(3) + e.ex[1] * explode, e.ex[2] * explode);
      e.g.rotation.set(e.rot[0] * explode, e.rot[1] * explode, e.rot[2] * explode);
      const sx = s(0) / (troca ? e.b[0] : e.a[0]), sy = s(1) / (troca ? e.b[1] : e.a[1]);
      e.g.scale.set(sx, sy, 1);
      const deB = volta > 0 ? 1 - volta : 1;
      opacidade(e.ma, troca ? volta : 1);
      opacidade(e.mb, troca ? deB : 0);
      if (volta > 0) { e.g.position.set(e.a[2], e.a[3], 0); e.g.rotation.set(0, 0, 0); e.g.scale.set(1, 1, 1);
        e.mb.position.set((e.b[2] - e.a[2]), (e.b[3] - e.a[3]), 0); e.mb.scale.set(1, 1, 1); }
      else { e.mb.position.set(0, 0, 0); }
    });
    if (volta > 0) elems.forEach((e) => { e.mb.scale.set(1, 1, 1); });
    icones.forEach((m, i) => { const e = elems[7 + i]; m.position.copy(e.g.position); m.position.x -= 0.52 * e.g.scale.x; m.position.z += 0.01; m.rotation.copy(e.g.rotation); opacidade(m, (1 - entre(k, 0.1, 0.45)) + volta); });
    const gen = 1 - entre(k, 0.3, 0.7) + volta;
    opacidade(fundoGen, clamp(gen)); opacidade(fundoDav, clamp(1 - gen)); opacidade(molduraDav, clamp(1 - gen)); opacidade(gradeDav, clamp(1 - gen));
    opacidade(r1, clamp(gen)); opacidade(r2, clamp(1 - gen));
    opacidade(cotas, entre(t, 4.1, 4.8) * vis);
    // leve giro da câmera durante a montagem
    camera.position.x = Math.sin(Math.PI * k) * 2.2; camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };
  return { quadro, periodo: P, quadroEstatico: 5.5 };
}

// ---------- cena 3: os três eixos (esfera armilar) ----------
const EIXOS = {
  etapas: ['contexto', 'direção', 'sistema', 'crítica', 'entrega'],
  tipos: ['landing', 'institucional', 'portal', 'painel'],
  disciplinas: ['acessibilidade', 'texto', 'movimento', 'formulários', 'estados', 'performance'],
  plataformas: ['responsivo', 'android', 'ios']
};
function cenaEixos(canvas) {
  const { renderer, scene, camera, ajustarLinhas } = base(canvas, { fov: 30 });
  camera.position.set(0, 0.6, 11.5); camera.lookAt(0.6, 0, 0);
  const armila = new THREE.Group(); armila.position.set(1.6, -0.2, 0); armila.scale.setScalar(0.8); scene.add(armila);
  const nucleo = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 0), new THREE.MeshBasicMaterial({ color: COR.sanguinea, wireframe: true }));
  const nucleoR = rotulo('davinci', { tam: 52, altura: 0.36, cor: COR.sanguinea, fundo: COR.fundo, pad: 8 });
  armila.add(nucleo); scene.add(nucleoR);
  const aneis = [
    { nome: 'plataformas', r: 0.95, inc: [-0.2, -0.35, 0.4], cor: COR.sanguinea, rot: 'plataformas', ang: 4.75, off: 0.0, trac: true },
    { nome: 'etapas', r: 1.6, inc: [0.55, 0.25, 0], cor: COR.tinta, rot: 'etapas', ang: 1.55 },
    { nome: 'tipos', r: 2.4, inc: [-0.5, 0.45, 0.15], cor: COR.construcao, rot: 'tipos de projeto', ang: 2.0 },
    { nome: 'disciplinas', r: 3.2, inc: [0.25, -0.5, -0.2], cor: COR.construcao, rot: 'disciplinas', trac: true, ang: 1.22 }
  ];
  const nos = {};
  aneis.forEach((a) => {
    const g = new THREE.Group(); g.rotation.set(...a.inc);
    const anel = circulo(a.r, 160, a.cor, a.trac ? 1.6 : 1.8, { opacidade: 0.85, tracejada: !!a.trac }); g.add(anel);
    const pr = new THREE.Object3D(); pr.position.set(Math.cos(a.ang) * a.r, Math.sin(a.ang) * a.r, 0); g.add(pr);
    const rr = rotulo(a.rot, { tam: 34, altura: 0.3, cor: COR.construcao, peso: 500 }); scene.add(rr); a.pr = pr; a.rr = rr;
    const lista = EIXOS[a.nome];
    lista.forEach((n, i) => {
      const ang = (i / lista.length) * Math.PI * 2 + (a.off ?? -0.35);
      const p = new THREE.Object3D(); p.position.set(Math.cos(ang) * a.r, Math.sin(ang) * a.r, 0); g.add(p);
      const bola = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: COR.tinta, transparent: true }));
      p.add(bola);
      const r = rotulo(n, { tam: 40, altura: 0.31 }); scene.add(r); guardarOpacidade(r);
      nos[n] = { p, bola, r, eixo: a.nome };
    });
    a.g = g; armila.add(g);
  });
  // legenda dos eixos e pedido de exemplo (HUD)
  const hud = new THREE.Scene();
  const hcam = new THREE.OrthographicCamera(0, canvas.width, canvas.height, 0, -1, 1);
  const hudTxt = (s, o) => { const r = rotulo(s, { ...o, altura: (o.tam || 30) * 1.35 + 14 }); hud.add(r); return r; };
  const pedido = hudTxt('“Refaça a landing do escritório”', { tam: 30, cor: COR.tinta, peso: 500, fam: 'Barlow' });
  pedido.position.set(40 + pedido.userData.largura / 2, canvas.height - 56, 0);
  const passos = ['davinci', 'contexto', 'direção', 'landing', 'responsivo', 'texto', 'crítica', 'entrega'];
  const linhasHud = passos.map((p, i) => {
    const r = hudTxt(`${i + 1}  ${p}`, { tam: 26, cor: COR.tinta, peso: 500 });
    r.position.set(48 + r.userData.largura / 2, canvas.height - 112 - i * 38, 0); guardarOpacidade(r); return r;
  });

  // pulso que viaja entre os nós
  const pulso = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshBasicMaterial({ color: COR.sanguinea }));
  scene.add(pulso);
  const rastro = []; for (let i = 0; i < 10; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), new THREE.MeshBasicMaterial({ color: COR.sanguinea, transparent: true })); scene.add(m); rastro.push(m); }
  ajustarLinhas();

  const P = 11.5, INI = 0.9, D = 1.05;
  const posNo = (n, v = new THREE.Vector3()) => (n === 'davinci' ? nucleo.getWorldPosition(v) : nos[n].p.getWorldPosition(v));
  const quadro = (t) => {
    t = ((t % P) + P) % P;
    armila.rotation.y = Math.sin(t * Math.PI * 2 / P) * 0.32;
    armila.rotation.x = Math.cos(t * Math.PI * 2 / P) * 0.08;
    nucleo.rotation.set(t * 0.6, t * 0.9, 0);
    armila.updateMatrixWorld(true);
    const k = (t - INI) / D;
    const passo = Math.floor(k);
    // nós e rótulos
    const centro = nucleo.getWorldPosition(new THREE.Vector3());
    for (const [n, o] of Object.entries(nos)) {
      const w = o.p.getWorldPosition(new THREE.Vector3());
      const lado = o.eixo === 'plataformas' && w.x < centro.x ? -1 : 1; // rótulos do anel interno vão para fora
      o.r.position.copy(w).add(new THREE.Vector3(lado * (0.12 + o.r.userData.largura / 2), 0.16, 0)); o.r.lookAt(camera.position);
      const iP = passos.indexOf(n);
      const aceso = iP >= 0 && k >= iP - 0.05 && t < P - 0.6;
      o.bola.material.color.setHex(aceso ? COR.sanguinea : COR.tinta);
      o.bola.scale.setScalar(aceso ? 1.6 : 1);
      opacidade(o.r, aceso ? 1 : 0.62);
      o.r.material.color.setHex(aceso ? COR.sanguinea : 0xffffff);
    }
    aneis.forEach((a) => { a.rr.position.copy(a.pr.getWorldPosition(new THREE.Vector3())).add(new THREE.Vector3(0.08 + a.rr.userData.largura / 2, 0.14, 0)); a.rr.lookAt(camera.position); });
    nucleoR.position.copy(posNo('davinci')).add(new THREE.Vector3(0.05, 0.6, 0.6)); nucleoR.lookAt(camera.position);
    // pulso
    const ok = k >= 0 && k < passos.length - 1 && t < P - 0.6;
    pulso.visible = ok;
    if (ok) {
      const f = suave(k - passo);
      const a = posNo(passos[passo]), b = posNo(passos[passo + 1]);
      const meio = a.clone().add(b).multiplyScalar(0.5); meio.z += 1.2; meio.y += 0.4;
      const curva = new THREE.QuadraticBezierCurve3(a, meio, b);
      pulso.position.copy(curva.getPoint(f));
      rastro.forEach((m, i) => { const ff = clamp(f - (i + 1) * 0.035); m.position.copy(curva.getPoint(ff)); m.visible = true; m.material.opacity = 0.55 * (1 - i / rastro.length) * (f > 0.02 ? 1 : 0); });
    } else rastro.forEach((m) => { m.visible = false; });
    // HUD
    opacidade(pedido, entre(t, 0.1, 0.6) * (1 - entre(t, P - 0.5, P)));
    linhasHud.forEach((r, i) => opacidade(r, entre(k, i - 0.25, i + 0.05) * (1 - entre(t, P - 0.5, P))));
    renderer.autoClear = true; renderer.render(scene, camera);
    renderer.autoClear = false; renderer.render(hud, hcam); renderer.autoClear = true;
  };
  return { quadro, periodo: P, quadroEstatico: INI + D * 7 + 0.5 };
}

export async function carregarFontes(base = './fontes/') {
  const f = [['Barlow Condensed', 'barlow-condensed-latin-500-normal.woff2', 500], ['Barlow Condensed', 'barlow-condensed-latin-600-normal.woff2', 600],
    ['Barlow', 'barlow-latin-400-normal.woff2', 400], ['Barlow', 'barlow-latin-500-normal.woff2', 500]];
  await Promise.all(f.map(async ([fam, arq, peso]) => { const ff = new FontFace(fam, `url(${base}${arq})`, { weight: String(peso) }); await ff.load(); document.fonts.add(ff); }));
}

export async function criarCena(canvas, nome) {
  return ({ fluxo: cenaFluxo, transformacao: cenaTransformacao, eixos: cenaEixos })[nome](canvas);
}
