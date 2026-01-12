// VantaBackground.jsx
import { useEffect, useRef } from "react";

export default function VantaBackground({ children }) {
  const vantaRef = useRef(null);
  const effectRef = useRef(null);

  useEffect(() => {
    if (!vantaRef.current) return;

    // window.VANTA is available because you added script tags in index.html
    effectRef.current = window.VANTA?.GLOBE({
      el: vantaRef.current,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.0,
      minWidth: 200.0,
      scale: 1.0,
      scaleMobile: 1.0,
      color: 0x938fe0,
      backgroundColor: 0xb4e2f4,
    });

    return () => {
      if (effectRef.current?.destroy) effectRef.current.destroy();
    };
  }, []);

  return (
    <div ref={vantaRef} style={{ minHeight: "100vh" }}>
      {children}
    </div>
  );
}
