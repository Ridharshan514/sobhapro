import { motion } from 'framer-motion';
import { ArrowRight, Building2, Globe2, TrendingUp, Shield, Users, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

// Section wrapper for consistent spacing - each section is 1 page (100vh)
function Section({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode; 
  className?: string;
}) {
  return (
    <section className={`min-h-screen flex items-center justify-center px-6 py-20 ${className}`}>
      {children}
    </section>
  );
}

// Glassmorphism card component with dark theme
function GlassCard({ 
  children, 
  className = '',
  delay = 0 
}: { 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      className={`
        relative overflow-hidden rounded-2xl
        bg-slate-900/60 backdrop-blur-xl
        border border-slate-700/50
        shadow-[0_8px_32px_rgba(0,0,0,0.4)]
        ${className}
      `}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/30 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

// Hero Section (Page 1)
function HeroSection() {
  return (
    <Section>
      <div className="max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-medium tracking-wider uppercase">
            Trusted Property Advisory
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1]"
        >
          Trusted Property Advisory
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500">
            Between Sri Lanka & UAE
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Professional, transparent, and value-driven property solutions for local and international investors.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-8 py-6 text-lg rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(16,185,129,0.6)]"
            asChild
          >
            <Link to="/properties">
              Explore Properties <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-2 border-slate-600 text-slate-200 hover:bg-slate-800/50 hover:border-slate-500 px-8 py-6 text-lg rounded-xl backdrop-blur-sm"
            asChild
          >
            <Link to="/contact">
              Talk to an Advisor
            </Link>
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-slate-400">
            <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-slate-600 flex items-start justify-center p-2"
            >
              <motion.div
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-emerald-400 rounded-full"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

// About Section (Page 2)
function AboutSection() {
  return (
    <Section>
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-amber-400 text-sm font-medium tracking-wider uppercase mb-4 block">
            Your Cross-Border Property Partner
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
            About
            <span className="text-emerald-400"> SobhaPro</span>
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            At SobhaPro (Pvt) Ltd, we specialise in property advisory and coordination services 
            connecting Sri Lanka and UAE. Whether you are investing, buying, selling, or leasing property, 
            we provide structured guidance backed by strong financial, legal, and compliance expertise.
          </p>
          <p className="text-slate-400 leading-relaxed mb-6">
            We focus on long-term value, transparency, and client confidence—not quick sales.
          </p>
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
            <p className="text-emerald-400 font-medium mb-1">Why Choose Us?</p>
            <p className="text-slate-300 text-sm">
              Advisory-led approach with strong finance, tax, and legal background. 
              <span className="text-amber-400 font-semibold"> Transparent and ethical practices</span> with 
              end-to-end support and coordination.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
        {[
            { icon: Globe2, label: 'Markets', value: 'Sri Lanka & UAE' },
            { icon: Building2, label: 'Focus', value: 'Advisory-Led' },
            { icon: Users, label: 'Approach', value: 'Client-First' },
            { icon: TrendingUp, label: 'Foundation', value: 'Finance & Legal' },
          ].map((stat, i) => (
            <GlassCard key={stat.label} delay={i * 0.1} className="p-6">
              <stat.icon className="w-8 h-8 text-emerald-400 mb-4" />
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </GlassCard>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Services Section (Page 3)
function ServicesSection() {
  const services = [
    {
      icon: Building2,
      title: 'Residential & Commercial',
      description: 'End-to-end property solutions — buying, selling, long-term rentals, and short-term rentals for both residential and commercial properties in Sri Lanka & UAE.',
      features: ['Buying & Selling', 'Long-Term Rentals', 'Short-Term Rentals'],
    },
    {
      icon: Shield,
      title: 'Tax Advisory & Consulting',
      description: 'Expert guidance on why the UAE is the best destination for tax-free living and investment. Professional support for finance, tax, and legal compliance.',
      features: ['100% Tax-Free Environment', 'Finance & Legal Compliance', 'Cross-Border Tax Planning'],
    },
    {
      icon: TrendingUp,
      title: 'Investment Advisory',
      description: 'Strategic property investment advisory for local and international investors seeking high-value opportunities across Sri Lanka and UAE markets.',
      features: ['Portfolio Strategy', 'Market Analysis', 'ROI Optimisation'],
    },
  ];

  return (
    <Section>
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 text-sm font-medium tracking-wider uppercase mb-4 block">
            Our Services
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
            Tailored <span className="text-emerald-400">Solutions</span>
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Comprehensive property advisory services designed for sophisticated investors 
            seeking exceptional opportunities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <GlassCard key={service.title} delay={i * 0.15} className="p-8 group hover:border-emerald-500/40 transition-all duration-500">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <service.icon className="w-7 h-7 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-slate-400 mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-slate-300 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </div>
    </Section>
  );
}

// Investment CTA Section (Page 4)
function InvestmentSection() {
  return (
    <Section>
      <div className="max-w-4xl w-full">
        <GlassCard className="p-10 md:p-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-400 text-sm font-medium tracking-wider uppercase mb-4 block">
              Start Your Journey
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to <span className="text-emerald-400">Invest</span>?
            </h2>
            <p className="text-slate-300 text-lg max-w-xl mx-auto mb-10">
            Whether you are planning to invest, buy, sell, or lease property 
              in Sri Lanka or UAE, our team is here to guide you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-900 px-8 py-6 text-lg font-semibold rounded-xl shadow-[0_0_30px_rgba(251,191,36,0.3)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(251,191,36,0.5)]"
                asChild
              >
                <Link to="/contact">
                  Book a Consultation Today
                </Link>
              </Button>
            </div>

            <div className="mt-10 pt-10 border-t border-slate-700/50 grid grid-cols-3 gap-6">
              {[
                { label: 'Response Time', value: '24hrs' },
                { label: 'Consultation', value: 'Free' },
                { label: 'No Obligation', value: '100%' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="text-2xl font-bold text-emerald-400">{item.value}</div>
                  <div className="text-slate-500 text-sm">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </GlassCard>
      </div>
    </Section>
  );
}

// Contact Section (Page 5)
function ContactSection() {
  return (
    <Section>
      <div className="max-w-6xl w-full">
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6">
              Let's <span className="text-emerald-400">Connect</span>
            </h2>
            <p className="text-slate-300 text-lg mb-8">
              Our team of experts is ready to guide you through your 
              next property investment decision.
            </p>

            <div className="space-y-6">
              {[
                { icon: MapPin, label: 'Dubai, UAE & Colombo, Sri Lanka' },
                { icon: Phone, label: '+971 4 123 4567' },
                { icon: Mail, label: 'invest@sobhapro.com' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <GlassCard className="p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 text-sm mb-2">First Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-sm mb-2">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-slate-300 text-sm mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                  placeholder="Tell us about your investment goals..."
                />
              </div>
              <Button 
                type="submit"
                size="lg" 
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white py-6 text-lg rounded-xl"
              >
                Send Message
              </Button>
            </form>
          </GlassCard>
        </div>
      </div>
    </Section>
  );
}

// Footer Section (Page 6)
function FooterSection() {
  return (
    <Section className="pb-10">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div className="text-slate-500 text-sm">
            © 2024 SobhaPro. All rights reserved.
          </div>
          <div className="flex gap-8 text-slate-500 text-sm">
            <Link to="/about" className="hover:text-emerald-400 transition-colors">About</Link>
            <Link to="/services" className="hover:text-emerald-400 transition-colors">Services</Link>
            <Link to="/properties" className="hover:text-emerald-400 transition-colors">Properties</Link>
            <Link to="/contact" className="hover:text-emerald-400 transition-colors">Contact</Link>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

// Main Overlay Component - z-10 floats above the 3D scene
export function Overlay() {
  return (
    <div className="relative z-10 pointer-events-none">
      <div className="pointer-events-auto">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <InvestmentSection />
        <ContactSection />
        <FooterSection />
      </div>
    </div>
  );
}

export default Overlay;
