import { ReactNode, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

// Dual Cityscape - Sri Lanka + UAE Skyline
export function DualCityscape({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const leftX = useTransform(scrollYProgress, [0, 1], [-20, 20]);
  const rightX = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <div ref={ref} className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {/* Sri Lanka Side - Left */}
      <motion.div 
        className="absolute left-0 bottom-0 w-1/2 h-64"
        style={{ x: leftX }}
      >
        <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="sriLankaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {/* Colombo-style buildings */}
          <rect x="20" y="100" width="40" height="100" fill="url(#sriLankaGrad)" rx="2" />
          <rect x="70" y="60" width="50" height="140" fill="url(#sriLankaGrad)" rx="2" />
          <rect x="130" y="80" width="35" height="120" fill="url(#sriLankaGrad)" rx="2" />
          <rect x="175" y="40" width="60" height="160" fill="url(#sriLankaGrad)" rx="2" />
          <rect x="245" y="90" width="45" height="110" fill="url(#sriLankaGrad)" rx="2" />
          <rect x="300" y="120" width="50" height="80" fill="url(#sriLankaGrad)" rx="2" />
          
          {/* Lotus Tower silhouette (iconic Colombo landmark) */}
          <path d="M360,200 L360,80 Q365,50 370,80 L370,200" fill="url(#sriLankaGrad)" />
          <ellipse cx="365" cy="60" rx="15" ry="25" fill="url(#sriLankaGrad)" />
        </svg>
      </motion.div>

      {/* UAE Side - Right */}
      <motion.div 
        className="absolute right-0 bottom-0 w-1/2 h-64"
        style={{ x: rightX }}
      >
        <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="uaeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--gold))" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(var(--gold))" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="burjGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.6" />
              <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          
          {/* Dubai-style buildings */}
          <rect x="20" y="80" width="35" height="120" fill="url(#uaeGrad)" rx="2" />
          <rect x="60" y="50" width="45" height="150" fill="url(#uaeGrad)" rx="2" />
          
          {/* Burj Khalifa silhouette */}
          <path d="M130,200 L130,30 L145,5 L160,30 L160,200" fill="url(#burjGrad)" />
          
          <rect x="175" y="70" width="40" height="130" fill="url(#uaeGrad)" rx="2" />
          <rect x="225" y="100" width="50" height="100" fill="url(#uaeGrad)" rx="2" />
          
          {/* Twisted tower */}
          <path d="M290,200 L285,60 Q290,40 300,60 L305,200" fill="url(#uaeGrad)" transform="skewX(-5)" />
          
          <rect x="330" y="110" width="45" height="90" fill="url(#uaeGrad)" rx="2" />
        </svg>
      </motion.div>
    </div>
  );
}

// Investment Data Visual - Floating charts/graphs
interface InvestmentDataProps {
  className?: string;
  variant?: "chart" | "growth" | "portfolio";
}

export function InvestmentData({ className, variant = "chart" }: InvestmentDataProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      className={cn("absolute", className)}
      style={{ y, opacity }}
    >
      {variant === "chart" && (
        <svg viewBox="0 0 100 60" className="w-40 h-24">
          <defs>
            <linearGradient id="dataGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          
          {/* Area chart */}
          <motion.path
            d="M0,55 Q15,50 25,40 T50,35 T75,25 T100,30 L100,60 L0,60 Z"
            fill="url(#dataGrad)"
            initial={{ opacity: 0, pathLength: 0 }}
            whileInView={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 1.5 }}
          />
          
          {/* Trend line */}
          <motion.path
            d="M0,55 Q15,50 25,40 T50,35 T75,25 T100,30"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          />
        </svg>
      )}

      {variant === "growth" && (
        <svg viewBox="0 0 80 80" className="w-28 h-28">
          <defs>
            <linearGradient id="growthGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="hsl(var(--gold))" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(var(--gold))" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          
          {/* Growth bars */}
          {[
            { x: 10, h: 30 },
            { x: 25, h: 45 },
            { x: 40, h: 55 },
            { x: 55, h: 70 }
          ].map((bar, i) => (
            <motion.rect
              key={i}
              x={bar.x}
              y={80 - bar.h}
              width="12"
              height={bar.h}
              fill="url(#growthGrad)"
              rx="2"
              initial={{ height: 0, y: 80 }}
              whileInView={{ height: bar.h, y: 80 - bar.h }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            />
          ))}
          
          {/* Arrow up */}
          <motion.path
            d="M68,15 L75,5 L82,15 M75,5 L75,35"
            stroke="hsl(var(--gold))"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
        </svg>
      )}

      {variant === "portfolio" && (
        <svg viewBox="0 0 80 80" className="w-28 h-28">
          {/* Pie chart segments */}
          <motion.circle
            cx="40"
            cy="40"
            r="35"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="8"
            strokeDasharray="110 110"
            strokeDashoffset="0"
            initial={{ strokeDashoffset: 220 }}
            whileInView={{ strokeDashoffset: 0 }}
            transition={{ duration: 1 }}
          />
          <motion.circle
            cx="40"
            cy="40"
            r="35"
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth="8"
            strokeDasharray="55 165"
            strokeDashoffset="-110"
            initial={{ strokeDashoffset: 110 }}
            whileInView={{ strokeDashoffset: -110 }}
            transition={{ duration: 1, delay: 0.3 }}
          />
          <motion.circle
            cx="40"
            cy="40"
            r="35"
            fill="none"
            stroke="hsl(var(--gold))"
            strokeWidth="8"
            strokeDasharray="55 165"
            strokeDashoffset="-165"
            initial={{ strokeDashoffset: 55 }}
            whileInView={{ strokeDashoffset: -165 }}
            transition={{ duration: 1, delay: 0.6 }}
          />
        </svg>
      )}
    </motion.div>
  );
}

