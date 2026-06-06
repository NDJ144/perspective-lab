import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

(function () {
  "use strict";

  const mount = document.getElementById("threeStage");
  const fallback = document.getElementById("webglFallback");
  const sceneKicker = document.getElementById("sceneKicker");
  const sceneTitle = document.getElementById("page-title");
  const sceneCopy = document.getElementById("sceneCopy");
  const sceneLesson = document.getElementById("sceneLesson");
  const sceneAdds = document.getElementById("sceneAdds");
  const sceneSees = document.getElementById("sceneSees");
  const sceneLimit = document.getElementById("sceneLimit");
  const stageDimension = document.getElementById("stageDimension");
  const stageHint = document.getElementById("stageHint");
  const prevButton = document.getElementById("prevScene");
  const nextButton = document.getElementById("nextScene");
  const timeControl = document.getElementById("timeControl");
  const timeRange = document.getElementById("timeRange");
  const branchControl = document.getElementById("branchControl");
  const progressDots = Array.from(document.querySelectorAll(".progress-dot"));
  const branchChips = Array.from(document.querySelectorAll(".branch-chip"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!mount) return;

  const STATES = [
    {
      kicker: "Dimension 01",
      title: "1D Line",
      copy:
        "A first dimension is a single direction. Something can move forward or backward along a line, but there is no room to turn aside.",
      lesson: "A line teaches direction before it teaches depth.",
      short: "1D",
      hint: "Only one direction exists.",
      adds: "Direction appears.",
      sees: "A point moving forward or backward.",
      limit: "No width, height, time, or branching outcomes.",
      camera: new THREE.Vector3(0, 1.8, 6.2),
      target: new THREE.Vector3(0, 0, 0),
      fog: 0.03,
      visibility: { line: 1, plane: 0, cube: 0, axes: 0, timeline: 0, branches: 0 },
    },
    {
      kicker: "Dimension 02",
      title: "2D Plane",
      copy:
        "The second dimension opens a surface. Now there is length and width: a flat world of maps, shapes, and paths, but still no height.",
      lesson: "A plane gives room to choose a path, but not yet room to rise above it.",
      short: "2D",
      hint: "A flat map appears: left/right and forward/back.",
      adds: "Width appears.",
      sees: "Shapes, paths, maps, and area.",
      limit: "No height, no depth, and no view from above.",
      camera: new THREE.Vector3(0, 3.2, 5.8),
      target: new THREE.Vector3(0, 0, 0),
      fog: 0.03,
      visibility: { line: 0.08, plane: 1, cube: 0, axes: 0, timeline: 0, branches: 0 },
    },
    {
      kicker: "Dimension 03",
      title: "3D Space",
      copy:
        "Length, width, and height form the world we move through. We can turn around an object, but we still meet it one moment at a time.",
      lesson: "You are inside the room of the moment.",
      short: "3D",
      hint: "Height appears: objects now have depth.",
      adds: "Height appears.",
      sees: "A body you can orbit: length, width, and height.",
      limit: "You still experience only the present moment.",
      camera: new THREE.Vector3(4.8, 3.1, 5.8),
      target: new THREE.Vector3(0, 0.15, 0),
      fog: 0.027,
      visibility: { line: 0, plane: 0, cube: 1, axes: 1, timeline: 0, branches: 0 },
    },
    {
      kicker: "Dimension 04",
      title: "4D Time",
      copy:
        "Add time to space and a moving object is no longer a single dot. Across every moment it draws a worldline: the glowing trail of where it has been, where it is, and where it is going.",
      lesson: "A life is not one instant, but the whole line it travels.",
      short: "4D",
      hint: "Time becomes a direction; the object traces a worldline.",
      adds: "Time becomes a direction.",
      sees: "One object's whole journey, drawn as a single luminous worldline.",
      limit: "It traces one history, not the other ways it could unfold.",
      camera: new THREE.Vector3(0.5, 5.4, 14.6),
      target: new THREE.Vector3(0, 0, 0),
      fog: 0.016,
      visibility: { line: 0, plane: 0, cube: 0, axes: 0, timeline: 1, branches: 0 },
    },
    {
      kicker: "Dimension 05",
      title: "5D Possibility",
      copy:
        "Pull back to the viewpoint of the universe. A single moment is not one thread but a fan of worldlines: many ways the same story could unfold, each its own universe of light.",
      lesson: "We walk one road; from above, every road is held at once.",
      short: "5D",
      hint: "From far above, one moment branches into many possible universes.",
      adds: "Many worldlines coexist.",
      sees: "Countless possible histories branching from one moment, seen from above.",
      limit: "Even this is a glimpse; the whole is held by something greater.",
      camera: new THREE.Vector3(0.5, 11, 17),
      target: new THREE.Vector3(0.4, 0, 0),
      fog: 0.011,
      visibility: { line: 0, plane: 0, cube: 0, axes: 0, timeline: 0, branches: 1 },
    },
  ];

  const HIGHER_VIEW = {
    kicker: "Higher Perspective",
    title: "Held Together",
    copy:
      "From here the branches are not rivals but one tapestry. To see every path at once is not our gift, but it is a glimpse of how the universe itself might be held.",
    lesson: "Awe begins where our small view ends.",
    short: "5D",
    hint: "All possible universes, held in a single view.",
    adds: "Every path, at once.",
    sees: "All the possible universes together, as one whole.",
    limit: "We only glimpse it; we do not hold it.",
    camera: new THREE.Vector3(1, 15, 23),
    target: new THREE.Vector3(0.4, 0, 0),
    fog: 0.009,
  };

  const palette = {
    blue: 0x66c7ff,
    violet: 0xc284ff,
    green: 0x9be987,
    amber: 0xf2c875,
    rose: 0xff8fbd,
    white: 0xf7efe0,
  };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (error) {
    if (fallback) {
      fallback.innerHTML =
        "<p>Your browser could not start the 3D renderer. The written guide still explains the dimensions.</p>";
    }
    return;
  }

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x030712, 0.03);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
  camera.position.copy(STATES[0].camera);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);
  mount.classList.add("is-loaded");

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !reducedMotion;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.minDistance = 3.4;
  controls.maxDistance = 46;
  controls.target.copy(STATES[0].target);

  scene.add(new THREE.AmbientLight(0x9fb7ff, 0.55));

  const keyLight = new THREE.PointLight(palette.blue, 28, 18);
  keyLight.position.set(-3.6, 3.8, 4.6);
  scene.add(keyLight);

  const warmLight = new THREE.PointLight(palette.amber, 16, 16);
  warmLight.position.set(4, 2.2, -3.4);
  scene.add(warmLight);

  const groups = {
    line: new THREE.Group(),
    plane: new THREE.Group(),
    cube: new THREE.Group(),
    axes: new THREE.Group(),
    timeline: new THREE.Group(),
    branches: new THREE.Group(),
  };

  Object.values(groups).forEach((group) => scene.add(group));

  const visibility = {
    current: { line: 1, plane: 0.04, cube: 0, axes: 0, timeline: 0, branches: 0 },
    target: { line: 1, plane: 0.04, cube: 0, axes: 0, timeline: 0, branches: 0 },
  };

  const sceneTarget = {
    camera: STATES[0].camera.clone(),
    target: STATES[0].target.clone(),
  };

  let activeScene = 0;
  let activeBranch = 0;
  let higherMode = false;
  let timeProgress = 0.5;
  let fogTarget = STATES[0].fog;

  const materialRegistry = new WeakSet();

  function registerMaterial(material) {
    if (!material || materialRegistry.has(material)) return material;
    material.transparent = true;
    if (material.userData.baseOpacity == null) {
      material.userData.baseOpacity = material.opacity == null ? 1 : material.opacity;
    }
    materialRegistry.add(material);
    return material;
  }

  function applyGroupOpacity(group, opacity) {
    group.traverse((object) => {
      const material = object.material;
      if (!material) return;
      const materials = Array.isArray(material) ? material : [material];
      materials.forEach((mat) => {
        registerMaterial(mat);
        mat.opacity = mat.userData.baseOpacity * opacity;
        mat.depthWrite = opacity > 0.72;
      });
      object.visible = opacity > 0.015;
    });
  }

  function makeLine(points, color, opacity) {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = registerMaterial(
      new THREE.LineBasicMaterial({
        color,
        opacity,
        transparent: true,
        blending: THREE.AdditiveBlending,
      })
    );
    return new THREE.Line(geometry, material);
  }

  function makeCubeOutline(size, color, opacity) {
    const geometry = new THREE.BoxGeometry(size, size, size);
    const edges = new THREE.EdgesGeometry(geometry);
    const material = registerMaterial(
      new THREE.LineBasicMaterial({
        color,
        opacity,
        transparent: true,
        blending: THREE.AdditiveBlending,
      })
    );
    return new THREE.LineSegments(edges, material);
  }

  function makeTextSprite(text, color, scale) {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 192;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "700 54px Cinzel, Times New Roman, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(102, 199, 255, 0.72)";
    ctx.shadowBlur = 18;
    ctx.fillStyle = color;
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = registerMaterial(
      new THREE.SpriteMaterial({
        map: texture,
        opacity: 0.86,
        transparent: true,
        depthWrite: false,
      })
    );
    const sprite = new THREE.Sprite(material);
    sprite.scale.set(scale * 4, scale, 1);
    return sprite;
  }

  function addStarfield() {
    const count = 1500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < count; i += 1) {
      const radius = 30 + Math.random() * 96;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(THREE.MathUtils.randFloatSpread(2));
      const offset = i * 3;
      positions[offset] = radius * Math.sin(phi) * Math.cos(theta);
      positions[offset + 1] = radius * Math.cos(phi);
      positions[offset + 2] = radius * Math.sin(phi) * Math.sin(theta);

      color.setHSL(0.58 + Math.random() * 0.12, 0.45, 0.68 + Math.random() * 0.22);
      colors[offset] = color.r;
      colors[offset + 1] = color.g;
      colors[offset + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = registerMaterial(
      new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );

    const stars = new THREE.Points(geometry, material);
    scene.add(stars);
    return stars;
  }

  function makeRadialTexture(inner, outer) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, inner);
    gradient.addColorStop(0.5, outer);
    gradient.addColorStop(1, "rgba(3, 7, 18, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  function addNebula() {
    const specs = [
      { inner: "rgba(102, 199, 255, 0.5)", outer: "rgba(64, 110, 180, 0.16)", pos: [-22, 9, -46], scale: 52 },
      { inner: "rgba(194, 132, 255, 0.42)", outer: "rgba(120, 70, 160, 0.14)", pos: [26, -8, -54], scale: 60 },
    ];
    specs.forEach((spec) => {
      const material = registerMaterial(
        new THREE.SpriteMaterial({
          map: makeRadialTexture(spec.inner, spec.outer),
          transparent: true,
          opacity: 0.6,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      const sprite = new THREE.Sprite(material);
      sprite.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      sprite.scale.set(spec.scale, spec.scale, 1);
      scene.add(sprite);
    });
  }

  function buildLineScene() {
    const lineBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 6.4, 18),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.amber,
          opacity: 0.62,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    lineBody.rotation.z = Math.PI / 2;
    groups.line.add(lineBody);

    const line = makeLine(
      [new THREE.Vector3(-3.2, 0, 0), new THREE.Vector3(3.2, 0, 0)],
      palette.amber,
      1
    );
    groups.line.add(line);

    const glow = makeLine(
      [new THREE.Vector3(-3.35, 0, 0), new THREE.Vector3(3.35, 0, 0)],
      palette.amber,
      0.18
    );
    glow.scale.set(1, 1.08, 1.08);
    groups.line.add(glow);

    [-3.2, 3.2].forEach((x, index) => {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.12, 0.32, 28),
        registerMaterial(
          new THREE.MeshBasicMaterial({
            color: palette.amber,
            opacity: 0.82,
            transparent: true,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      cone.position.set(x, 0, 0);
      cone.rotation.z = index === 0 ? Math.PI / 2 : -Math.PI / 2;
      groups.line.add(cone);
    });

    const traveler = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 32, 16),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.white,
          opacity: 0.92,
          transparent: true,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    traveler.userData.pathRadius = 2.35;
    traveler.userData.baseOpacity = 0.92;
    groups.line.add(traveler);
    groups.line.userData.traveler = traveler;

    const label = makeTextSprite("one direction", "#f2c875", 0.26);
    label.position.set(0, 0.54, 0);
    groups.line.add(label);

    const back = makeTextSprite("back", "#cfd7e6", 0.2);
    back.position.set(-3.45, -0.42, 0);
    groups.line.add(back);

    const forward = makeTextSprite("forward", "#cfd7e6", 0.2);
    forward.position.set(3.45, -0.42, 0);
    groups.line.add(forward);
  }

  function buildPlaneScene() {
    const planeMaterial = registerMaterial(
      new THREE.MeshBasicMaterial({
        color: palette.blue,
        opacity: 0.07,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4, 1, 1), planeMaterial);
    plane.rotation.x = -Math.PI / 2;
    groups.plane.add(plane);

    const grid = new THREE.GridHelper(4.4, 6, palette.blue, palette.violet);
    grid.material = registerMaterial(grid.material);
    grid.material.opacity = 0.32;
    grid.material.transparent = true;
    grid.material.blending = THREE.AdditiveBlending;
    groups.plane.add(grid);

    const boundary = makeLine(
      [
        new THREE.Vector3(-2.2, 0.01, -2.2),
        new THREE.Vector3(2.2, 0.01, -2.2),
        new THREE.Vector3(2.2, 0.01, 2.2),
        new THREE.Vector3(-2.2, 0.01, 2.2),
        new THREE.Vector3(-2.2, 0.01, -2.2),
      ],
      palette.violet,
      0.72
    );
    groups.plane.add(boundary);

    const path = makeLine(
      [
        new THREE.Vector3(-1.8, 0.03, -1.2),
        new THREE.Vector3(-0.7, 0.03, 0.4),
        new THREE.Vector3(0.35, 0.03, -0.25),
        new THREE.Vector3(1.55, 0.03, 1.15),
      ],
      palette.green,
      0.58
    );
    groups.plane.add(path);

    const flatShape = new THREE.Mesh(
      new THREE.CircleGeometry(0.22, 40),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.green,
          opacity: 0.72,
          transparent: true,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
        })
      )
    );
    flatShape.rotation.x = -Math.PI / 2;
    flatShape.position.set(-0.7, 0.06, 0.4);
    groups.plane.add(flatShape);

    const xLabel = makeTextSprite("width", "#66c7ff", 0.22);
    xLabel.position.set(2.75, 0.26, 0);
    groups.plane.add(xLabel);

    const yLabel = makeTextSprite("length", "#c284ff", 0.22);
    yLabel.position.set(0, 0.26, 2.75);
    groups.plane.add(yLabel);

    const label = makeTextSprite("flat world", "#d8c5ff", 0.25);
    label.position.set(0, 0.36, 2.55);
    groups.plane.add(label);
  }

  function buildCubeScene() {
    const glassMaterial = registerMaterial(
      new THREE.MeshBasicMaterial({
        color: palette.blue,
        opacity: 0.045,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const cubeBody = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.1, 2.1), glassMaterial);
    groups.cube.add(cubeBody);

    const cubeEdges = makeCubeOutline(2.1, palette.blue, 0.92);
    groups.cube.add(cubeEdges);

    const innerEdges = makeCubeOutline(1.18, palette.violet, 0.42);
    innerEdges.rotation.set(0.4, 0.2, 0.18);
    groups.cube.add(innerEdges);

    const haloMaterial = registerMaterial(
      new THREE.MeshBasicMaterial({
        color: palette.violet,
        opacity: 0.075,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.012, 12, 128), haloMaterial);
    halo.rotation.set(Math.PI / 2, 0, 0);
    groups.cube.add(halo);
  }

  function buildAxes() {
    const axisLength = 2.7;
    const axes = [
      {
        label: "x",
        color: palette.rose,
        points: [new THREE.Vector3(-axisLength, -1.28, -1.28), new THREE.Vector3(axisLength, -1.28, -1.28)],
        labelPosition: new THREE.Vector3(axisLength + 0.32, -1.28, -1.28),
      },
      {
        label: "y",
        color: palette.green,
        points: [new THREE.Vector3(-1.28, -axisLength, -1.28), new THREE.Vector3(-1.28, axisLength, -1.28)],
        labelPosition: new THREE.Vector3(-1.28, axisLength + 0.34, -1.28),
      },
      {
        label: "z",
        color: palette.blue,
        points: [new THREE.Vector3(-1.28, -1.28, -axisLength), new THREE.Vector3(-1.28, -1.28, axisLength)],
        labelPosition: new THREE.Vector3(-1.28, -1.28, axisLength + 0.34),
      },
    ];

    axes.forEach((axis) => {
      const line = makeLine(axis.points, axis.color, 0.78);
      groups.axes.add(line);

      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.09, 0.26, 24),
        registerMaterial(
          new THREE.MeshBasicMaterial({
            color: axis.color,
            opacity: 0.88,
            transparent: true,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      cone.position.copy(axis.points[1]);
      if (axis.label === "x") cone.rotation.z = -Math.PI / 2;
      if (axis.label === "z") cone.rotation.x = Math.PI / 2;
      groups.axes.add(cone);

      const label = makeTextSprite(axis.label, "#f7efe0", 0.35);
      label.position.copy(axis.labelPosition);
      groups.axes.add(label);
    });
  }

  const WORLDLINE_X0 = -4;
  const WORLDLINE_X1 = 4;
  const WORLDLINE_TURNS = 3;
  const WORLDLINE_RADIUS = 1.05;
  const WORLDLINE_SEGMENTS = 260;
  let worldlineTrail;
  let worldlinePlanet;
  let worldlineStar;
  let worldlineNowLabel;

  function worldlinePoint(t) {
    const x = THREE.MathUtils.lerp(WORLDLINE_X0, WORLDLINE_X1, t);
    const angle = t * WORLDLINE_TURNS * Math.PI * 2;
    return new THREE.Vector3(
      x,
      Math.sin(angle) * WORLDLINE_RADIUS,
      Math.cos(angle) * WORLDLINE_RADIUS
    );
  }

  function buildWorldline() {
    const axis = makeLine(
      [new THREE.Vector3(WORLDLINE_X0, 0, 0), new THREE.Vector3(WORLDLINE_X1, 0, 0)],
      palette.amber,
      0.32
    );
    groups.timeline.add(axis);

    const arrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.13, 0.4, 24),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.amber,
          opacity: 0.7,
          transparent: true,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    arrow.position.set(WORLDLINE_X1 + 0.26, 0, 0);
    arrow.rotation.z = -Math.PI / 2;
    groups.timeline.add(arrow);

    const points = [];
    for (let i = 0; i <= WORLDLINE_SEGMENTS; i += 1) {
      points.push(worldlinePoint(i / WORLDLINE_SEGMENTS));
    }
    const curve = new THREE.CatmullRomCurve3(points);

    const fullTube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, WORLDLINE_SEGMENTS, 0.022, 10, false),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.blue,
          opacity: 0.16,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    groups.timeline.add(fullTube);

    const trailGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const trailMaterial = registerMaterial(
      new THREE.LineBasicMaterial({
        color: palette.white,
        opacity: 0.92,
        transparent: true,
        blending: THREE.AdditiveBlending,
      })
    );
    worldlineTrail = new THREE.Line(trailGeometry, trailMaterial);
    groups.timeline.add(worldlineTrail);

    [0, 0.25, 0.5, 0.75, 1].forEach((t) => {
      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(0.05, 12, 10),
        registerMaterial(
          new THREE.MeshBasicMaterial({
            color: palette.amber,
            opacity: 0.5,
            transparent: true,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      marker.position.copy(worldlinePoint(t));
      groups.timeline.add(marker);
    });

    worldlineStar = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 26, 20),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.amber,
          opacity: 0.96,
          transparent: true,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    groups.timeline.add(worldlineStar);

    const starHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 20, 16),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.amber,
          opacity: 0.14,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    worldlineStar.add(starHalo);

    worldlinePlanet = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 24, 18),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.blue,
          opacity: 0.96,
          transparent: true,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    groups.timeline.add(worldlinePlanet);

    worldlineNowLabel = makeTextSprite("now", "#f7efe0", 0.22);
    groups.timeline.add(worldlineNowLabel);

    const pastLabel = makeTextSprite("past", "#9aa8c4", 0.24);
    pastLabel.position.set(WORLDLINE_X0 - 0.1, -0.6, 0);
    groups.timeline.add(pastLabel);

    const futureLabel = makeTextSprite("future", "#9aa8c4", 0.24);
    futureLabel.position.set(WORLDLINE_X1 + 0.1, -0.6, 0);
    groups.timeline.add(futureLabel);

    const title = makeTextSprite("a worldline through time", "#f2c875", 0.27);
    title.position.set(0, WORLDLINE_RADIUS + 1.05, 0);
    groups.timeline.add(title);
  }

  const branches = [];

  function makeGalaxy(colorHex) {
    const count = 150;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const base = new THREE.Color(colorHex);
    const core = new THREE.Color(0xfff3d6);
    const arms = 3;
    const maxR = 0.62;
    for (let i = 0; i < count; i += 1) {
      const dist = Math.pow(Math.random(), 0.6) * maxR;
      const arm = i % arms;
      const angle = arm * ((Math.PI * 2) / arms) + dist * 4.2 + (Math.random() - 0.5) * 0.5;
      const offset = i * 3;
      positions[offset] = Math.cos(angle) * dist;
      positions[offset + 1] = (Math.random() - 0.5) * 0.05;
      positions[offset + 2] = Math.sin(angle) * dist;
      const c = base.clone().lerp(core, THREE.MathUtils.clamp(1 - dist / maxR, 0, 1) * 0.85);
      colors[offset] = c.r;
      colors[offset + 1] = c.g;
      colors[offset + 2] = c.b;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = registerMaterial(
      new THREE.PointsMaterial({
        size: 0.07,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    return new THREE.Points(geometry, material);
  }

  function buildBranches() {
    const origin = new THREE.Vector3(-3.6, 0, 0);
    const branchSpecs = [
      { label: "Universe A", color: palette.blue, endZ: -2.7 },
      { label: "Universe B", color: palette.green, endZ: -0.9 },
      { label: "Universe C", color: palette.amber, endZ: 0.9 },
      { label: "Universe D", color: palette.violet, endZ: 2.7 },
    ];
    const endX = 3.0;

    const originMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 28, 20),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.white,
          opacity: 0.96,
          transparent: true,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    originMesh.position.copy(origin);
    groups.branches.add(originMesh);

    const originRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.4, 0.02, 14, 56),
      registerMaterial(
        new THREE.MeshBasicMaterial({
          color: palette.amber,
          opacity: 0.5,
          transparent: true,
          blending: THREE.AdditiveBlending,
        })
      )
    );
    originRing.position.copy(origin);
    originRing.rotation.x = Math.PI / 2;
    groups.branches.add(originRing);

    const originLabel = makeTextSprite("this moment", "#f2c875", 0.26);
    originLabel.position.copy(origin).add(new THREE.Vector3(0, 0.66, 0));
    groups.branches.add(originLabel);

    branchSpecs.forEach((spec) => {
      const end = new THREE.Vector3(endX, 0, spec.endZ);
      const mid = new THREE.Vector3(
        origin.x + (endX - origin.x) * 0.5,
        0.18,
        spec.endZ * 0.42
      );
      const curve = new THREE.CatmullRomCurve3([origin, mid, end]);
      const points = curve.getPoints(80);

      const line = makeLine(points, spec.color, 0.5);

      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 80, 0.03, 12, false),
        registerMaterial(
          new THREE.MeshBasicMaterial({
            color: spec.color,
            opacity: 0.4,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      );

      const glow = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 80, 0.075, 12, false),
        registerMaterial(
          new THREE.MeshBasicMaterial({
            color: spec.color,
            opacity: 0.1,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        )
      );

      const dots = new THREE.Group();
      [0.34, 0.56, 0.78].forEach((t) => {
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.05, 12, 10),
          registerMaterial(
            new THREE.MeshBasicMaterial({
              color: spec.color,
              opacity: 0.7,
              transparent: true,
              blending: THREE.AdditiveBlending,
            })
          )
        );
        dot.position.copy(curve.getPointAt(t));
        dots.add(dot);
      });

      const galaxy = makeGalaxy(spec.color);
      galaxy.position.copy(end);
      galaxy.rotation.x = -0.35;

      const coreColor = new THREE.Color(spec.color).lerp(new THREE.Color(palette.white), 0.6);
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 20, 16),
        registerMaterial(
          new THREE.MeshBasicMaterial({
            color: coreColor,
            opacity: 0.92,
            transparent: true,
            blending: THREE.AdditiveBlending,
          })
        )
      );
      core.position.copy(end);

      const label = makeTextSprite(spec.label, "#f7efe0", 0.24);
      label.position.copy(end).add(new THREE.Vector3(0, 0.72, 0));

      groups.branches.add(glow, line, tube, dots, galaxy, core, label);

      branches.push({ line, tube, glow, dots, galaxy, core, label, color: spec.color });
    });
  }

  const stars = addStarfield();
  addNebula();
  buildLineScene();
  buildPlaneScene();
  buildCubeScene();
  buildAxes();
  buildWorldline();
  buildBranches();

  function updateTimeProgress(value) {
    timeProgress = value;
    const p = worldlinePoint(value);
    if (worldlinePlanet) worldlinePlanet.position.copy(p);
    if (worldlineStar) worldlineStar.position.set(p.x, 0, 0);
    if (worldlineNowLabel) worldlineNowLabel.position.set(p.x, p.y + 0.42, p.z);
    if (worldlineTrail) {
      const count = THREE.MathUtils.clamp(
        Math.floor(value * WORLDLINE_SEGMENTS) + 1,
        2,
        WORLDLINE_SEGMENTS + 1
      );
      worldlineTrail.geometry.setDrawRange(0, count);
    }
  }

  function updateBranchState() {
    branches.forEach((branch, index) => {
      const selected = higherMode || index === activeBranch;
      branch.line.material.userData.baseOpacity = selected ? 0.95 : 0.28;
      branch.tube.material.userData.baseOpacity = selected ? 0.78 : 0.14;
      branch.glow.material.userData.baseOpacity = selected ? 0.2 : 0.045;
      branch.core.material.userData.baseOpacity = selected ? 0.96 : 0.4;
      branch.galaxy.material.userData.baseOpacity = selected ? 0.95 : 0.32;
      branch.label.material.userData.baseOpacity = selected ? 0.98 : 0.4;
      branch.dots.children.forEach((dot) => {
        dot.material.userData.baseOpacity = selected ? 0.9 : 0.2;
      });
      const galaxyScale = selected ? 1.18 : 0.92;
      branch.galaxy.scale.lerp(
        new THREE.Vector3(galaxyScale, galaxyScale, galaxyScale),
        reducedMotion ? 1 : 0.2
      );
      const coreScale = selected ? 1.15 : 1;
      branch.core.scale.lerp(
        new THREE.Vector3(coreScale, coreScale, coreScale),
        reducedMotion ? 1 : 0.2
      );
    });

    branchChips.forEach((chip, index) => {
      chip.classList.toggle("is-active", !higherMode && index === activeBranch);
    });
  }

  function renderCopy() {
    const source = higherMode ? HIGHER_VIEW : STATES[activeScene];
    sceneKicker.textContent = source.kicker;
    sceneTitle.textContent = source.title;
    sceneCopy.textContent = source.copy;
    sceneLesson.textContent = source.lesson;
    sceneAdds.textContent = source.adds;
    sceneSees.textContent = source.sees;
    sceneLimit.textContent = source.limit;
    stageDimension.textContent = source.short;
    stageHint.textContent = source.hint;

    progressDots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === activeScene);
      dot.setAttribute("aria-current", index === activeScene ? "step" : "false");
    });

    prevButton.disabled = activeScene === 0 && !higherMode;
    nextButton.textContent = activeScene < STATES.length - 1 ? "Continue" : higherMode ? "Choose Again" : "Hold the View";
    timeControl.hidden = activeScene !== 3;
    branchControl.hidden = activeScene !== 4;
  }

  function setScene(index, instant) {
    activeScene = THREE.MathUtils.clamp(index, 0, STATES.length - 1);
    higherMode = false;
    const state = STATES[activeScene];
    sceneTarget.camera.copy(state.camera);
    sceneTarget.target.copy(state.target);
    Object.assign(visibility.target, state.visibility);
    fogTarget = state.fog;
    if (instant) {
      Object.assign(visibility.current, state.visibility);
      camera.position.copy(state.camera);
      controls.target.copy(state.target);
      scene.fog.density = state.fog;
    }
    renderCopy();
    updateBranchState();
  }

  function setHigherMode(enabled) {
    higherMode = enabled;
    if (higherMode) {
      sceneTarget.camera.copy(HIGHER_VIEW.camera);
      sceneTarget.target.copy(HIGHER_VIEW.target);
      Object.assign(visibility.target, STATES[4].visibility);
      fogTarget = HIGHER_VIEW.fog;
    } else {
      sceneTarget.camera.copy(STATES[4].camera);
      sceneTarget.target.copy(STATES[4].target);
      fogTarget = STATES[4].fog;
    }
    renderCopy();
    updateBranchState();
  }

  progressDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      setScene(Number(dot.dataset.scene));
    });
  });

  prevButton.addEventListener("click", () => {
    if (higherMode) {
      setHigherMode(false);
      return;
    }
    setScene(activeScene - 1);
  });

  nextButton.addEventListener("click", () => {
    if (activeScene < STATES.length - 1) {
      setScene(activeScene + 1);
      return;
    }
    setHigherMode(!higherMode);
  });

  timeRange.addEventListener("input", (event) => {
    updateTimeProgress(Number(event.target.value) / 100);
  });

  branchChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      higherMode = false;
      activeBranch = Number(chip.dataset.branch);
      sceneTarget.camera.copy(STATES[4].camera);
      sceneTarget.target.copy(STATES[4].target);
      fogTarget = STATES[4].fog;
      renderCopy();
      updateBranchState();
    });
  });

  function resizeRenderer() {
    const width = mount.clientWidth;
    const height = mount.clientHeight;
    if (!width || !height) return;
    const needsResize = renderer.domElement.width !== Math.floor(width * renderer.getPixelRatio())
      || renderer.domElement.height !== Math.floor(height * renderer.getPixelRatio());

    if (needsResize) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }
  }

  const clock = new THREE.Clock();

  function animate() {
    const elapsed = clock.getElapsedTime();

    resizeRenderer();

    if (!reducedMotion) {
      stars.rotation.y = elapsed * 0.012;
      if (groups.line.userData.traveler) {
        groups.line.userData.traveler.position.x = Math.sin(elapsed * 0.9) * groups.line.userData.traveler.userData.pathRadius;
      }
      groups.plane.rotation.y = Math.sin(elapsed * 0.22) * 0.08;
      groups.cube.rotation.y = elapsed * 0.18;
      groups.cube.rotation.x = Math.sin(elapsed * 0.45) * 0.08;
      if (worldlineStar) worldlineStar.scale.setScalar(1 + Math.sin(elapsed * 2.2) * 0.06);
      for (let i = 0; i < branches.length; i += 1) {
        if (branches[i].galaxy) branches[i].galaxy.rotation.y += 0.0035;
      }
    }

    updateTimeProgress(timeProgress);
    updateBranchState();

    const cameraLerp = reducedMotion ? 1 : 0.045;
    camera.position.lerp(sceneTarget.camera, cameraLerp);
    controls.target.lerp(sceneTarget.target, cameraLerp);
    scene.fog.density = THREE.MathUtils.lerp(scene.fog.density, fogTarget, reducedMotion ? 1 : 0.05);

    Object.keys(visibility.current).forEach((key) => {
      visibility.current[key] = THREE.MathUtils.lerp(
        visibility.current[key],
        visibility.target[key],
        reducedMotion ? 1 : 0.09
      );
      applyGroupOpacity(groups[key], visibility.current[key]);
    });

    controls.update();
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  const HASH_TO_SCENE = { "1d": 0, "2d": 1, "3d": 2, "4d": 3, "5d": 4 };

  function applyHash() {
    const key = (window.location.hash || "").replace("#", "").toLowerCase();
    if (HASH_TO_SCENE[key] != null) {
      setScene(HASH_TO_SCENE[key], true);
    }
  }

  window.addEventListener("hashchange", applyHash);

  updateTimeProgress(timeProgress);
  updateBranchState();
  renderCopy();
  resizeRenderer();
  applyHash();
  requestAnimationFrame(animate);
})();
