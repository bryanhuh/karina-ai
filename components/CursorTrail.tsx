"use client";

import { useEffect } from "react";

export default function CursorTrail() {
  useEffect(() => {
    let lastX = 0;
    let lastY = 0;

    const onMouseMove = (e: MouseEvent) => {
      const dx = Math.abs(e.clientX - lastX);
      const dy = Math.abs(e.clientY - lastY);
      if (dx + dy < 6) return; // throttle by distance

      lastX = e.clientX;
      lastY = e.clientY;

      const size = Math.random() * 8 + 4;
      const particle = document.createElement("div");
      particle.className = "cursor-particle";
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${e.clientX - size / 2}px`;
      particle.style.top = `${e.clientY - size / 2}px`;
      document.body.appendChild(particle);

      setTimeout(() => particle.remove(), 700);
    };

    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return null;
}
