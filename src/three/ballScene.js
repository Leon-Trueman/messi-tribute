// Self-made 3D ball (three.js): a faceted icosphere with panel seams and blau/grana panels, ink seams and a white orbit cage.
// Follows the pointer (mouse or touch) and spins with scroll. Loaded lazily by Ball3D.jsx.
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  IcosahedronGeometry,
  EdgesGeometry,
  MeshStandardMaterial,
  LineBasicMaterial,
  Mesh,
  LineSegments,
  Group,
  AmbientLight,
  DirectionalLight,
  PointLight,
  Color,
  Float32BufferAttribute,
} from 'three';

export function mount(el, { colors, reduced }) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  el.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0, 7);

  const ball = new Group();
  const core = new IcosahedronGeometry(1.45, 1);
  // Panels: mostly white, with blau and grana faces (per-triangle vertex colours).
  const white = new Color(colors.white);
  const blau = new Color(colors.blau);
  const grana = new Color(colors.grana);
  const faceColors = [];
  for (let f = 0; f < core.attributes.position.count / 3; f++) {
    const c = f % 5 === 0 ? blau : f % 5 === 3 ? grana : white;
    for (let v = 0; v < 3; v++) faceColors.push(c.r, c.g, c.b);
  }
  core.setAttribute('color', new Float32BufferAttribute(faceColors, 3));
  const coreMat = new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.5, metalness: 0.05 });
  ball.add(new Mesh(core, coreMat));
  const seams = new EdgesGeometry(core);
  const seamMat = new LineBasicMaterial({ color: new Color(colors.ink), transparent: true, opacity: 0.6 });
  ball.add(new LineSegments(seams, seamMat));

  const cageGeo = new EdgesGeometry(new IcosahedronGeometry(1.95, 0));
  const cageMat = new LineBasicMaterial({ color: new Color(colors.white), transparent: true, opacity: 0.75 });
  const cage = new LineSegments(cageGeo, cageMat);

  scene.add(ball, cage);
  scene.add(new AmbientLight(0xffffff, 0.55));
  const key = new DirectionalLight(0xffffff, 1.6);
  key.position.set(-3, 4, 5);
  scene.add(key);
  const rim = new PointLight(new Color(colors.blau), 30, 20);
  rim.position.set(3, -2.5, 2);
  scene.add(rim);
  const rim2 = new PointLight(new Color(colors.grana), 22, 20);
  rim2.position.set(-3.5, -1.5, 2.5);
  scene.add(rim2);

  const resize = () => {
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  resize();

  if (reduced) {
    // Reduced motion: one static frame, no pointer or scroll reactions.
    ball.rotation.set(0.35, -0.5, 0);
    cage.rotation.set(0.2, 0.3, 0);
    renderer.render(scene, camera);
    return () => {
      ro.disconnect();
      dispose();
    };
  }

  const target = { x: 0, y: 0 };
  const cur = { x: 0, y: 0 };
  let spin = 0;
  let scrollSpin = 0;
  let lastScroll = window.scrollY;
  let visible = true;
  let raf = 0;

  const onPointer = (e) => {
    target.x = (e.clientX / window.innerWidth) * 2 - 1;
    target.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onScroll = () => {
    const y = window.scrollY;
    scrollSpin += (y - lastScroll) * 0.004;
    lastScroll = y;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });
  window.addEventListener('pointerdown', onPointer, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(tick);
  });
  io.observe(el);

  function tick() {
    raf = 0;
    if (!visible || document.hidden) return;
    cur.x += (target.x - cur.x) * 0.06;
    cur.y += (target.y - cur.y) * 0.06;
    spin += 0.004;
    scrollSpin *= 0.92;
    ball.rotation.y = spin + scrollSpin + cur.x * 0.9;
    ball.rotation.x = cur.y * 0.6 + scrollSpin * 0.4;
    ball.position.x = cur.x * 0.35;
    ball.position.y = -cur.y * 0.25;
    cage.rotation.y = -spin * 0.6 - cur.x * 0.4;
    cage.rotation.z = spin * 0.3;
    cage.position.copy(ball.position);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  }
  const onVis = () => {
    if (!document.hidden && visible && !raf) raf = requestAnimationFrame(tick);
  };
  document.addEventListener('visibilitychange', onVis);
  raf = requestAnimationFrame(tick);

  function dispose() {
    core.dispose();
    seams.dispose();
    cageGeo.dispose();
    coreMat.dispose();
    seamMat.dispose();
    cageMat.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener('pointermove', onPointer);
    window.removeEventListener('pointerdown', onPointer);
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', onVis);
    dispose();
  };
}
