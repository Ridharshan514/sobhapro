import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF, useScroll, ScrollControls, Scroll } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { ArrowRight, Calendar, TrendingUp, BarChart3, Globe, CheckCircle, Mail, Phone, MapPin, Building2, Briefcase, PiggyBank, Shield, Linkedin, Instagram, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { homepageContactSchema, newsletterSchema } from "@/lib/validations";

// Draco decoder (REQUIRED for compressed GLB)
useGLTF.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");

// =============================================================================
// WINDOW SCROLL SYNC
// =============================================================================
function WindowScrollSync() {
  const data = useScroll();

  useEffect(() => {
    const sync = () => {
      const el = data.el;
      if (!el) return;

      const maxWindowScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxWindowScroll > 0 ? window.scrollY / maxWindowScroll : 0;

      const maxElScroll = el.scrollHeight - el.clientHeight;
      el.scrollTop = progress * maxElScroll;
    };

    window.addEventListener("scroll", sync, { passive: true });
    sync();
    return () => window.removeEventListener("scroll", sync);
  }, [data]);

  return null;
}

// =============================================================================
// THE BUILDING - SCANNER EFFECT
// =============================================================================
function Building() {
  const ref = useRef<THREE.Group>(null);
  const scroll = useScroll();

  const { scene } = useGLTF("/models/building.glb");

  // Center the model geometry
  const modelCenter = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    return box.getCenter(new THREE.Vector3());
  }, [scene]);

  // === SCANNER LOGIC ===
  // Start at -22 (top spire perfectly centered)
  // Scroll moves model UP by 25 units (reveals base)
  const startY = -22;
  const travelDistance = 25;

  useFrame(() => {
    if (!ref.current) return;

    const offset = scroll.offset; // 0..1

    // Building moves UP as user scrolls down
    ref.current.position.y = startY + offset * travelDistance;

    // Elegant rotation (180° over full scroll)
    ref.current.rotation.y = offset * Math.PI;
  });

  return (
    <group ref={ref} position={[0, startY, 0]} scale={[0.65, 0.65, 0.65]}>
      {/* Center the model so rotation is around its core */}
      <group position={[-modelCenter.x, -modelCenter.y, -modelCenter.z]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

// =============================================================================
// HTML OVERLAY CONTENT
// =============================================================================
function HtmlOverlay() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const validation = homepageContactSchema.safeParse({
      name: fullName,
      email: formData.email,
      message: formData.message
    });

    if (!validation.success) {
      toast.error(validation.error.errors[0].message);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await supabase.functions.invoke('submit-homepage-contact', {
        body: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          message: formData.message,
        },
      });

      if (response.error) throw response.error;
      
      const data = response.data;
      if (!data?.success) {
        throw new Error(data?.error || 'Failed to send message');
      }

      toast.success('Message sent successfully! We\'ll be in touch soon.');
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
    } catch (error: unknown) {
      console.error('Contact form error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to send message. Please try again.';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = newsletterSchema.safeParse({ email: newsletterEmail });
    if (!validation.success) {
      toast.error(validation.error.errors[0].message);
      return;
    }

    setIsSubscribing(true);
    try {
      const response = await supabase.functions.invoke('subscribe-newsletter', {
        body: { email: newsletterEmail },
      });

      if (response.error) throw response.error;
      
      const data = response.data;
      if (!data?.success) {
        throw new Error(data?.error || 'Failed to subscribe');
      }

      toast.success(data.message || 'Subscribed! You\'ll receive our latest updates.');
      setNewsletterEmail('');
    } catch (error: unknown) {
      console.error('Newsletter error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to subscribe. Please try again.';
      toast.error(errorMessage);
    } finally {
      setIsSubscribing(false);
    }
  };

  const stats = [
    { value: "2 Markets", label: "Global Reach" },
    { value: "500+", label: "Properties" },
    { value: "1,200+", label: "Clients Served" },
    { value: "AED 2.5B+", label: "Portfolio Value" },
  ];

  const services = [
    {
      icon: TrendingUp,
      title: "Investment Advisory",
      description: "Strategic guidance for high-value property investments across Sri Lanka and UAE markets.",
      features: ["Market Analysis", "Due Diligence", "Risk Assessment"]
    },
    {
      icon: BarChart3,
      title: "Portfolio Management",
      description: "Comprehensive management of your real estate assets for optimal returns.",
      features: ["Asset Optimization", "Performance Tracking", "Exit Strategies"]
    },
    {
      icon: Globe,
      title: "Cross-Border Consulting",
      description: "Navigate international property laws, taxation, and regulations with expert guidance.",
      features: ["Legal Compliance", "Tax Planning", "Currency Management"]
    }
  ];

  return (
    <Scroll html style={{ width: "100%", pointerEvents: "none" }}>
      <div className="w-full no-scrollbar">
      {/* Hero Section - Full viewport height */}
      <section className="min-h-screen w-full flex flex-col items-center justify-center text-center px-6 pt-24 relative">
        <div className="max-w-5xl">
          {/* Company Name - Prominent Display */}
          <h2 
            className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
            style={{ textShadow: "0 6px 30px rgba(0,0,0,0.6)" }}
          >
            Sobhapro
          </h2>
          
          <div 
            className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium tracking-wider mb-8"
            style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
          >
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            PREMIUM CROSS-BORDER ADVISORY
          </div>

          <h1 
            className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-8 tracking-tight leading-[0.95]"
            style={{ textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}
          >
            Elevate Your<br />
            <span className="font-semibold text-white">Global Portfolio</span>
          </h1>

          <p 
            className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
          >
            Expert property advisory bridging Sri Lanka and UAE. Unlock exclusive investment opportunities with unparalleled market insight.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pointer-events-auto">
            <a
              href="/properties"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-600/25 cursor-pointer"
            >
              Explore Properties
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/40 hover:border-white/70 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-white/10 cursor-pointer"
            >
              <Calendar className="w-5 h-5" />
              Schedule Consultation
            </a>
          </div>
        </div>

        {/* Scroll Indicator - Positioned at absolute bottom */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/60">
          <span className="text-xs tracking-[0.3em] uppercase" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.5)" }}>Scroll to Explore</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent animate-pulse" />
        </div>
      </section>

      {/* Expertise Section - Full-width 3-column grid */}
      <section className="min-h-[70vh] w-full flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-7xl">
          <div className="text-center mb-16">
            <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>Our Expertise</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6" style={{ textShadow: "0 4px 12px rgba(0,0,0,0.4)" }}>
              What We <span className="font-semibold">Offer</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: Building2, title: "Residential & Commercial", desc: "Buying, selling, long-term rentals, and short-term rentals for residential and commercial properties." },
              { icon: Shield, title: "Tax Advisory & Consulting", desc: "Expert guidance on UAE's 100% tax-free environment with finance, tax, and legal compliance support." },
              { icon: PiggyBank, title: "Investment", desc: "High-yield opportunities with strategic portfolio guidance across Sri Lanka and UAE markets." }
            ].map((item, index) => (
              <div 
                key={index} 
                className="p-8 rounded-2xl text-center transition-all duration-300 hover:scale-[1.02] pointer-events-auto"
                style={{ 
                  background: "rgba(255, 255, 255, 0.03)", 
                  backdropFilter: "blur(10px)", 
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "16px"
                }}
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>{item.title}</h3>
                <p className="text-white/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="min-h-[60vh] w-full flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-16">
            <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">About SobhaPro</p>
            <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
              Bridging Sri Lanka <span className="font-semibold">& UAE</span>
            </h2>
            <p className="text-white/60 text-lg font-light max-w-3xl mx-auto leading-relaxed">
              With decades of combined experience in cross-border real estate, we connect discerning investors with premium properties across two of the world's most dynamic markets.
            </p>
            <p className="text-white/50 text-base font-light max-w-3xl mx-auto mt-4">
              Our deep local expertise and international perspective ensure every investment decision is backed by comprehensive market intelligence and personalized advisory services.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="text-3xl md:text-4xl font-semibold text-emerald-400 mb-2">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="min-h-[70vh] w-full flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-16">
            <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">Our Services</p>
            <h2 className="text-4xl md:text-6xl font-light text-white mb-6">
              Tailored <span className="font-semibold">Solutions</span>
            </h2>
            <p className="text-white/60 text-lg font-light max-w-2xl mx-auto">
              Comprehensive property advisory services designed for sophisticated investors seeking exceptional opportunities.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-white/60 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-white/50 text-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Dubai & Sri Lanka Section */}
      <section className="min-h-[50vh] w-full flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl w-full text-center">
          <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>Strategic Markets</p>
          <h2 className="text-4xl md:text-6xl font-light text-white mb-8" style={{ textShadow: "0 4px 12px rgba(0,0,0,0.4)" }}>
            Why Dubai <span className="font-semibold">& Sri Lanka?</span>
          </h2>
          <p className="text-white/70 text-lg font-light max-w-3xl mx-auto leading-relaxed mb-8">
            Dubai offers tax-free returns, world-class infrastructure, and a thriving expat community. Sri Lanka presents emerging market growth, stunning coastal properties, and exceptional value for discerning investors seeking diversification.
          </p>
          <p className="text-white/60 text-base font-light max-w-3xl mx-auto leading-relaxed mb-12">
            Together, these markets create a balanced portfolio opportunity—combining stability with growth potential across the Indian Ocean region.
          </p>
          <a
            href="/about"
            className="inline-flex items-center gap-2 border border-emerald-500/50 hover:border-emerald-400 text-emerald-400 hover:text-emerald-300 px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-emerald-500/10 pointer-events-auto cursor-pointer"
          >
            Learn More About Our Markets
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <section className="min-h-[50vh] w-full flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl w-full text-center">
          <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>Start Your Journey</p>
          <h2 className="text-4xl md:text-6xl font-light text-white mb-6" style={{ textShadow: "0 4px 12px rgba(0,0,0,0.4)" }}>
            Ready to <span className="font-semibold">Invest?</span>
          </h2>
          <p className="text-white/60 text-lg font-light max-w-2xl mx-auto mb-12">
            Join our exclusive network of investors and gain access to curated property opportunities before they hit the market.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-5 rounded-full font-medium text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-emerald-600/25 mb-12 pointer-events-auto cursor-pointer"
          >
            Book Private Consultation
            <ArrowRight className="w-5 h-5" />
          </a>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-2xl font-semibold text-white" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>24hrs</div>
              <div className="text-white/50 text-sm">Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-white" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>Free</div>
              <div className="text-white/50 text-sm">Consultation</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-white" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>100%</div>
              <div className="text-white/50 text-sm">No Obligation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="min-h-[35vh] w-full flex items-center justify-center px-6 py-16">
        <div className="max-w-2xl w-full text-center">
          <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>Stay Updated</p>
          <h2 className="text-3xl md:text-5xl font-light text-white mb-6" style={{ textShadow: "0 4px 12px rgba(0,0,0,0.4)" }}>
            Get <span className="font-semibold">Exclusive Updates</span>
          </h2>
          <p className="text-white/60 text-lg font-light mb-8">
            Subscribe to receive the latest investment opportunities and market insights.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 justify-center pointer-events-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors w-full sm:w-80"
            />
            <button 
              type="submit"
              disabled={isSubscribing}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:scale-105 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubscribing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Subscribing...
                </>
              ) : (
                'Subscribe'
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Contact Section */}
      <section className="min-h-[60vh] w-full flex items-center justify-center px-6 py-20">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-16">
            <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">Let's Connect</p>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Get in <span className="font-semibold">Touch</span>
            </h2>
            <p className="text-white/60 text-lg font-light max-w-2xl mx-auto">
              Our team of experts is ready to guide you through your next property investment decision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Offices</h4>
                  <p className="text-white/60">Dubai, UAE & Colombo, Sri Lanka</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Phone</h4>
                  <p className="text-white/60">+971 4 123 4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Email</h4>
                  <p className="text-white/60">invest@sobhapro.com</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 pointer-events-auto">
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">First Name</label>
                    <input
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Last Name</label>
                    <input
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your investment goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-medium transition-all duration-300 hover:scale-[1.02] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Final section that ends the page */}
      <footer className="w-full bg-gradient-to-t from-black via-black/95 to-black/80 backdrop-blur-md border-t border-white/10 pt-16 pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            {/* Company Info */}
            <div className="md:col-span-1">
              <h4 className="text-xl font-semibold text-white mb-4" style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>SobhaPro</h4>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Premium cross-border property advisory bridging Sri Lanka and UAE.
              </p>
              {/* Social Icons */}
              <div className="flex gap-4 pointer-events-auto">
                <a href="https://www.linkedin.com/company/sobhapro/about/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-emerald-500/20 transition-colors cursor-pointer">
                  <Linkedin className="w-5 h-5 text-white/60 hover:text-emerald-400" />
                </a>
                <a href="https://www.instagram.com/sobhapro" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-emerald-500/20 transition-colors cursor-pointer">
                  <Instagram className="w-5 h-5 text-white/60 hover:text-emerald-400" />
                </a>
                <a href="https://www.tiktok.com/@sobhapro" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-emerald-500/20 transition-colors cursor-pointer">
                  <svg className="w-5 h-5 text-white/60 hover:text-emerald-400" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.7a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.13z"/></svg>
                </a>
              </div>
            </div>
            
            {/* Quick Links */}
            <div className="pointer-events-auto">
              <h4 className="text-lg font-medium text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                <li><a href="/properties" className="text-white/50 hover:text-emerald-400 transition-colors text-sm cursor-pointer">Properties</a></li>
                <li><a href="/services" className="text-white/50 hover:text-emerald-400 transition-colors text-sm cursor-pointer">Services</a></li>
                <li><a href="/about" className="text-white/50 hover:text-emerald-400 transition-colors text-sm cursor-pointer">About Us</a></li>
                <li><a href="/contact" className="text-white/50 hover:text-emerald-400 transition-colors text-sm cursor-pointer">Contact</a></li>
              </ul>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="text-lg font-medium text-white mb-4">Services</h4>
              <ul className="space-y-3 text-white/50 text-sm">
                <li>Investment Advisory</li>
                <li>Portfolio Management</li>
                <li>Cross-Border Consulting</li>
                <li>Property Valuations</li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="text-lg font-medium text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-white/50 text-sm">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  Dubai, UAE & Colombo, Sri Lanka
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  +971 4 123 4567
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-400" />
                  invest@sobhapro.com
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} SobhaPro. All rights reserved.
            </p>
            <div className="flex gap-6 text-white/40 text-sm pointer-events-auto">
              <a href="/privacy-policy" className="hover:text-white transition-colors cursor-pointer">Privacy Policy</a>
              <a href="/terms-of-service" className="hover:text-white transition-colors cursor-pointer">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </Scroll>
  );
}

// =============================================================================
// SCENE - Clean lighting
// =============================================================================
function Scene() {
  return (
    <>
      {/* Fog to fade building into darkness at the bottom */}
      <fog attach="fog" args={['#000000', 5, 20]} />
      
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 5]} intensity={2} castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={1} color="#aabbff" />

      <Building />
      <Environment preset="city" />
    </>
  );
}

// =============================================================================
// MAIN EXPORT
// =============================================================================
export function ScrollBuilding({ className }: { className?: string }) {
  return (
    <div 
      className={`${className} no-scrollbar`} 
      style={{ 
        background: "radial-gradient(circle at 50% 10%, #2c3e50 0%, #000000 80%)" 
      }}
    >
      <Canvas
        shadows
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        dpr={[1, 1.5]}
        style={{ width: "100%", height: "100%" }}
      >
        {/* Transparent background to show gradient */}

        <Suspense fallback={null}>
          <ScrollControls pages={6} damping={0.5} distance={1}>
            <Scene />
            <HtmlOverlay />
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/building.glb");
