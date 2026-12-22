import {
  ACESFilmicToneMapping,
  CubeUVReflectionMapping,
  DataTexture,
  DirectionalLight,
  HalfFloatType,
  HemisphereLight,
  LinearFilter,
  LinearSRGBColorSpace,
  Mesh,
  ObjectLoader,
  OrthographicCamera,
  RGBAFormat,
  Scene,
  WebGLRenderer,
} from "three";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const arrayTypes = { Float32Array, Uint16Array, Uint8Array };
type ChunkRef = { chunk: number };
type Attribute = { array: ChunkRef };
type Part = { name: string; geometry?: string; children?: Part[] };

interface KalePackage {
  chunks: {
    count: number;
    stride: number;
    offset: number;
    length: number;
    mode: string;
    type: keyof typeof arrayTypes;
  }[];
  environment: { data: ChunkRef; width: number; height: number };
  model: {
    object: { children: Part[] };
    geometries: {
      uuid: string;
      data: { attributes: Record<string, Attribute>; index?: Attribute };
    }[];
    materials: { map?: string }[];
  };
}

// Source: https://kalecomputer.com/assets/showcase/kale-587822af3353.bin
// The showcase's KLP1 format stores a Three.js scene followed by meshopt buffers.
async function loadKale(signal: AbortSignal) {
  const response = await fetch("/models/kale-587822af3353.bin", { signal });
  if (!response.ok) throw new Error(`Kale model unavailable (${response.status})`);
  const buffer = await response.arrayBuffer();
  const header = new DataView(buffer);
  if (header.getUint32(0) !== 0x4b4c5031) throw new Error("Invalid Kale model");
  const length = header.getUint32(4, true);
  const manifest: KalePackage = JSON.parse(
    new TextDecoder().decode(new Uint8Array(buffer, 8, length)),
  );

  await MeshoptDecoder.ready;
  signal.throwIfAborted();
  function decode({ chunk }: ChunkRef) {
    const info = manifest.chunks[chunk];
    const bytes = new Uint8Array(info.count * info.stride);
    const source = new Uint8Array(buffer, 8 + length + info.offset, info.length);
    MeshoptDecoder.decodeGltfBuffer(bytes, info.count, info.stride, source, info.mode);
    return new arrayTypes[info.type](bytes.buffer);
  }

  const { model, environment } = manifest;
  const excluded = new Set([
    "kale-pen",
    "woven-carry-strap",
    "strap-anchor-sockets",
    "tablet-screen",
  ]);
  model.object.children = model.object.children.filter(
    ({ name }) => !excluded.has(name),
  );
  const visibleGeometry = new Set<string>();
  function collect(part: Part) {
    if (part.geometry) visibleGeometry.add(part.geometry);
    part.children?.forEach(collect);
  }
  model.object.children.forEach(collect);

  const unpack = (attribute: Attribute) => ({
    ...attribute,
    array: decode(attribute.array),
  });
  const device = new ObjectLoader().parse({
    object: model.object,
    // Only the removed screen and accessories use texture maps in this asset.
    materials: model.materials.filter((material) => !material.map),
    geometries: model.geometries
      .filter(({ uuid }) => visibleGeometry.has(uuid))
      .map(({ data, ...geometry }) => ({
        ...geometry,
        data: {
          ...data,
          attributes: Object.fromEntries(
            Object.entries(data.attributes).map(([key, value]) => [key, unpack(value)]),
          ),
          index: data.index && unpack(data.index),
        },
      })),
  });

  const lighting = new DataTexture(
    decode(environment.data),
    environment.width,
    environment.height,
    RGBAFormat,
    HalfFloatType,
  );
  lighting.mapping = CubeUVReflectionMapping;
  lighting.magFilter = lighting.minFilter = LinearFilter;
  lighting.colorSpace = LinearSRGBColorSpace;
  lighting.needsUpdate = true;
  return { device, lighting };
}

export async function renderKale(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const { device, lighting } = await loadKale(signal);
  signal.throwIfAborted();
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  scene.environment = lighting;
  scene.environmentIntensity = 0.51;
  const key = new DirectionalLight(0xfffaf3, 2.7);
  key.position.set(-5, 8, 7);
  const fill = new DirectionalLight(0xffffff, 0.675);
  fill.position.set(240, 300, -350);
  scene.add(device, key, fill, new HemisphereLight(0xffffff, 0xb3ada5, 0.27));

  // The tablet is already centered and faces +Z. No orbit controls or render loop.
  const camera = new OrthographicCamera(-134, 134, 105, -105, 1, 500);
  camera.position.z = 250;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  const draw = () => renderer.render(scene, camera);
  const dispose = () => {
    canvas.removeEventListener("webglcontextrestored", draw);
    device.traverse((part) => {
      if (!(part instanceof Mesh)) return;
      part.geometry.dispose();
      for (const material of [part.material].flat()) material.dispose();
    });
    lighting.dispose();
    renderer.dispose();
  };
  signal.addEventListener("abort", dispose, { once: true });
  canvas.addEventListener("webglcontextrestored", draw);
  draw();
}
