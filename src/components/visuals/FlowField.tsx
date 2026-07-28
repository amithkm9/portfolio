"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { subscribePointer } from "@/lib/pointer";
import { readRgbVar, subscribeTheme } from "@/lib/theme";

/**
 * A WebGL aurora behind the closing section — the one place on the page that
 * earns a shader. It is a single full-screen quad with four octaves of value
 * noise, so it costs one draw call and no geometry.
 */

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    // Full-screen quad: bypass the camera entirely.
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uBlue;
  uniform vec3 uViolet;
  uniform vec3 uCyan;
  // 1.0 on the light theme. Additive glow over bone reads as haze, so light
  // both darkens the palette (via the uniforms) and cuts the alpha hard.
  uniform float uLight;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = vec2(uv.x * 2.6, uv.y * 1.7) + uMouse * 0.22;
    float t = uTime * 0.045;

    // Domain warp — the fold that makes it read as flow rather than clouds.
    float n = fbm(p + vec2(fbm(p + t), fbm(p - t * 1.3)));

    vec3 col = mix(uBlue, uViolet, smoothstep(0.28, 0.62, n));
    col = mix(col, uCyan, smoothstep(0.62, 0.88, n));

    float mask = smoothstep(0.34, 0.86, n);
    float vig =
      smoothstep(0.0, 0.42, uv.y) * smoothstep(1.0, 0.62, uv.y) *
      smoothstep(0.0, 0.24, uv.x) * smoothstep(1.0, 0.76, uv.x);

    gl_FragColor = vec4(col, mask * vig * mix(0.55, 0.16, uLight));
  }
`;

function Plane() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uBlue: { value: new THREE.Vector3() },
      uViolet: { value: new THREE.Vector3() },
      uCyan: { value: new THREE.Vector3() },
      uLight: { value: 0 },
    }),
    [],
  );
  const target = useRef({ x: 0, y: 0 });

  // Palette staged in a ref and pushed to the GPU in useFrame. Writing the
  // uniform object directly from an effect trips the immutability rule, and
  // a single write point is easier to reason about anyway.
  const palette = useRef({
    blue: new THREE.Vector3(0.298, 0.49, 1),
    violet: new THREE.Vector3(0.607, 0.427, 1),
    cyan: new THREE.Vector3(0.207, 0.878, 0.941),
    light: 0,
  });

  useEffect(() => subscribePointer((s) => {
    target.current.x = s.active ? s.nx : 0;
    target.current.y = s.active ? -s.ny : 0;
  }), []);

  // Colours come from the stylesheet, same as the 2D canvas.
  useEffect(() => {
    const load = () => {
      const toVec = (name: string) => {
        const [r, g, b] = readRgbVar(name);
        return [r / 255, g / 255, b / 255] as const;
      };
      palette.current.blue.set(...toVec("--rgb-blue"));
      palette.current.violet.set(...toVec("--rgb-violet"));
      palette.current.cyan.set(...toVec("--rgb-cyan"));
      palette.current.light = document.documentElement.dataset.theme === "light" ? 1 : 0;
    };
    load();
    return subscribeTheme(load);
  }, []);

  useFrame((_, delta) => {
    const u = material.current?.uniforms;
    if (!u) return;
    u.uTime.value += Math.min(delta, 0.05);

    const m = u.uMouse.value as THREE.Vector2;
    m.x += (target.current.x - m.x) * Math.min(delta * 2.4, 1);
    m.y += (target.current.y - m.y) * Math.min(delta * 2.4, 1);

    const p = palette.current;
    (u.uBlue.value as THREE.Vector3).copy(p.blue);
    (u.uViolet.value as THREE.Vector3).copy(p.violet);
    (u.uCyan.value as THREE.Vector3).copy(p.cyan);
    u.uLight.value = p.light;
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function FlowField() {
  return (
    <Canvas
      // Capped DPR: this is an ambient wash, not something anyone inspects.
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      // R3F sets position:relative inline, so the override has to be inline too.
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Plane />
    </Canvas>
  );
}
