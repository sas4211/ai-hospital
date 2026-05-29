'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface CinematicImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  aspectRatio?: string;
  borderRadius?: string;
  className?: string;
  priority?: boolean;
}

export default function CinematicImage({
  src,
  alt,
  width,
  height,
  fill = false,
  aspectRatio = '16/9',
  borderRadius = '24px',
  className = '',
  priority = false,
}: CinematicImageProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Parallax tilt values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for tilt transition
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), springConfig);



  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  const imgStyle: React.CSSProperties = fill
    ? { objectFit: 'cover', transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }
    : { objectFit: 'cover', width: '100%', height: '100%', transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)' };

  return (
    <div
      style={{
        perspective: '1000px',
        width: fill ? '100%' : width ? `${width}px` : '100%',
        height: fill ? '100%' : height ? `${height}px` : 'auto',
        aspectRatio: fill ? 'none' : aspectRatio,
      }}
      className={className}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          width: '100%',
          height: '100%',
          borderRadius: borderRadius,
          overflow: 'hidden',
          position: 'relative',
          border: '1px solid rgba(212, 175, 55, 0.15)',
          boxShadow: hovered 
            ? '0 30px 60px -15px rgba(0, 0, 0, 0.9), 0 0 50px 5px rgba(212, 175, 55, 0.08)' 
            : '0 15px 35px -10px rgba(0, 0, 0, 0.7), 0 0 30px 0 rgba(212, 175, 55, 0.02)',
          cursor: 'pointer',
          transition: 'box-shadow 0.5s ease',
          background: '#060503',
        }}
      >
        {/* Core Image with Ken Burns Zoom on Hover */}
        <div style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}>
          <motion.div
            animate={{ scale: hovered ? 1.06 : 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: '100%', height: '100%', position: 'relative' }}
          >
            {fill ? (
              <Image src={src} alt={alt} fill priority={priority} style={imgStyle} sizes="(max-width: 768px) 100vw, 1200px" />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={src} alt={alt} style={imgStyle} />
            )}
          </motion.div>
        </div>

        {/* Vintage Cinematic Vignette & Shadow Depth */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle, transparent 20%, rgba(6, 5, 3, 0.4) 60%, rgba(6, 5, 3, 0.8) 100%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Cinematic Gold Lighting Flare Overlay */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '200%',
            height: '200%',
            background: 'radial-gradient(circle, rgba(255, 232, 156, 0.08) 0%, rgba(212, 175, 55, 0.02) 40%, transparent 60%)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
            zIndex: 2,
            x: useTransform(x, [-0.5, 0.5], ['-25%', '-75%']),
            y: useTransform(y, [-0.5, 0.5], ['-25%', '-75%']),
            opacity: hovered ? 1 : 0.4,
            transition: 'opacity 0.5s ease',
          }}
        />

        {/* Lens Glare Line (Anamorphic Lens Flare Simulation) */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: '-100%',
            width: '300%',
            height: '100%',
            background: 'linear-gradient(90deg, transparent 40%, rgba(212, 175, 55, 0.04) 48%, rgba(255, 232, 156, 0.12) 50%, rgba(212, 175, 55, 0.04) 52%, transparent 60%)',
            mixBlendMode: 'color-dodge',
            pointerEvents: 'none',
            zIndex: 3,
            rotate: '-30deg',
            x: useTransform(x, [-0.5, 0.5], ['-15%', '15%']),
            opacity: hovered ? 0.8 : 0,
            transition: 'opacity 0.5s ease',
          }}
        />
      </motion.div>
    </div>
  );
}
