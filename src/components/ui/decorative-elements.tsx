import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingShapeProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "circle" | "blob" | "ring" | "diamond";
  delay?: number;
}

export function FloatingShape({ 
  className, 
  size = "md", 
  variant = "circle",
  delay = 0 
}: FloatingShapeProps) {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-32 h-32",
    lg: "w-48 h-48",
    xl: "w-64 h-64",
  };

  const variantClasses = {
    circle: "rounded-full",
    blob: "shape-blob",
    ring: "rounded-full border-4 border-current bg-transparent",
    diamond: "rotate-45",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        y: [0, -20, 0],
        rotate: variant === "diamond" ? [45, 55, 45] : [0, 5, 0],
      }}
      transition={{
        opacity: { duration: 1, delay },
        scale: { duration: 1, delay },
        y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay },
        rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay },
      }}
      className={cn(
        "absolute opacity-20 blur-xl",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    />
  );
}

interface GradientOrbProps {
  className?: string;
  colors?: string;
  size?: number;
  blur?: number;
}

export function GradientOrb({ 
  className, 
  colors = "from-primary to-accent",
  size = 400,
  blur = 100 
}: GradientOrbProps) {
  return (
    <div 
      className={cn(
        "absolute rounded-full bg-gradient-to-br opacity-30 pointer-events-none",
        colors,
        className
      )}
      style={{
        width: size,
        height: size,
        filter: `blur(${blur}px)`,
      }}
    />
  );
}

interface GridPatternProps {
  className?: string;
}

export function GridPattern({ className }: GridPatternProps) {
  return (
    <div 
      className={cn(
        "absolute inset-0 pointer-events-none opacity-[0.02]",
        className
      )}
      style={{
        backgroundImage: `
          linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
          linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
    />
  );
}

interface ParticlesProps {
  count?: number;
  className?: string;
}

export function Particles({ count = 20, className }: ParticlesProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary-foreground/30"
          initial={{
            x: `${Math.random() * 100}%`,
            y: `${Math.random() * 100}%`,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [`${Math.random() * 100}%`, `${Math.random() * 100}%`],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

interface DiagonalLinesProps {
  className?: string;
}

export function DiagonalLines({ className }: DiagonalLinesProps) {
  return (
    <div 
      className={cn(
        "absolute inset-0 pointer-events-none opacity-5",
        className
      )}
      style={{
        backgroundImage: `repeating-linear-gradient(
          45deg,
          transparent,
          transparent 10px,
          hsl(var(--primary-foreground)) 10px,
          hsl(var(--primary-foreground)) 11px
        )`,
      }}
    />
  );
}

interface AnimatedBorderProps {
  children: React.ReactNode;
  className?: string;
}

export function AnimatedBorder({ children, className }: AnimatedBorderProps) {
  return (
    <div className={cn("relative p-[2px] rounded-2xl overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: "linear-gradient(90deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--primary)))",
          backgroundSize: "200% 100%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="relative bg-card rounded-[14px] h-full">
        {children}
      </div>
    </div>
  );
}

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function AnimatedCounter({ value, suffix = "", prefix = "", className }: CounterProps) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {prefix}
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ 
            opacity: 1,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {value}
        </motion.span>
        {suffix}
      </motion.span>
    </motion.span>
  );
}
