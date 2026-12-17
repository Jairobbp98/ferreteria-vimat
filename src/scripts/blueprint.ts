import {
  AmbientLight, BoxGeometry, DirectionalLight, EdgesGeometry, Group, LineBasicMaterial,
  LineSegments, Mesh, MeshStandardMaterial, OrthographicCamera, Scene, WebGLRenderer,
} from 'three';

export function mountBlueprint(panel: HTMLElement) {
  const host = panel.querySelector<HTMLElement>('.blueprint-scene');
  if (!host) return;

  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const scene = new Scene();
  const camera = new OrthographicCamera(-2, 2, 2, -2, .1, 30);
  camera.position.set(4, 3.2, 6);
  camera.lookAt(0, .2, 0);
  const model = new Group();
  model.rotation.y = -.32;
  scene.add(model, new AmbientLight(0xfff1df, 1.65));
  const light = new DirectionalLight(0xffe3be, 2);
  light.position.set(3, 5, 4);
  scene.add(light);

  const plaster = new MeshStandardMaterial({ color: 0xf08243, roughness: .9 });
  const base = new MeshStandardMaterial({ color: 0x9c512d, roughness: .9 });
  const edge = new LineBasicMaterial({ color: 0xffe3bf, transparent: true, opacity: .92 });
  const blocks = [
    { size: [2.85, .14, 2.45], offset: [0, -.76, 0], material: base },
    { size: [.16, 1.48, 1.85], offset: [-.9, .02, .06], material: plaster },
    { size: [1.92, 1.48, .16], offset: [0, .02, -.85], material: plaster },
    { size: [2.02, .13, 1.85], offset: [0, .82, -.05], material: base },
    { size: [.18, 1.46, .18], offset: [.9, .02, .79], material: plaster },
    { size: [1.1, .13, .48], offset: [.28, -.32, .53], material: plaster },
  ];

  const geometries = blocks.flatMap(({ size, offset, material }) => {
    const geometry = new BoxGeometry(size[0], size[1], size[2]);
    const outline = new EdgesGeometry(geometry);
    const mesh = new Mesh(geometry, material);
    mesh.position.set(offset[0], offset[1], offset[2]);
    mesh.add(new LineSegments(outline, edge));
    model.add(mesh);
    return [geometry, outline];
  });

  let frame = 0;
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      renderer.render(scene, camera);
    });
  }

  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (!width || !height) return;
    const aspect = width / height;
    camera.left = -1.85 * Math.max(1, aspect);
    camera.right = -camera.left;
    camera.top = 1.85 * Math.max(1, 1 / aspect);
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    schedule();
  });

  function turn(event: PointerEvent) {
    const bounds = panel.getBoundingClientRect();
    model.rotation.y = -.44 + (event.clientX - bounds.left) / bounds.width * .42;
    schedule();
  }

  function reset() {
    model.rotation.y = -.32;
    schedule();
  }

  host.append(renderer.domElement);
  resize.observe(host);
  panel.addEventListener('pointermove', turn);
  panel.addEventListener('pointerleave', reset);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    panel.removeEventListener('pointermove', turn);
    panel.removeEventListener('pointerleave', reset);
    geometries.forEach((geometry) => geometry.dispose());
    [plaster, base, edge].forEach((material) => material.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
