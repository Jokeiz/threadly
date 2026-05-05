import { Canvas, useThree } from '@react-three/fiber';
import { Suspense, forwardRef, useImperativeHandle } from 'react';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import Tshirt from './Tshirt';

const Exporter = forwardRef(function Exporter(_, ref) {
  const { gl, scene, camera } = useThree();
  useImperativeHandle(ref, () => ({
    exportPng: () => {
      gl.render(scene, camera);
      return new Promise((resolve) => {
        gl.domElement.toBlob((blob) => {
          if (!blob) return resolve(null);
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `threadly-${Date.now()}.png`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          resolve(true);
        }, 'image/png');
      });
    },
  }), [gl, scene, camera]);
  return null;
});

export default function Scene({ params, exporterRef, autoRotate, viewRotation, background }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, 4.2], fov: 36 }}
      gl={{
        antialias: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      }}
      style={{ position: 'fixed', inset: 0 }}
    >
      <color attach="background" args={[background || '#06070b']} />

      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#ffffff', '#22232b', 0.35]} />
      <directionalLight
        position={[3, 4, 4]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-3, 2, -2]} intensity={0.6} color="#a78bfa" />
      <directionalLight position={[0, -1, 3]} intensity={0.45} color="#7df9d4" />
      <pointLight position={[0, 1, 2]} intensity={0.35} />

      <Tshirt
        color={params.color}
        text={params.text}
        font={params.font}
        symbol={params.symbol}
        autoRotate={autoRotate}
        viewRotation={viewRotation}
      />

      <Suspense fallback={null}>
        <ContactShadows
          position={[0, -1.7, 0]}
          opacity={0.45}
          blur={2.4}
          far={3}
          resolution={512}
        />
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={3}
        maxDistance={6}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
        autoRotate={false}
        rotateSpeed={0.7}
      />

      <Exporter ref={exporterRef} />
    </Canvas>
  );
}
