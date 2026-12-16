import { useEffect, useRef, useState } from 'react';
import { ShaderGradient, ShaderGradientCanvas } from '@shadergradient/react';

/** Lê uma cor do tema (CSS) para não repetir valores soltos aqui. */
function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/**
 * Fundo animado do topo da home (único no site). Carregado à parte, só em
 * aparelhos que aguentam. Para de animar quando o topo sai da tela.
 */
export default function HeroShader({ onReady }: { onReady?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;
  const [visible, setVisible] = useState(true);
  const [colors] = useState(() => ({
    c1: token('--background'),
    c2: token('--card'),
    c3: token('--primary'),
  }));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    // dá um tempo para o primeiro quadro antes de mostrar
    const t = window.setTimeout(() => readyRef.current?.(), 600);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      <ShaderGradientCanvas
        pixelDensity={Math.min(1.5, window.devicePixelRatio || 1)}
        fov={45}
        pointerEvents="none"
        lazyLoad={false}
        powerPreference="low-power"
        style={{ position: 'absolute', inset: 0 }}
      >
        <ShaderGradient
          control="props"
          type="plane"
          animate={visible ? 'on' : 'off'}
          uSpeed={0.1}
          uStrength={2.2}
          uDensity={1.1}
          uFrequency={5.5}
          uAmplitude={0}
          positionX={0}
          positionY={0}
          positionZ={0}
          rotationX={0}
          rotationY={0}
          rotationZ={225}
          color1={colors.c1}
          color2={colors.c2}
          color3={colors.c3}
          reflection={0.1}
          cAzimuthAngle={180}
          cPolarAngle={90}
          cDistance={3.6}
          cameraZoom={1}
          lightType="3d"
          brightness={0.8}
          grain="off"
          enableTransition={false}
        />
      </ShaderGradientCanvas>
    </div>
  );
}
