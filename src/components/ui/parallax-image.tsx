import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number; // -1 (slowest) to 1 (fastest)
  scale?: boolean;
  overlay?: "dark" | "light" | "gradient" | "none";
  overlayOpacity?: number;
}

export function ParallaxImage({
  src,
  alt,
  className,
  speed = 0.3,
  scale = true,
  overlay = "gradient",
  overlayOpacity = 0.6
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * -100, speed * 100]);
  const scaleValue = useTransform(scrollYProgress, [0, 0.5, 1], scale ? [1.1, 1, 1.1] : [1, 1, 1]);
  
  const springY = useSpring(y, { stiffness: 50, damping: 20 });
  const springScale = useSpring(scaleValue, { stiffness: 50, damping: 20 });

  const overlayStyles = {
    dark: "bg-slate",
    light: "bg-background",
    gradient: "bg-gradient-to-b from-slate/95 via-slate/85 to-accent/90",
    none: ""
  };

  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ y: springY, scale: springScale }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
      
      {overlay !== "none" && (
        <div 
          className={cn("absolute inset-0", overlayStyles[overlay])}
          style={{ opacity: overlayOpacity }}
        />
      )}
    </div>
  );
}

interface ParallaxSectionWithImageProps {
  children: ReactNode;
  imageSrc: string;
  imageAlt: string;
  className?: string;
  parallaxSpeed?: number;
  overlay?: "dark" | "light" | "gradient" | "none";
  overlayOpacity?: number;
  id?: string;
}

export function ParallaxSectionWithImage({
  children,
  imageSrc,
  imageAlt,
  className,
  parallaxSpeed = 0.3,
  overlay = "gradient",
  overlayOpacity = 0.6,
  id
}: ParallaxSectionWithImageProps) {
  return (
    <section id={id} className={cn("relative overflow-hidden", className)}>
      <ParallaxImage
        src={imageSrc}
        alt={imageAlt}
        speed={parallaxSpeed}
        overlay={overlay}
        overlayOpacity={overlayOpacity}
        className="-z-10"
      />
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}

// Multi-layer parallax with image background
interface MultiLayerParallaxProps {
  children: ReactNode;
  backgroundImage: string;
  backgroundAlt: string;
  midgroundContent?: ReactNode;
  foregroundContent?: ReactNode;
  className?: string;
  overlay?: "dark" | "light" | "gradient" | "none";
  overlayOpacity?: number;
}

export function MultiLayerParallax({
  children,
  backgroundImage,
  backgroundAlt,
  midgroundContent,
  foregroundContent,
  className,
  overlay = "gradient",
  overlayOpacity = 0.5
}: MultiLayerParallaxProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Different speeds for each layer
  const bgY = useTransform(scrollYProgress, [0, 1], [-50, 100]);
  const midY = useTransform(scrollYProgress, [0, 1], [-30, 60]);
  const fgY = useTransform(scrollYProgress, [0, 1], [-10, 20]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);

  const springBgY = useSpring(bgY, { stiffness: 40, damping: 20 });
  const springMidY = useSpring(midY, { stiffness: 50, damping: 22 });
  const springFgY = useSpring(fgY, { stiffness: 60, damping: 25 });
  const springBgScale = useSpring(bgScale, { stiffness: 40, damping: 20 });

  return (
    <section ref={ref} className={cn("relative overflow-hidden", className)}>
      {/* Background Layer - Slowest */}
      <motion.div 
        className="absolute inset-0 -z-30"
        style={{ y: springBgY, scale: springBgScale }}
      >
        <img
          src={backgroundImage}
          alt={backgroundAlt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {overlay !== "none" && (
          <div 
            className={cn(
              "absolute inset-0",
              overlay === "dark" && "bg-slate",
              overlay === "light" && "bg-background",
              overlay === "gradient" && "bg-gradient-to-b from-slate/90 via-slate/80 to-accent/85"
            )}
            style={{ opacity: overlayOpacity }}
          />
        )}
      </motion.div>

      {/* Midground Layer */}
      {midgroundContent && (
        <motion.div 
          className="absolute inset-0 pointer-events-none -z-20"
          style={{ y: springMidY }}
        >
          {midgroundContent}
        </motion.div>
      )}

      {/* Main Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Foreground Layer - Fastest */}
      {foregroundContent && (
        <motion.div 
          className="absolute inset-0 pointer-events-none z-20"
          style={{ y: springFgY }}
        >
          {foregroundContent}
        </motion.div>
      )}
    </section>
  );
}

// Floating element over parallax background
interface FloatingParallaxElementProps {
  children: ReactNode;
  className?: string;
  depth?: "near" | "mid" | "far";
  floatIntensity?: number;
  rotateOnScroll?: boolean;
}

export function FloatingParallaxElement({
  children,
  className,
  depth = "mid",
  floatIntensity = 15,
  rotateOnScroll = false
}: FloatingParallaxElementProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const depthConfig = {
    near: { yMultiplier: 0.6, scale: 1.05 },
    mid: { yMultiplier: 0.3, scale: 1 },
    far: { yMultiplier: 0.1, scale: 0.95 }
  };

  const config = depthConfig[depth];
  const y = useTransform(scrollYProgress, [0, 1], [config.yMultiplier * 80, config.yMultiplier * -80]);
  const rotate = useTransform(scrollYProgress, [0, 1], rotateOnScroll ? [-5, 5] : [0, 0]);
  
  const springY = useSpring(y, { stiffness: 60, damping: 20 });
  const springRotate = useSpring(rotate, { stiffness: 60, damping: 20 });

  return (
    <motion.div
      ref={ref}
      className={cn("absolute", className)}
      style={{ 
        y: springY, 
        rotate: springRotate,
        scale: config.scale
      }}
    >
      <motion.div
        animate={{ 
          y: [0, -floatIntensity, 0],
        }}
        transition={{ 
          duration: 4 + Math.random() * 2, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
