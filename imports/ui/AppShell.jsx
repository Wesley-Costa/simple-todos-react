import React, { useRef, useState } from "react";
import { Header } from "./Header";

export const AppShell = ({ children, contentClassName = "" }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0, visible: false });
  const [ripples, setRipples] = useState([]);
  const lastRippleRef = useRef(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMouse({ x, y, visible: true });

    const now = Date.now();

    if (now - lastRippleRef.current > 45) {
      lastRippleRef.current = now;

      const id = `${now}-${Math.random()}`;
      const size = 120 + Math.random() * 110;
      const hue = 355 + Math.random() * 12;

      setRipples((prev) => [...prev.slice(-10), { id, x, y, size, hue }]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 1300);
    }
  };

  const handleMouseLeave = () => {
    setMouse((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div
      className="page-wrapper"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="ambient ambient-1" />
      <div className="ambient ambient-2" />

      <div
        className={`cursor-water ${mouse.visible ? "is-visible" : ""}`}
        style={{
          left: `${mouse.x}px`,
          top: `${mouse.y}px`,
        }}
      />

      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="water-ripple"
          style={{
            left: `${ripple.x}px`,
            top: `${ripple.y}px`,
            width: `${ripple.size}px`,
            height: `${ripple.size}px`,
            "--hue": ripple.hue,
          }}
        />
      ))}

      <div className="page">
        <Header />

        <div className="app-card">
          <div className={contentClassName}>{children}</div>
        </div>
      </div>
    </div>
  );
};
