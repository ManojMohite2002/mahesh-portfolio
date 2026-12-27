import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useState, useRef } from "react";
import { useReducedMotion } from "motion/react";
import {
  CatmullRomCurve3,
  Vector3,
  Group,
  Shape,
  SphereGeometry,
  Object3D,
  InstancedMesh,
  MeshStandardMaterial,
  Color,
  MathUtils,
} from "three";
import { Smile } from "lucide-react";
type V = [number, number, number];
const skin = "#bb7046",
  hair = "#291c1b",
  coffee = "#3c2019",
  coat = "#c89968",
  cream = "#fff4dc";
function Oval({
  p,
  s,
  c,
  r = 0,
  gloss = 0.62,
}: {
  p: V;
  s: V;
  c: string;
  r?: number;
  gloss?: number;
}) {
  return (
    <mesh position={p} scale={s} rotation-z={r}>
      <sphereGeometry args={[1, 40, 28]} />
      <meshStandardMaterial color={c} roughness={gloss} />
    </mesh>
  );
}
function Stroke({
  pts,
  width,
  c,
  closed = false,
}: {
  pts: V[];
  width: number;
  c: string;
  closed?: boolean;
}) {
  const path = useMemo(
    () =>
      new CatmullRomCurve3(
        pts.map((v) => new Vector3(...v)),
        closed,
      ),
    [pts, closed],
  );
  return (
    <mesh>
      <tubeGeometry args={[path, closed ? 64 : 28, width, 10, closed]} />
      <meshStandardMaterial color={c} roughness={0.39} />
    </mesh>
  );
}
function Panel({ pts, c, z }: { pts: number[][]; c: string; z: number }) {
  const shape = new Shape();
  pts.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  return (
    <mesh position-z={z}>
      <extrudeGeometry
        args={[
          shape,
          {
            depth: 0.018,
            bevelThickness: 0.012,
            bevelSize: 0.012,
            bevelSegments: 3,
          },
        ]}
      />
      <meshStandardMaterial color={c} />
    </mesh>
  );
}
// Hairline follows the skull, with a short tapered cut around the temples.
function CrewCut() {
  const cap = useMemo(() => {
    const shell = new SphereGeometry(1, 96, 42, 0, Math.PI * 2, 0, Math.PI / 2);
    const at = (a: number, t: number) => {
      const front = Math.max(0, Math.sin(a));
      const end =
        1.66 - 0.81 * Math.pow(front, 0.55) + 0.028 * Math.cos(6 * a) * front;
      const u = t * end;
      return new Vector3(
        -1.013 * Math.cos(a) * Math.sin(u),
        1.15 * Math.cos(u) + 0.04,
        0.949 * Math.sin(a) * Math.sin(u) - 0.04,
      );
    };
    const pos = shell.attributes.position;
    for (let i = 0; i < pos.count; i++)
      pos.setXYZ(
        i,
        ...at(((i % 97) / 96) * Math.PI * 2, Math.floor(i / 97) / 42).toArray(),
      );
    shell.computeVertexNormals();
    const strands = new InstancedMesh(
      new SphereGeometry(1, 6, 5),
      new MeshStandardMaterial({ roughness: 0.82 }),
      3900,
    );
    const obj = new Object3D();
    let seed = 26;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < strands.count; i++) {
      const t = Math.sqrt(rand()),
        point = at(rand() * Math.PI * 2, t);
      obj.position.copy(point);
      obj.quaternion.setFromUnitVectors(
        new Vector3(0, 1, 0),
        point
          .clone()
          .normalize()
          .add(new Vector3(0.32 + rand() * 0.3, 0, -0.25))
          .normalize(),
      );
      obj.scale.set(0.02, 0.035 + (0.11 + rand() * 0.07) * (1 - t), 0.02);
      obj.updateMatrix();
      strands.setMatrixAt(i, obj.matrix);
      strands.setColorAt(
        i,
        new Color()
          .setScalar(0.008 + rand() * 0.017)
          .multiply(new Color(1, 0.66, 0.49)),
      );
    }
    return { shell, strands };
  }, []);
  return (
    <>
      <mesh geometry={cap.shell}>
        <meshStandardMaterial color={hair} />
      </mesh>
      <primitive object={cap.strands} />
    </>
  );
}

