import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useTransform as useT } from "framer-motion";
import { cn } from "@/lib/utils";

// 3D Floating Icon with parallax depth
interface Floating3DIconProps {
  children: ReactNode;
  className?: string;
  depth?: "foreground" | "midground" | "background";
  floatIntensity?: number;
  rotateOnScroll?: boolean;
}

export function Floating3DIcon({ 
  children, 
  className, 
  depth = "midground",
  floatIntensity = 20,
  rotateOnScroll = true
}: Floating3DIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const depthMultipliers = {
    foreground: { speed: 0.6, scale: 1.1 },
    midground: { speed: 0.3, scale: 1 },
    background: { speed: 0.1, scale: 0.9 }
  };

  const { speed, scale } = depthMultipliers[depth];

  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, speed * -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, rotateOnScroll ? 15 : 0]);
  const springY = useSpring(y, { stiffness: 80, damping: 25 });
  const springRotate = useSpring(rotate, { stiffness: 80, damping: 25 });

  return (
    <motion.div
      ref={ref}
      style={{ y: springY, rotate: springRotate, scale }}
      className={cn(
        "absolute will-change-transform",
        className
      )}
    >
      <motion.div
        animate={{ 
          y: [0, -floatIntensity, 0],
          rotateY: [0, 10, 0],
          rotateX: [-5, 5, -5]
        }}
        transition={{ 
          duration: 4 + Math.random() * 2, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="preserve-3d"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// 3D Property Building Icon
interface Building3DProps {
  className?: string;
  variant?: "tower" | "residential" | "commercial";
  color?: string;
}

export function Building3D({ className, variant = "tower", color = "primary" }: Building3DProps) {
  const colorMap = {
    primary: "from-primary/80 to-primary/40",
    accent: "from-accent/80 to-accent/40",
    gold: "from-gold/80 to-gold/40"
  };

  const gradient = colorMap[color as keyof typeof colorMap] || colorMap.primary;

  return (
    <div className={cn("relative preserve-3d", className)} style={{ transformStyle: "preserve-3d" }}>
      {variant === "tower" && (
        <div className="relative w-16 h-32" style={{ transform: "rotateX(10deg) rotateY(-15deg)" }}>
          {/* Main building */}
          <div className={cn("absolute inset-0 bg-gradient-to-t rounded-t-lg shadow-depth-lg", gradient)} />
          {/* Windows */}
          <div className="absolute inset-2 grid grid-cols-2 gap-1 pt-2">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="bg-primary-foreground/30 rounded-sm h-3" />
            ))}
          </div>
          {/* 3D side effect */}
          <div className="absolute -right-2 top-2 bottom-0 w-2 bg-primary/30 transform skew-y-12 rounded-r" />
        </div>
      )}
      
      {variant === "residential" && (
        <div className="relative w-20 h-24" style={{ transform: "rotateX(8deg) rotateY(-10deg)" }}>
          {/* House base */}
          <div className={cn("absolute bottom-0 left-2 right-2 h-16 bg-gradient-to-t rounded-t shadow-depth", gradient)} />
          {/* Roof */}
          <div className="absolute top-4 left-0 right-0 h-8 bg-gold/60 transform rotate-0" 
               style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }} />
          {/* Windows */}
          <div className="absolute bottom-4 left-4 right-4 grid grid-cols-2 gap-2">
            <div className="bg-primary-foreground/40 rounded h-4" />
            <div className="bg-primary-foreground/40 rounded h-4" />
          </div>
        </div>
      )}

      {variant === "commercial" && (
        <div className="relative w-24 h-20" style={{ transform: "rotateX(5deg) rotateY(-12deg)" }}>
          {/* Main structure */}
          <div className={cn("absolute inset-0 bg-gradient-to-r rounded-lg shadow-depth", gradient)} />
          {/* Glass panels */}
          <div className="absolute inset-2 grid grid-cols-4 gap-1">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-primary-foreground/25 rounded-sm" />
            ))}
          </div>
          {/* 3D depth */}
          <div className="absolute -bottom-1 left-1 right-1 h-2 bg-primary/20 rounded-b transform skew-x-3" />
        </div>
      )}
    </div>
  );
}

// 3D Cityscape Background
interface CityscapeProps {
  className?: string;
  variant?: "modern" | "classic";
}

