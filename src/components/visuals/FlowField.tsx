"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { subscribePointer } from "@/lib/pointer";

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

    vec3 violet = vec3(0.607, 0.427, 1.0);
    vec3 cyan = vec3(0.207, 0.878, 0.941);
    vec3 blue = vec3(0.298, 0.490, 1.0);

    vec3 col = mix(blue, violet, smoothstep(0.28, 0.62, n));
    col = mix(col, cyan, smoothstep(0.62, 0.88, n));

    float mask = smoothstep(0.34, 0.86, n);
    float vig =
      smoothstep(0.0, 0.42, uv.y) * smoothstep(1.0, 0.62, uv.y) *
      smoothstep(0.0, 0.24, uv.x) * smoothstep(1.0, 0.76, uv.x);

    gl_FragColor = vec4(col, mask * vig * 0.55);
  }
`;

function Plane() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(0, 0) } }),
    [],
  );
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => subscribePointer((s) => {
    target.current.x = s.active ? s.nx : 0;
    target.current.y = s.active ? -s.ny : 0;
  }), []);

  useFrame((_, delta) => {
    const u = material.current?.uniforms;
    if (!u) return;
    u.uTime.value += Math.min(delta, 0.05);
    const m = u.uMouse.value as THREE.Vector2;
    m.x += (target.current.x - m.x) * Math.min(delta * 2.4, 1);
    m.y += (target.current.y - m.y) * Math.min(delta * 2.4, 1);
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
