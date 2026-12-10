import React, { useRef, useState } from "react";

/**
 * Gen-Z Magnetic Button / Link wrapper.
 * Gently pulls toward cursor on desktop pointers; clean press scale on mobile touch.
 */
export default function MagneticButton({
  as = "button",
  className = "",
  children,
  strength = 0.25,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      className={`magnetic-btn ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