export function Cityscape({ className, variant = "modern" }: CityscapeProps) {
  const buildings = [
    { height: 120, width: 30, x: 0, delay: 0 },
    { height: 80, width: 40, x: 35, delay: 0.1 },
    { height: 150, width: 25, x: 80, delay: 0.2 },
    { height: 100, width: 35, x: 110, delay: 0.15 },
    { height: 70, width: 45, x: 150, delay: 0.25 },
    { height: 130, width: 28, x: 200, delay: 0.1 },
    { height: 90, width: 38, x: 235, delay: 0.2 },
    { height: 160, width: 32, x: 280, delay: 0.05 },
    { height: 75, width: 42, x: 320, delay: 0.3 },
    { height: 110, width: 30, x: 370, delay: 0.15 },
  ];

  return (
    <div className={cn("absolute bottom-0 left-0 right-0 h-48 overflow-hidden pointer-events-none", className)}>
      <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="buildingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="buildingGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        {buildings.map((b, i) => (
          <motion.g
            key={i}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: b.delay, duration: 0.8 }}
          >
            <rect
              x={b.x}
              y={180 - b.height}
              width={b.width}
              height={b.height}
              fill={i % 2 === 0 ? "url(#buildingGradient)" : "url(#buildingGradient2)"}
              rx={2}
            />
            {/* Windows */}
            {[...Array(Math.floor(b.height / 15))].map((_, j) => (
              <rect
                key={j}
                x={b.x + 4}
                y={180 - b.height + 8 + j * 15}
                width={b.width - 8}
                height={8}
                fill="hsl(var(--primary-foreground))"
                fillOpacity={0.15}
                rx={1}
              />
            ))}
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

// 3D Service Icon with glow effect
interface ServiceIcon3DProps {
  icon: ReactNode;
  className?: string;
  color?: "primary" | "accent" | "gold";
}

export function ServiceIcon3D({ icon, className, color = "primary" }: ServiceIcon3DProps) {
  const colorStyles = {
    primary: "from-primary to-primary/60 shadow-primary/30",
    accent: "from-accent to-accent/60 shadow-accent/30",
    gold: "from-gold to-gold/60 shadow-gold/30"
  };

  return (
    <motion.div
      className={cn("relative", className)}
      whileHover={{ scale: 1.1, rotateY: 15 }}
      transition={{ type: "spring", stiffness: 300 }}
      style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
    >
      {/* Glow effect */}
      <div className={cn(
        "absolute inset-0 rounded-2xl blur-xl opacity-50 bg-gradient-to-br",
        colorStyles[color]
      )} />
      
      {/* Icon container */}
      <div className={cn(
        "relative p-5 rounded-2xl bg-gradient-to-br shadow-depth-lg",
        colorStyles[color]
      )}
      style={{ transform: "translateZ(20px)" }}
      >
        {icon}
      </div>
      
      {/* Reflection */}
      <div className="absolute -bottom-3 left-2 right-2 h-3 bg-gradient-to-t from-transparent to-primary/10 rounded-b-xl blur-sm" />
    </motion.div>
  );
}

// Animated 3D Chart
interface AnimatedChart3DProps {
  className?: string;
  data?: number[];
}

export function AnimatedChart3D({ className, data = [40, 65, 35, 80, 55, 90, 45] }: AnimatedChart3DProps) {
  return (
    <motion.div
      className={cn("relative w-48 h-32", className)}
      style={{ 
        transformStyle: "preserve-3d",
        transform: "rotateX(15deg) rotateY(-10deg)"
      }}
    >
      {/* Base platform */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded transform -skew-x-6" />
      
      {/* Bars */}
      <div className="absolute bottom-2 left-0 right-0 flex items-end justify-around gap-2 h-28">
        {data.map((value, i) => (
          <motion.div
            key={i}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: `${value}%`, opacity: 1 }}
            transition={{ delay: i * 0.1, duration: 0.6, type: "spring" }}
            className="relative w-4 rounded-t-sm"
            style={{
              background: `linear-gradient(to top, hsl(var(--primary) / 0.4), hsl(var(--primary) / 0.8))`,
              boxShadow: "2px 0 4px hsl(var(--primary) / 0.2)"
            }}
          >
            {/* 3D side */}
            <div 
              className="absolute top-0 -right-1 bottom-0 w-1 bg-primary/30 transform skew-y-12 rounded-r"
            />
          </motion.div>
        ))}
      </div>
      
      {/* Glow */}
      <div className="absolute inset-0 bg-primary/5 blur-2xl rounded-full" />
    </motion.div>
  );
}

// Floating Graph Element
interface FloatingGraphProps {
  className?: string;
}

export function FloatingGraph({ className }: FloatingGraphProps) {
  return (
    <motion.div
      className={cn("relative w-32 h-24", className)}
      animate={{ 
        y: [0, -10, 0],
        rotateZ: [-2, 2, -2]
      }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 120 80" className="w-full h-full">
        <defs>
          <linearGradient id="graphLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
          <linearGradient id="graphFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        {[20, 40, 60].map((y) => (
          <line key={y} x1="10" y1={y} x2="110" y2={y} stroke="hsl(var(--muted))" strokeOpacity="0.3" strokeDasharray="2,2" />
        ))}
        
        {/* Area fill */}
        <motion.path
          d="M10,60 Q30,55 40,40 T70,30 T100,45 L100,70 L10,70 Z"
          fill="url(#graphFill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        
        {/* Line */}
        <motion.path
          d="M10,60 Q30,55 40,40 T70,30 T100,45"
          fill="none"
          stroke="url(#graphLine)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        
        {/* Data points */}
        {[[10, 60], [40, 40], [70, 30], [100, 45]].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="4"
            fill="hsl(var(--primary))"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

// Compass/Navigation 3D Icon
export function Compass3D({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn("relative w-16 h-16", className)}
      animate={{ rotateZ: [0, 360] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    >
      <div className="absolute inset-0 rounded-full border-2 border-gold/40 bg-gradient-to-br from-primary/20 to-accent/20 backdrop-blur-sm" />
      <div className="absolute inset-2 rounded-full border border-gold/20" />
      
      {/* Needle */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ rotateZ: [0, -360] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-1 h-10 bg-gradient-to-t from-accent to-gold rounded-full transform -translate-y-1" />
      </motion.div>
      
      {/* Center dot */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-gold shadow-lg" />
      </div>
    </motion.div>
  );
}

// Shield 3D Icon for compliance
export function Shield3D({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn("relative w-14 h-16", className)}
      whileHover={{ scale: 1.1, rotateY: 15 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <svg viewBox="0 0 50 60" className="w-full h-full">
        <defs>
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
        </defs>
        
        <motion.path
          d="M25,2 L45,12 L45,30 Q45,50 25,58 Q5,50 5,30 L5,12 Z"
          fill="url(#shieldGrad)"
          fillOpacity="0.8"
          stroke="hsl(var(--gold))"
          strokeWidth="1.5"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Checkmark */}
        <motion.path
          d="M15,30 L22,38 L35,22"
          fill="none"
          stroke="hsl(var(--primary-foreground))"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        />
      </svg>
    </motion.div>
  );
}

// Globe 3D for cross-border
export function Globe3D({ className }: { className?: string }) {
  return (
    <motion.div
      className={cn("relative w-16 h-16", className)}
      animate={{ rotateY: [0, 360] }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/60 to-accent/60 shadow-depth-lg" />
      
      {/* Latitude lines */}
      {[0.25, 0.5, 0.75].map((pos, i) => (
        <div
          key={i}
          className="absolute left-0 right-0 border-t border-primary-foreground/20"
          style={{ top: `${pos * 100}%` }}
        />
      ))}
      
      {/* Meridian */}
      <div 
        className="absolute top-0 bottom-0 left-1/2 w-px bg-primary-foreground/20"
        style={{ transform: "translateX(-50%)" }}
      />
      
      {/* Curved meridian effect */}
      <div 
        className="absolute inset-2 rounded-full border border-primary-foreground/10"
        style={{ transform: "rotateY(60deg)" }}
      />
    </motion.div>
  );
}

// Layered parallax wrapper for 3D scenes
interface Scene3DLayerProps {
  children: ReactNode;
  className?: string;
  layer: "far" | "mid" | "near";
}

export function Scene3DLayer({ children, className, layer }: Scene3DLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const layerConfig = {
    far: { yMultiplier: 0.1, scale: 0.95, blur: 2 },
    mid: { yMultiplier: 0.3, scale: 1, blur: 0 },
    near: { yMultiplier: 0.5, scale: 1.05, blur: 0 }
  };

  const config = layerConfig[layer];
  const y = useTransform(scrollYProgress, [0, 1], [config.yMultiplier * 100, config.yMultiplier * -100]);
  const springY = useSpring(y, { stiffness: 50, damping: 20 });

  return (
    <motion.div
      ref={ref}
      style={{ y: springY, scale: config.scale }}
      className={cn(
        "will-change-transform",
        config.blur > 0 && `blur-[${config.blur}px]`,
        className
      )}
    >
      {children}
    </motion.div>
  );
}