function HeadShape() {
  const geometry = useMemo(() => {
    const g = new SphereGeometry(1, 96, 84);
    const attr = g.attributes.position;
    for (let i = 0; i < attr.count; i++) {
      const y = attr.getY(i),
        x = attr.getX(i),
        z = attr.getZ(i);
      const lower = MathUtils.smoothstep(-y, 0.03, 0.84);
      attr.setXYZ(
        i,
        x * (1 + 0.1 * lower),
        y * 1.108,
        z * (0.925 + lower * 0.06) - 0.04 + lower * 0.085,
      );
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={skin} roughness={0.76} />
    </mesh>
  );
}
function Face({ greeting }: { greeting: number }) {
  const lids = useRef<Group>(null!),
    head = useRef<Group>(null!),
    eyes = useRef<Group>(null!),
    brows = useRef<Group>(null!),
    mouth = useRef<Group>(null!);
  const reduce = useReducedMotion(),
    begin = useRef(0),
    last = useRef(-1);
  useFrame(({ clock, pointer }, dt) => {
    const now = clock.elapsedTime;
    if (last.current !== greeting) {
      last.current = greeting;
      begin.current = now;
    }
    const t = now - begin.current;
    const pulse = (at: number, len: number) =>
      Math.exp(-(((t - at) / len) ** 2));
    const grin = reduce
      ? greeting % 2
      : MathUtils.smoothstep(t, 0, 0.48) *
        (1 - MathUtils.smoothstep(t, 1.65, 2.6));
    const turn = reduce ? 0 : 0.16 * pointer.x + 0.018 * Math.sin(now * 0.85);
    const pitch = reduce
      ? 0
      : -0.1 * pointer.y + 0.1 * pulse(0.55, 0.23) - 0.05 * pulse(0.99, 0.28);
    const group = head.current;
    group.rotation.y = MathUtils.damp(group.rotation.y, turn, 5, dt);
    group.rotation.x = MathUtils.damp(group.rotation.x, pitch, 7, dt);
    group.rotation.z = reduce
      ? 0
      : -0.018 - 0.07 * grin + 0.022 * Math.sin(now);
    group.position.y = reduce
      ? 0.36
      : 0.36 + 0.009 * Math.sin(now * 1.5) - 0.045 * pulse(0.55, 0.23);
    const blink = reduce
      ? 0
      : Math.max(
          pulse(0.45, 0.062),
          Math.exp(-((((now % 4.7) - 3.25) / 0.075) ** 2)),
        );
    lids.current.visible = blink >= 0.82;
    eyes.current.visible = blink < 0.82;
    eyes.current.scale.y = (1 - 0.997 * blink) * (1 - 0.1 * grin);
    brows.current.position.y = 0.05 * grin;
    mouth.current.scale.set(1 + 0.14 * grin, 0.7 + 0.6 * grin, 1);
  });
  return (
    <group ref={head} position={[0, 0.36, 0]}>
      <HeadShape />
      <CrewCut />
      {[-1, 1].map((k) => (
        <group key={k} scale-x={k}>
          <Oval
            p={[0.975, -0.135, -0.03]}
            s={[0.185, 0.266, 0.132]}
            c={skin}
            r={-0.26}
          />
          <Oval
            p={[1.025, -0.145, 0.06]}
            s={[0.085, 0.141, 0.05]}
            c="#994c32"
          />
          <Stroke
            pts={[
              [0.813, 0.015, 0.824],
              [0.979, 0.02, 0.34],
              [1, 0.065, -0.03],
            ]}
            c={hair}
            width={0.028}
          />
        </group>
      ))}
      <group ref={brows}>
        {[-1, 1].map((k) => (
          <group key={k} scale-x={k}>
            <Stroke
              pts={[
                [0.163, 0.328, 0.81],
                [0.36, 0.393, 0.77],
                [0.535, 0.385, 0.683],
                [0.66, 0.338, 0.59],
              ]}
              c={hair}
              width={0.048}
            />
            <Oval p={[0.16, 0.327, 0.81]} s={[0.048, 0.048, 0.048]} c={hair} />
          </group>
        ))}
      </group>

      <group ref={lids} visible={false}>
        {[-1, 1].map((k) => (
          <group
            key={k}
            position={[0.394 * k, -0.044, 0.766]}
            rotation-y={k * 0.29}
          >
            <Stroke
              pts={[
                [-0.192, 0, 0.055],
                [0, -0.024, 0.084],
                [0.192, 0, 0.055],
              ]}
              c={coffee}
              width={0.012}
            />
          </group>
        ))}
      </group>
      <group ref={eyes} position-y={-0.044}>
        {[-1, 1].map((k) => (
          <group key={k} position={[0.394 * k, 0, 0.766]} rotation-y={k * 0.29}>
            <Oval p={[0, 0, 0]} s={[0.226, 0.203, 0.113]} c="#fff3e3" />
            <Oval
              p={[-k * 0.025, 0, 0.089]}
              s={[0.148, 0.175, 0.06]}
              c={coffee}
              gloss={0.29}
            />
            <Oval
              p={[-k * 0.025, 0, 0.128]}
              s={[0.105, 0.13, 0.036]}
              c="#170f10"
              gloss={0.26}
            />
            <Oval
              p={[-0.059 - k * 0.025, 0.077, 0.16]}
              s={[0.034, 0.034, 0.012]}
              c="white"
            />
            <Oval
              p={[0.043 - k * 0.025, -0.054, 0.167]}
              s={[0.014, 0.014, 0.006]}
              c="ivory"
            />
            <Stroke
              pts={[
                [-0.218, 0.04, 0.038],
                [-0.155, 0.148, 0.061],
                [0, 0.199, 0.062],
                [0.16, 0.14, 0.061],
                [0.215, 0.056, 0.035],
              ]}
              c={coffee}
              width={0.018}
            />
          </group>
        ))}
      </group>
      {[-1, 1].map((k) => (
        <group key={k} scale-x={k}>
          <Stroke
            closed
            pts={[
              [0.076, 0.141, 0.995],
              [0.16, 0.22, 0.99],
              [0.57, 0.24, 0.956],
              [0.803, 0.19, 0.87],
              [0.78, -0.106, 0.876],
              [0.664, -0.263, 0.91],
              [0.36, -0.31, 0.996],
              [0.154, -0.246, 1.004],
              [0.087, -0.066, 1.008],
            ]}
            width={0.031}
            c="#241b1c"
          />
          <Oval p={[0.793, 0.11, 0.912]} s={[0.041, 0.017, 0.02]} c="#d7a265" />
        </group>
      ))}
      <Stroke
        pts={[
          [-0.084, 0.07, 1],
          [0, 0.093, 1.018],
          [0.084, 0.07, 1],
        ]}
        width={0.025}
        c={hair}
      />
      <Oval p={[0, -0.227, 0.869]} s={[0.127, 0.111, 0.128]} c="#bd7146" />
      <group ref={mouth} position={[0, -0.528, 0.83]}>
        <Panel
          pts={[
            [-0.276, 0.054],
            [-0.17, 0.019],
            [0, 0.01],
            [0.17, 0.019],
            [0.276, 0.054],
            [0.21, -0.058],
            [0.107, -0.124],
            [0, -0.137],
            [-0.107, -0.124],
            [-0.21, -0.058],
          ]}
          z={0}
          c="#632723"
        />
        <Panel
          pts={[
            [-0.238, 0.022],
            [0, -0.005],
            [0.238, 0.022],
            [0.155, -0.035],
            [0, -0.06],
            [-0.155, -0.035],
          ]}
          z={0.025}
          c="#fff5e4"
        />
      </group>
    </group>
  );
}
function Blazer() {
  return (
    <group position-y={-1.15}>
      <Oval p={[0, 0.5, 0]} s={[0.367, 0.54, 0.356]} c={skin} />
      <Oval p={[0, -0.55, -0.03]} s={[1.24, 1.005, 0.575]} c={coat} />
      <Panel
        pts={[
          [-0.383, 0.394],
          [0, 0.197],
          [0.383, 0.394],
          [0, -0.72],
        ]}
        c={cream}
        z={0.572}
      />
      {[-1, 1].map((k) => (
        <group key={k} scale-x={k}>
          <Oval
            p={[1.012, -0.549, 0]}
            s={[0.41, 0.82, 0.416]}
            r={0.34}
            c={coat}
          />
          <Panel
            pts={[
              [0.364, 0.432],
              [0.596, 0.19],
              [0.467, 0.116],
              [0.695, 0.013],
              [0.026, -0.75],
            ]}
            z={0.597}
            c="#ddb38b"
          />
          <Panel
            pts={[
              [0.36, 0.472],
              [0.09, 0.218],
              [0.223, 0.018],
              [0.416, 0.31],
            ]}
            z={0.63}
            c="#fffbf2"
          />
          <Stroke
            pts={[
              [0.437, 0.345, 0.629],
              [0.571, 0.199, 0.629],
              [0.425, 0.113, 0.629],
              [0.653, 0.008, 0.629],
              [0.123, -0.61, 0.629],
            ]}
            width={0.005}
            c="#9a6741"
          />
        </group>
      ))}
      <Oval p={[0, -0.09, 0.62]} s={[0.034, 0.034, 0.02]} c="#c7ae92" />
      <Panel
        pts={[
          [0.568, -0.34],
          [0.655, -0.24],
          [0.739, -0.297],
          [0.834, -0.225],
          [0.924, -0.324],
        ]}
        c={cream}
        z={0.48}
      />
      <PartLine />
    </group>
  );
}
function PartLine() {
  return (
    <Stroke
      pts={[
        [0.55, -0.34, 0.56],
        [0.935, -0.32, 0.56],
      ]}
      width={0.02}
      c="#af784f"
    />
  );
}
export default function Scene({ dark }: { dark: boolean }) {
  const [greeting, set] = useState(0);
  const [supported] = useState(
    () => !!document.createElement("canvas").getContext("webgl2"),
  );
  if (!supported)
    return (
      <img
        src={dark ? "night-1200.webp" : "day-1200.webp"}
        alt="Mahesh at his desk. WebGL is unavailable."
      />
    );
  return (
    <div
      className="h-full w-full"
      style={{
        background: dark
          ? "radial-gradient(ellipse,#603416,transparent 70%)"
          : "radial-gradient(ellipse,#efd0ad,transparent 70%)",
      }}
    >
      <Canvas
        dpr={[1, 1.4]}
        camera={{ position: [0, 0, 7.9], fov: 26 }}
        style={{ clipPath: "ellipse(47% 49% at 50% 50%)" }}
        onPointerMissed={() => set((v) => v + 1)}
      >
        <hemisphereLight args={["#fff6ee", "#ffdfd3", dark ? 1.15 : 1.85]} />
        <directionalLight
          position={[-3, 4, 5]}
          intensity={dark ? 1.75 : 2.25}
          color="#fff3de"
        />
        <directionalLight
          position={[3, 1, 2]}
          intensity={dark ? 0.64 : 0.76}
          color="#c4deff"
        />
        <pointLight
          position={[1.4, 1.7, -1.1]}
          intensity={dark ? 22 : 14}
          color="#ffb756"
        />
        <group onClick={() => set((v) => v + 1)}>
          <Blazer />
          <Face greeting={greeting} />
        </group>
      </Canvas>
      <button
        type="button"
        className="switch left-0 right-auto"
        onClick={() => set((v) => v + 1)}
      >
        <Smile size={16} />
        Say hello
      </button>
    </div>
  );
}
