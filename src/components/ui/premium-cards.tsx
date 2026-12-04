import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUp, scaleIn } from "./animated-section";

interface PremiumCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  highlight?: string;
  className?: string;
  index?: number;
}

export function PremiumCard({ icon, title, description, highlight, className, index = 0 }: PremiumCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      className={cn(
        "group relative bg-card p-8 rounded-2xl border border-border/50 overflow-hidden transition-all duration-500",
        "hover:shadow-card-hover hover:-translate-y-2 hover:border-primary/20",
        className
      )}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center text-2xl mb-5 shadow-button group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
        {highlight && (
          <p className="text-primary font-semibold text-sm mt-4 flex items-center gap-2">
            <span className="w-6 h-0.5 bg-primary rounded" />
            {highlight}
          </p>
        )}
      </div>
    </motion.div>
  );
}

interface TeamCardProps {
  initials: string;
  name: string;
  position: string;
  description: string;
  index?: number;
}

export function TeamCard({ initials, name, position, description, index = 0 }: TeamCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      className="group relative bg-card p-8 rounded-2xl border border-border/50 overflow-hidden text-center transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="w-28 h-28 rounded-full gradient-primary text-primary-foreground flex items-center justify-center text-3xl font-bold mx-auto mb-5 shadow-button group-hover:shadow-glow transition-all duration-500">
          {initials}
        </div>
        <h3 className="text-xl font-semibold text-card-foreground mb-1">{name}</h3>
        <p className="text-primary font-medium text-sm mb-4">{position}</p>
        <div className="line-accent mx-auto mb-4" />
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

interface BenefitCardProps {
  title: string;
  description: string;
  index?: number;
}

export function BenefitCard({ title, description, index = 0 }: BenefitCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      className="group relative bg-card p-6 rounded-xl border border-border/50 transition-all duration-300 hover:shadow-card hover:-translate-y-1 hover:border-primary/20"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground shrink-0 group-hover:scale-110 transition-transform">
          ✓
        </div>
        <div>
          <h4 className="font-semibold text-card-foreground mb-1 group-hover:text-primary transition-colors">
            {title}
          </h4>
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

interface JurisdictionCardProps {
  flag: string;
  country: string;
  features: string[];
  index?: number;
}

export function JurisdictionCard({ flag, country, features, index = 0 }: JurisdictionCardProps) {
  return (
    <motion.div
      variants={scaleIn}
      custom={index}
      className="group relative bg-card p-8 rounded-2xl border border-border/50 overflow-hidden transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2"
    >
      {/* Decorative gradient */}
      <div className="absolute top-0 left-0 w-full h-1 gradient-primary" />
      
      <div className="relative z-10">
        <div className="text-6xl text-center mb-4 transform group-hover:scale-110 transition-transform duration-300">{flag}</div>
        <h3 className="text-2xl font-bold text-card-foreground text-center mb-6">{country}</h3>
        <ul className="space-y-3">
          {features.map((feature, idx) => (
            <li key={idx} className="text-muted-foreground text-sm flex items-start gap-3">
              <span className="w-5 h-5 rounded-full gradient-primary text-primary-foreground text-xs flex items-center justify-center shrink-0 mt-0.5">✓</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  index?: number;
}

export function ServiceCard({ icon, title, description, index = 0 }: ServiceCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      custom={index}
      className="group relative bg-card p-8 rounded-2xl border border-border/50 overflow-hidden transition-all duration-500 hover:shadow-card-hover"
    >
      {/* Animated border gradient */}
      <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] opacity-0 group-hover:opacity-100 transition-opacity duration-500 group-hover:animate-[shimmer_3s_linear_infinite]" />
      
      <div className="relative z-10 bg-card rounded-[14px] h-full">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-3xl shrink-0 shadow-button group-hover:scale-110 group-hover:shadow-glow transition-all duration-300">
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface PropertyCardProps {
  image: string;
  title: string;
  location: string;
  price: string;
  type: string;
  beds?: number;
  baths?: number;
  area?: string;
  featured?: boolean;
  index?: number;
}

export function PropertyCard({ 
  image, 
  title, 
  location, 
  price, 
  type, 
  beds, 
  baths, 
  area, 
  featured,
  index = 0 
}: PropertyCardProps) {
  return (
    <motion.div
      variants={scaleIn}
      custom={index}
      className={cn(
        "group relative bg-card rounded-2xl overflow-hidden border border-border/50 transition-all duration-500 hover:shadow-card-hover hover:-translate-y-2",
        featured && "ring-2 ring-gold shadow-gold"
      )}
    >
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        
        {/* Featured Badge */}
        {featured && (
          <div className="absolute top-4 left-4 px-3 py-1 gradient-gold text-gold-foreground text-xs font-semibold rounded-full shadow-gold">
            Featured
          </div>
        )}
        
        {/* Type Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 glass text-primary-foreground text-xs font-medium rounded-full">
          {type}
        </div>
        
        {/* Price */}
        <div className="absolute bottom-4 left-4 text-primary-foreground">
          <p className="text-2xl font-bold">{price}</p>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors line-clamp-1">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4 flex items-center gap-1">
          <span>📍</span> {location}
        </p>
        
        {/* Features */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-border pt-4">
          {beds && (
            <span className="flex items-center gap-1">
              <span>🛏️</span> {beds} Beds
            </span>
          )}
          {baths && (
            <span className="flex items-center gap-1">
              <span>🚿</span> {baths} Baths
            </span>
          )}
          {area && (
            <span className="flex items-center gap-1">
              <span>📐</span> {area}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
