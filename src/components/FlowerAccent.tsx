"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface FlowerAccentProps {
  src: string;
  className?: string;
  alt?: string;
  targetOpacity?: number;
}

export function FlowerAccent({ src, className = "", alt = "Decorative flower", targetOpacity = 0.15 }: FlowerAccentProps) {
  const ref = useRef<HTMLImageElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Subtle parallax rotate and float for an organic feel
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-15, 15]);

  return (
    <motion.img
      ref={ref}
      src={src}
      alt={alt}
      className={`pointer-events-none absolute z-0 select-none ${className}`}
      style={{ y, rotate }}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: targetOpacity, scale: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}