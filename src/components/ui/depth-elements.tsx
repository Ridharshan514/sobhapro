import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

// Layered shadow card with depth illusion
interface DepthCardProps {
  children: ReactNode;
  className?: string;
  layers?: number;
}

export function DepthCard({ children, className, layers = 3 }: DepthCardProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Shadow layers */}
      {Array.from({ length: layers }).map((_, i) => (
        <div
          key={i}
          className="absolute inset-0 rounded-xl bg-primary/5"
          style={{
            transform: `translate(${(i + 1) * 4}px, ${(i + 1) * 4}px)`,
            opacity: 1 - (i * 0.25),
            zIndex: -i - 1,
          }}
        />
      ))}
      {/* Main card */}
      <div className="relative bg-card rounded-xl border border-border/50 shadow-card">
        {children}
      </div>
    </div>
  );
}

// Elevated element with hover lift
interface ElevatedProps {
  children: ReactNode;
  className?: string;
  elevation?: "sm" | "md" | "lg";
}

export function Elevated({ children, className, elevation = "md" }: ElevatedProps) {
  const elevationStyles = {
    sm: {
      shadow: "0 4px 12px hsla(var(--primary), 0.08)",
      hoverShadow: "0 12px 28px hsla(var(--primary), 0.15)",
      hoverY: -6,
    },
    md: {
      shadow: "0 8px 24px hsla(var(--primary), 0.1)",
      hoverShadow: "0 20px 40px hsla(var(--primary), 0.18)",
      hoverY: -10,
    },
    lg: {
      shadow: "0 12px 36px hsla(var(--primary), 0.12)",
      hoverShadow: "0 28px 56px hsla(var(--primary), 0.22)",
      hoverY: -14,
    },
  };

  const style = elevationStyles[elevation];

  return (
    <motion.div
      className={cn("relative rounded-xl bg-card", className)}
      initial={{ boxShadow: style.shadow }}
      whileHover={{ 
        y: style.hoverY, 
        boxShadow: style.hoverShadow,
      }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}

// Glassmorphism overlay
interface GlassOverlayProps {
  className?: string;
  blur?: number;
  opacity?: number;
}

export function GlassOverlay({ className, blur = 20, opacity = 0.1 }: GlassOverlayProps) {
  return (
    <div
      className={cn("absolute inset-0 pointer-events-none", className)}
      style={{
        background: `hsla(0, 0%, 100%, ${opacity})`,
        backdropFilter: `blur(${blur}px)`,
        WebkitBackdropFilter: `blur(${blur}px)`,
      }}
    />
  );
}

// Geometric decorative shapes with depth
interface GeometricShapeProps {
  variant: "circle" | "square" | "triangle" | "hexagon";
  size?: number;
  className?: string;
  color?: string;
  blur?: number;
}

export function GeometricShape({ 
  variant, 
  size = 100, 
  className, 
  color = "hsl(var(--primary))",
  blur = 60 
}: GeometricShapeProps) {
  const shapes = {
    circle: "rounded-full",
    square: "rounded-lg rotate-45",
    triangle: "",
    hexagon: "",
  };

  if (variant === "triangle") {
    return (
      <div
        className={cn("absolute", className)}
        style={{
          width: 0,
          height: 0,
          borderLeft: `${size / 2}px solid transparent`,
          borderRight: `${size / 2}px solid transparent`,
          borderBottom: `${size}px solid ${color}`,
          filter: `blur(${blur}px)`,
          opacity: 0.3,
        }}
      />
    );
  }

  return (
    <motion.div
      className={cn("absolute", shapes[variant], className)}
      style={{
        width: size,
        height: size,
        background: color,
        filter: `blur(${blur}px)`,
        opacity: 0.3,
      }}
      animate={{
        scale: [1, 1.1, 1],
        rotate: variant === "square" ? [45, 50, 45] : [0, 5, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

// Overlapping layers for depth
interface LayeredBackgroundProps {
  children: ReactNode;
  className?: string;
}

export function LayeredBackground({ children, className }: LayeredBackgroundProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Background glow layers */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}

// Premium highlight border
interface HighlightBorderProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
}

export function HighlightBorder({ children, className, animate = true }: HighlightBorderProps) {
  return (
    <div className={cn("relative rounded-xl p-[2px] overflow-hidden", className)}>
      {/* Animated gradient border */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--gold)), hsl(var(--primary)))",
          backgroundSize: "300% 100%",
        }}
        animate={animate ? {
          backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
        } : undefined}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Content container */}
      <div className="relative bg-card rounded-[10px]">
        {children}
      </div>
    </div>
  );
}

// Inner shadow for recessed effect
interface RecessedProps {
  children: ReactNode;
  className?: string;
}

export function Recessed({ children, className }: RecessedProps) {
  return (
    <div
      className={cn("relative rounded-xl bg-muted/50", className)}
      style={{
        boxShadow: "inset 0 2px 8px hsla(var(--foreground), 0.05), inset 0 -1px 2px hsla(0, 0%, 100%, 0.1)",
      }}
    >
      {children}
    </div>
  );
}

// Floating decorative orbs
interface FloatingOrbsProps {
  count?: number;
  className?: string;
}

export function FloatingOrbs({ count = 5, className }: FloatingOrbsProps) {
  const orbs = Array.from({ length: count }).map((_, i) => ({
    size: 40 + Math.random() * 80,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: i * 0.5,
    duration: 4 + Math.random() * 4,
    color: i % 3 === 0 ? "primary" : i % 3 === 1 ? "accent" : "gold",
  }));

  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={cn(
            "absolute rounded-full blur-2xl opacity-20",
            orb.color === "primary" && "bg-primary",
            orb.color === "accent" && "bg-accent",
            orb.color === "gold" && "bg-gold"
          )}
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
