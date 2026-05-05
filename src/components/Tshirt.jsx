import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { fonts } from '../data/presets';

function buildShirtGeometry() {
  const s = new THREE.Shape();

  s.moveTo(-0.45, 1.3);
  s.bezierCurveTo(-0.9, 1.5, -1.4, 1.45, -1.55, 1.05);
  s.bezierCurveTo(-1.6, 0.95, -1.5, 0.78, -1.32, 0.78);
  s.bezierCurveTo(-1.15, 0.78, -1.05, 0.85, -0.95, 0.95);
  s.bezierCurveTo(-0.92, 0.7, -0.88, -0.6, -0.85, -1.45);
  s.bezierCurveTo(-0.5, -1.5, 0.5, -1.5, 0.85, -1.45);
  s.bezierCurveTo(0.88, -0.6, 0.92, 0.7, 0.95, 0.95);
  s.bezierCurveTo(1.05, 0.85, 1.15, 0.78, 1.32, 0.78);
  s.bezierCurveTo(1.5, 0.78, 1.6, 0.95, 1.55, 1.05);
  s.bezierCurveTo(1.4, 1.45, 0.9, 1.5, 0.45, 1.3);
  s.bezierCurveTo(0.3, 1.0, -0.3, 1.0, -0.45, 1.3);

  const geometry = new THREE.ExtrudeGeometry(s, {
    depth: 0.45,
    bevelEnabled: true,
    bevelSegments: 6,
    steps: 1,
    bevelSize: 0.08,
    bevelThickness: 0.08,
    curveSegments: 32,
  });
  geometry.center();
  geometry.computeVertexNormals();
  return geometry;
}

function buildSymbolGeometry(id) {
  const s = new THREE.Shape();
  switch (id) {
    case 'star': {
      const outer = 0.15, inner = 0.07;
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const a = (Math.PI / 5) * i - Math.PI / 2;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0) s.moveTo(x, y);
        else s.lineTo(x, y);
      }
      s.closePath();
      return new THREE.ShapeGeometry(s);
    }
    case 'diamond': {
      s.moveTo(0, 0.16);
      s.lineTo(0.13, 0);
      s.lineTo(0, -0.16);
      s.lineTo(-0.13, 0);
      s.closePath();
      return new THREE.ShapeGeometry(s);
    }
    case 'cross': {
      const t = 0.05;
      const r = 0.14;
      s.moveTo(-t, r);
      s.lineTo(t, r);
      s.lineTo(t, t);
      s.lineTo(r, t);
      s.lineTo(r, -t);
      s.lineTo(t, -t);
      s.lineTo(t, -r);
      s.lineTo(-t, -r);
      s.lineTo(-t, -t);
      s.lineTo(-r, -t);
      s.lineTo(-r, t);
      s.lineTo(-t, t);
      s.closePath();
      return new THREE.ShapeGeometry(s);
    }
    case 'circle': {
      return null;
    }
    default:
      return null;
  }
}

function getContrastColor(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55 ? '#0a0c12' : '#f5efe2';
}

export default function Tshirt({ color, text, font, symbol, autoRotate, viewRotation }) {
  const group = useRef();
  const geometry = useMemo(buildShirtGeometry, []);
  const symbolGeo = useMemo(() => buildSymbolGeometry(symbol), [symbol]);

  useFrame((state, delta) => {
    if (!group.current) return;
    if (autoRotate) {
      group.current.rotation.y += delta * 0.35;
    } else {
      // Lerp toward target view (shortest path)
      const cur = group.current.rotation.y;
      let diff = ((viewRotation - cur) + Math.PI) % (2 * Math.PI) - Math.PI;
      if (diff < -Math.PI) diff += 2 * Math.PI;
      group.current.rotation.y = cur + diff * 0.12;
    }
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
  });

  const ink = getContrastColor(color);

  return (
    <group ref={group}>
      {/* Body */}
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={color}
          roughness={0.78}
          metalness={0.04}
        />
      </mesh>

      {/* Subtle hem stitch */}
      <mesh position={[0, -1.42, 0.23]}>
        <boxGeometry args={[1.7, 0.005, 0.005]} />
        <meshBasicMaterial color={ink} transparent opacity={0.3} />
      </mesh>

      {/* Back-of-shirt size tag */}
      <Text
        position={[0, 1.05, -0.34]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.06}
        color={ink}
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
      >
        SIZE · M  ·  THREADLY
      </Text>

      {/* Symbol — solid shape variants */}
      {symbol && symbol !== 'none' && symbol !== 'circle' && symbolGeo && (
        <mesh geometry={symbolGeo} position={[0, 0.5, 0.34]}>
          <meshStandardMaterial color={ink} roughness={0.45} />
        </mesh>
      )}

      {/* Symbol — circle (ring) */}
      {symbol === 'circle' && (
        <mesh position={[0, 0.5, 0.34]}>
          <ringGeometry args={[0.11, 0.15, 48]} />
          <meshStandardMaterial color={ink} side={THREE.DoubleSide} roughness={0.45} />
        </mesh>
      )}

      {/* Custom text */}
      {text && (
        <Text
          position={[0, 0.08, 0.34]}
          fontSize={text.length > 16 ? 0.1 : 0.14}
          maxWidth={1.5}
          textAlign="center"
          color={ink}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.05}
        >
          {text}
        </Text>
      )}
    </group>
  );
}