// Property Card Visual Element
interface PropertyCardVisualProps {
  className?: string;
  type?: "residential" | "commercial" | "mixed";
}

export function PropertyCardVisual({ className, type = "residential" }: PropertyCardVisualProps) {
  return (
    <motion.div
      className={cn(
        "relative rounded-xl overflow-hidden glass border border-primary/20",
        className
      )}
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Property illustration */}
      <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-accent/10 relative">
        <svg viewBox="0 0 160 120" className="w-full h-full">
          {type === "residential" && (
            <>
              {/* House shape */}
              <path 
                d="M80,20 L130,50 L130,100 L30,100 L30,50 Z" 
                fill="hsl(var(--primary))" 
                fillOpacity="0.2" 
              />
              <path 
                d="M80,20 L130,50 L80,50 L30,50 Z" 
                fill="hsl(var(--primary))" 
                fillOpacity="0.35" 
              />
              {/* Windows */}
              <rect x="45" y="60" width="20" height="20" fill="hsl(var(--accent))" fillOpacity="0.4" rx="2" />
              <rect x="95" y="60" width="20" height="20" fill="hsl(var(--accent))" fillOpacity="0.4" rx="2" />
              {/* Door */}
              <rect x="70" y="70" width="20" height="30" fill="hsl(var(--gold))" fillOpacity="0.5" rx="2" />
            </>
          )}
          
          {type === "commercial" && (
            <>
              {/* Office building */}
              <rect x="35" y="25" width="90" height="75" fill="hsl(var(--primary))" fillOpacity="0.25" rx="3" />
              {/* Glass facade grid */}
              {[0, 1, 2, 3].map((row) =>
                [0, 1, 2, 3, 4].map((col) => (
                  <rect
                    key={`${row}-${col}`}
                    x={42 + col * 17}
                    y={32 + row * 17}
                    width="13"
                    height="13"
                    fill="hsl(var(--accent))"
                    fillOpacity={0.2 + (row * 0.1)}
                    rx="1"
                  />
                ))
              )}
            </>
          )}
          
          {type === "mixed" && (
            <>
              {/* Tower */}
              <rect x="60" y="15" width="40" height="85" fill="hsl(var(--primary))" fillOpacity="0.25" rx="2" />
              {/* Podium */}
              <rect x="30" y="70" width="100" height="30" fill="hsl(var(--accent))" fillOpacity="0.2" rx="2" />
              {/* Windows */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x="68" y={22 + i * 10} width="24" height="6" fill="hsl(var(--gold))" fillOpacity="0.3" rx="1" />
              ))}
            </>
          )}
        </svg>
      </div>
      
      {/* Info bar */}
      <div className="p-3 bg-card/50 backdrop-blur-sm">
        <div className="h-2 w-3/4 bg-muted rounded" />
        <div className="h-2 w-1/2 bg-muted/60 rounded mt-2" />
      </div>
    </motion.div>
  );
}

