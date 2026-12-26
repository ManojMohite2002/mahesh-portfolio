import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Group } from "three";
import { useReducedMotion } from "motion/react";
type V = [number, number, number];
function Part({
  p,
  s,
  c,
  box = false,
  r = [0, 0, 0],
}: {
  p: V;
  s: V;
  c: string;
  box?: boolean;
  r?: V;
}) {
  return (
    <mesh position={p} scale={s} rotation={r}>
      {box ? <boxGeometry /> : <sphereGeometry args={[0.5, 32, 24]} />}
      <meshStandardMaterial color={c} roughness={0.63} />
    </mesh>
  );
}
const skin = "#b66a3e",
  hair = "#261711",
  suit = "#cda87d",
  wood = "#854222";
function Model({ wave }: { wave: number }) {
  const head = useRef<Group>(null!),
    arm = useRef<Group>(null!),
    world = useRef<Group>(null!),
    reduce = useReducedMotion(),
    start = useRef(0),
    last = useRef(-1);
  useFrame(({ clock, pointer }) => {
    let t = clock.elapsedTime;
    if (last.current !== wave) {
      last.current = wave;
      start.current = t;
    }
    world.current.rotation.y +=
      (pointer.x * 0.66 - world.current.rotation.y) * 0.07;
    head.current.rotation.y = -pointer.x * 0.32;
    head.current.rotation.x = -pointer.y * 0.22;
    if (!reduce) {
      head.current.position.y = 0.8 + 0.025 * Math.sin(t * 2);
      arm.current.rotation.z =
        0.24 +
        Math.sin((t - start.current) * 10) *
          0.45 *
          Math.max(0, 1 - (t - start.current) / 2.5);
    }
  });
  return (
    <group ref={world} position={[0, -0.1, 0]}>
      <mesh position={[0, -1.64, 0]}>
        <cylinderGeometry args={[2.08, 2, 0.16, 64]} />
        <meshStandardMaterial color="#9c6849" />
      </mesh>
      <Part box p={[0, -0.25, -0.6]} s={[1.6, 2, 0.22]} c="#573729" />
      <Part p={[0, -0.43, 0]} s={[1.58, 1.92, 0.95]} c={suit} />
      <Part p={[0, 0, 0.39]} s={[0.48, 1, 0.2]} c="ivory" />
      <group ref={head} position={[0, 0.8, 0]}>
        <Part p={[0, 0, 0]} s={[1.94, 1.96, 1.73]} c={skin} />
        <Part p={[0, 0.5, -0.14]} s={[2, 1.23, 1.74]} c={hair} />
        <Part p={[0, -0.18, 0.87]} s={[0.16, 0.17, 0.15]} c={skin} />
        <Part box p={[0, 0.01, 0.91]} s={[0.23, 0.045, 0.04]} c={hair} />
        {[-1, 1].map((k) => (
          <group key={k}>
            <Part p={[k * 0.93, -0.08, 0]} s={[0.3, 0.46, 0.24]} c={skin} />
            <Part p={[k * 0.38, 0.01, 0.78]} s={[0.24, 0.31, 0.16]} c={hair} />
            <Part
              p={[k * 0.38 - 0.035, 0.065, 0.86]}
              s={[0.065, 0.065, 0.04]}
              c="white"
            />
            <Part
              p={[k * 0.38, 0.36, 0.76]}
              s={[0.35, 0.06, 0.07]}
              c={hair}
              r={[0, 0, -k * 0.13]}
            />
            <mesh position={[k * 0.38, 0, 0.91]} scale={[1, 0.84, 1]}>
              <torusGeometry args={[0.32, 0.031, 12, 48]} />
              <meshStandardMaterial color="#211615" />
            </mesh>
          </group>
        ))}
        <mesh rotation={[0, 0, Math.PI * 1.18]} position={[0, -0.25, 0.8]}>
          <torusGeometry args={[0.22, 0.024, 10, 32, 2]} />
          <meshStandardMaterial color="#5d2619" />
        </mesh>
      </group>
      <Part p={[-0.96, -0.36, 0]} s={[1.04, 0.44, 0.48]} c={suit} />
      <group ref={arm} position={[-1.34, -0.35, 0]}>
        <Part p={[0, 0.42, 0]} s={[0.43, 1, 0.44]} c={suit} />
        <Part p={[0, 1, 0]} s={[0.39, 0.46, 0.26]} c={skin} />
        {[0, 1, 2, 3].map((i) => (
          <Part
            key={i}
            p={[i * 0.097 - 0.15, 1.22, 0]}
            s={[0.095, 0.34 - Math.abs(i - 1.5) * 0.06, 0.12]}
            c={skin}
          />
        ))}
        <Part
          p={[0.2, 1, 0.04]}
          s={[0.16, 0.29, 0.16]}
          c={skin}
          r={[0, 0, -0.6]}
        />
      </group>
      <Part p={[0.81, -0.44, 0.19]} s={[0.55, 1, 0.66]} c={suit} />
      <Part box p={[0, -0.71, 0.79]} s={[3.35, 0.15, 1.15]} c={wood} />
      {[-1, 1].map((k) => (
        <Part
          key={k}
          box
          p={[k * 1.35, -1.14, 0.66]}
          s={[0.15, 0.84, 0.72]}
          c={wood}
        />
      ))}
      <Part
        box
        p={[0.48, -0.23, 1.1]}
        s={[1.44, 0.84, 0.075]}
        r={[-0.22, 0, 0]}
        c="#9d9b9a"
      />
      <Part p={[0.48, -0.24, 1.17]} s={[0.19, 0.19, 0.05]} c="white" />
      <mesh position={[-0.9, -0.43, 0.88]}>
        <cylinderGeometry args={[0.18, 0.15, 0.4, 32]} />
        <meshStandardMaterial color="#fff0d3" />
      </mesh>
    </group>
  );
}
export default function Scene({ dark }: { dark: boolean }) {
  const [wave, set] = useState(0);
  if (!document.createElement("canvas").getContext("webgl2"))
    return (
      <img
        src={dark ? "night.png" : "day.png"}
        alt="Workspace portrait · WebGL unavailable"
      />
    );
  return (
    <div className="h-full w-full">
      <Canvas dpr={[1, 1.6]} camera={{ position: [0, 1.2, 7], fov: 36 }}>
        <ambientLight intensity={dark ? 0.85 : 1.6} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={2.3}
          color="#fff0d9"
        />
        <pointLight position={[-2, 2, -1]} intensity={19} color="#ffae50" />
        <Model wave={wave} />
      </Canvas>
      <button
        className="switch left-0 right-auto"
        onClick={() => set(wave + 1)}
      >
        Wave 👋
      </button>
    </div>
  );
}
