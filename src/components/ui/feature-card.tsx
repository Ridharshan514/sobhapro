import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  highlight?: string;
  className?: string;
}

export function FeatureCard({ icon, title, description, highlight, className }: FeatureCardProps) {
  return (
    <div
      className={cn(
        "bg-card p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group",
        className
      )}
    >
      <div className="text-4xl mb-4 text-center">{icon}</div>
      <h3 className="text-lg font-semibold text-card-foreground text-center mb-3">{title}</h3>
      <p className="text-muted-foreground text-center text-sm leading-relaxed">{description}</p>
      {highlight && (
        <p className="text-primary font-semibold text-sm text-center mt-4">{highlight}</p>
      )}
    </div>
  );
}

interface TeamCardProps {
  initials: string;
  name: string;
  position: string;
  description: string;
}

export function TeamCard({ initials, name, position, description }: TeamCardProps) {
  return (
    <div className="bg-card p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 text-center">
      <div className="w-24 h-24 rounded-full gradient-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
        {initials}
      </div>
      <h3 className="text-lg font-semibold text-card-foreground mb-1">{name}</h3>
      <p className="text-primary font-medium text-sm mb-3">{position}</p>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}

interface BenefitCardProps {
  title: string;
  description: string;
}

export function BenefitCard({ title, description }: BenefitCardProps) {
  return (
    <div className="bg-card p-5 rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      <h4 className="font-semibold text-card-foreground mb-2">{title}</h4>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}

interface JurisdictionCardProps {
  flag: string;
  country: string;
  features: string[];
}

export function JurisdictionCard({ flag, country, features }: JurisdictionCardProps) {
  return (
    <div className="bg-card p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1">
      <div className="text-5xl text-center mb-4">{flag}</div>
      <h3 className="text-xl font-semibold text-card-foreground text-center mb-4">{country}</h3>
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="text-muted-foreground text-sm flex items-start gap-2">
            <span className="text-primary">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