// Stylized Map Visual
export function MapVisual({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3]);

  return (
    <motion.div
      ref={ref}
      className={cn("absolute", className)}
      style={{ scale, opacity }}
    >
      <svg viewBox="0 0 200 150" className="w-64 h-48">
        <defs>
          <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Abstract map lines */}
        <path d="M20,75 Q60,50 100,75 T180,75" stroke="hsl(var(--muted))" strokeWidth="1" fill="none" strokeOpacity="0.5" />
        <path d="M20,95 Q80,70 140,95 T180,95" stroke="hsl(var(--muted))" strokeWidth="1" fill="none" strokeOpacity="0.4" />
        <path d="M20,55 Q50,80 100,55 T180,55" stroke="hsl(var(--muted))" strokeWidth="1" fill="none" strokeOpacity="0.3" />
        
        {/* Sri Lanka marker */}
        <motion.g
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.3 }}
        >
          <circle cx="60" cy="90" r="20" fill="url(#mapGlow)" />
          <circle cx="60" cy="90" r="8" fill="hsl(var(--primary))" fillOpacity="0.8" />
          <circle cx="60" cy="90" r="4" fill="hsl(var(--primary-foreground))" />
          <text x="60" y="115" textAnchor="middle" className="fill-muted-foreground text-[8px]">Sri Lanka</text>
        </motion.g>
        
        {/* UAE marker */}
        <motion.g
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.5 }}
        >
          <circle cx="140" cy="60" r="20" fill="url(#mapGlow)" />
          <circle cx="140" cy="60" r="8" fill="hsl(var(--gold))" fillOpacity="0.8" />
          <circle cx="140" cy="60" r="4" fill="hsl(var(--gold-foreground))" />
          <text x="140" y="85" textAnchor="middle" className="fill-muted-foreground text-[8px]">UAE</text>
        </motion.g>
        
        {/* Connection line */}
        <motion.path
          d="M68,88 Q100,60 132,62"
          stroke="hsl(var(--accent))"
          strokeWidth="2"
          strokeDasharray="4,4"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        />
      </svg>
    </motion.div>
  );
}

// Advisory Process Visual
export function ProcessVisual({ className }: { className?: string }) {
  const steps = [
    { label: "Analysis", color: "primary" },
    { label: "Strategy", color: "accent" },
    { label: "Execution", color: "gold" },
  ];

  return (
    <div className={cn("flex items-center gap-4", className)}>
      {steps.map((step, i) => (
        <motion.div
          key={step.label}
          className="flex items-center"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.2 }}
        >
          <div 
            className={cn(
              "w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold",
              step.color === "primary" && "bg-primary/20 text-primary",
              step.color === "accent" && "bg-accent/20 text-accent",
              step.color === "gold" && "bg-gold/20 text-gold"
            )}
          >
            {i + 1}
          </div>
          {i < steps.length - 1 && (
            <motion.div 
              className="w-8 h-0.5 bg-gradient-to-r from-muted to-muted-foreground/30 ml-2"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ delay: i * 0.2 + 0.3 }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}

// Parallax Background Layer
interface ParallaxBackdropProps {
  children?: ReactNode;
  className?: string;
  intensity?: number;
}

export function ParallaxBackdrop({ children, className, intensity = 0.3 }: ParallaxBackdropProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [intensity * 100, intensity * -100]);
  const springY = useSpring(y, { stiffness: 50, damping: 20 });

  return (
    <motion.div
      ref={ref}
      className={cn("absolute inset-0 pointer-events-none", className)}
      style={{ y: springY }}
    >
      {children}
    </motion.div>
  );
}

// Gradient Mesh Background
export function GradientMesh({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px] transform -translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-accent/5 rounded-full blur-[120px] transform translate-x-1/4 translate-y-1/4" />
      <div className="absolute top-1/2 left-1/2 w-1/3 h-1/3 bg-gold/5 rounded-full blur-[100px] transform -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
