"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;

    dot.style.opacity = "1";
    ring.style.opacity = "0.55";
    document.body.style.cursor = "none";

    let ringX = -100, ringY = -100;
    let mouseX = -100, mouseY = -100;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    };

    const onOver = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button")) {
        ring.style.width = "52px";
        ring.style.height = "52px";
        ring.style.opacity = "0.9";
        ring.style.borderColor = "#D4AF37";
      }
    };

    const onOut = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button")) {
        ring.style.width = "30px";
        ring.style.height = "30px";
        ring.style.opacity = "0.55";
        ring.style.borderColor = "#D4AF37";
      }
    };

    function tick() {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.cursor = "";
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] w-2 h-2 rounded-full pointer-events-none opacity-0"
        style={{ background: "#D4AF37", willChange: "transform" }}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none opacity-0 transition-[width,height,opacity] duration-300"
        style={{
          width: "30px",
          height: "30px",
          border: "1px solid #D4AF37",
          willChange: "transform",
        }}
        aria-hidden="true"
      />
    </>
  );
}
