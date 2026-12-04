import { useState, memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, ChevronDown, TrendingUp, BarChart3, Globe, CheckCircle, Mail, Phone, MapPin, Building2, Briefcase, PiggyBank, Shield, Linkedin, Instagram, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { homepageContactSchema, newsletterSchema } from "@/lib/validations";

export function MobileHero() {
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
    { value: "Sri Lanka & UAE", label: "Markets" },
    { value: "Advisory-Led", label: "Approach" },
    { value: "Client-First", label: "Focus" },
    { value: "Finance & Legal", label: "Foundation" },
  ];

  const services = [
    {
      icon: TrendingUp,
      title: "Property Advisory",
      description: "Professional guidance for buying, selling, leasing, and investing in residential and commercial properties.",
      features: ["Buying & Selling", "Leasing Advisory", "Due Diligence"]
    },
    {
      icon: BarChart3,
      title: "Cross-Border Investment",
      description: "Navigate Sri Lanka–UAE property investment with finance, tax, and compliance-backed advice.",
      features: ["Regulatory Guidance", "Tax Advisory", "Compliance Support"]
    },
    {
      icon: Globe,
      title: "Investor Coordination",
      description: "End-to-end transaction coordination with lawyers, banks, and property professionals.",
      features: ["Transaction Management", "Professional Liaison", "Confidential Service"]
    }
  ];

  return (
    <div className="min-h-[600vh] overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* 3D building renders behind this component (see HomePage). Keep only overlays here. */}
        <div className="absolute inset-0 -z-10">
          {/* Lighter overlay so the building stays clearly visible */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/55" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 20%, rgba(42, 59, 85, 0.25) 0%, transparent 62%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="max-w-2xl pt-20">
          {/* Company Name - Prominent Display */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight drop-shadow-2xl"
            style={{ textShadow: '0 4px 20px rgba(0,0,0,0.5)' }}
          >
            Sobhapro
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-full text-sm font-medium tracking-wider mb-8"
          >
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            TRUSTED PROPERTY ADVISORY
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-4xl md:text-5xl font-light text-white mb-6 tracking-tight leading-tight"
          >
            Trusted Property Advisory<br />
            <span className="font-semibold">Between Sri Lanka & UAE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-lg text-white/80 mb-10 leading-relaxed"
          >
            Professional, transparent, and value-driven property solutions for local and international investors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/properties"
              className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-lg shadow-emerald-600/25"
            >
              Explore Properties
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/40 hover:border-white/70 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 hover:bg-white/10"
            >
              <Calendar className="w-5 h-5" />
              Talk to an Advisor
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/60"
        >
          <span className="text-xs tracking-[0.3em] uppercase">Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* Expertise Section */}
      <section className="w-full px-4 py-16 min-h-[70vh]">
        <div className="w-full max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">What We Do</p>
            <h2 className="text-3xl font-light text-white mb-6">
              Our <span className="font-semibold">Services</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {[
              { icon: Building2, title: "Residential & Commercial", desc: "Buying, selling, long-term rentals, and short-term rentals for residential and commercial properties." },
              { icon: Shield, title: "Tax Advisory & Consulting", desc: "Expert guidance on UAE's 100% tax-free environment with finance, tax, and legal compliance support." },
              { icon: PiggyBank, title: "Investment", desc: "High-yield opportunities with strategic portfolio guidance across Sri Lanka and UAE markets." }
            ].map((item, index) => (
              <div 
                key={index} 
                className="p-6 rounded-2xl text-center bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full px-6 py-16 min-h-[60vh]">
        <div className="max-w-6xl w-full mx-auto">
          <div className="text-center mb-12">
            <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">Your Cross-Border Partner</p>
            <h2 className="text-3xl font-light text-white mb-6">
              About <span className="font-semibold">SobhaPro</span>
            </h2>
            <p className="text-white/60 text-base font-light leading-relaxed">
              At SobhaPro (Pvt) Ltd, we specialise in property advisory and coordination services connecting Sri Lanka and UAE. We provide structured guidance backed by strong financial, legal, and compliance expertise.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="text-2xl font-semibold text-emerald-400 mb-1">{stat.value}</div>
                <div className="text-white/60 text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full px-6 py-16 min-h-[70vh]">
        <div className="max-w-6xl w-full mx-auto">
          <div className="text-center mb-12">
            <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">Our Services</p>
            <h2 className="text-3xl font-light text-white mb-6">
              Tailored <span className="font-semibold">Solutions</span>
            </h2>
            <p className="text-white/60 text-base font-light">
              Comprehensive property advisory services designed for sophisticated investors.
            </p>
          </div>

          {/* Services Grid */}
          <div className="space-y-6">
            {services.map((service, index) => (
              <div key={index} className="p-6 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-white/60 mb-4 text-sm leading-relaxed">{service.description}</p>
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
      <section className="w-full px-6 py-16 min-h-[50vh]">
        <div className="max-w-4xl w-full mx-auto text-center">
          <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">Why Choose Us</p>
          <h2 className="text-3xl font-light text-white mb-6">
            Why <span className="font-semibold">Work With Us?</span>
          </h2>
          <p className="text-white/70 text-base font-light leading-relaxed mb-6">
            Unlike traditional brokers, we focus on professional advisory and structured decision-making.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 border border-emerald-500/50 hover:border-emerald-400 text-emerald-400 hover:text-emerald-300 px-6 py-3 rounded-full font-medium transition-all duration-300 hover:bg-emerald-500/10"
          >
            Learn More
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-6 py-16 min-h-[50vh]">
        <div className="max-w-4xl w-full mx-auto text-center">
          <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">Get Started</p>
          <h2 className="text-3xl font-light text-white mb-6">
            Book a <span className="font-semibold">Consultation Today</span>
          </h2>
          <p className="text-white/60 text-base font-light mb-8">
            Whether you are planning to invest, buy, sell, or lease property in Sri Lanka or UAE, our team is here to guide you.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 shadow-lg shadow-emerald-600/25 mb-8"
          >
            Book Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
            <div className="text-center">
              <div className="text-xl font-semibold text-white">24hrs</div>
              <div className="text-white/50 text-xs">Response</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-white">Free</div>
              <div className="text-white/50 text-xs">Consultation</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-white">100%</div>
              <div className="text-white/50 text-xs">No Obligation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="w-full px-6 py-16 min-h-[40vh]">
        <div className="max-w-2xl w-full mx-auto text-center">
          <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">Stay Updated</p>
          <h2 className="text-2xl font-light text-white mb-4">
            Get <span className="font-semibold">Exclusive Updates</span>
          </h2>
          <p className="text-white/60 text-sm font-light mb-6">
            Subscribe to receive the latest investment opportunities and market insights.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors w-full"
            />
            <button 
              type="submit"
              disabled={isSubscribing}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
      <section className="w-full px-6 py-16 min-h-[70vh]">
        <div className="max-w-6xl w-full mx-auto">
          <div className="text-center mb-12">
            <p className="text-emerald-400 uppercase tracking-widest text-sm mb-4">Let's Connect</p>
            <h2 className="text-3xl font-light text-white mb-4">
              Get in <span className="font-semibold">Touch</span>
            </h2>
            <p className="text-white/60 text-sm font-light">
              Our team is ready to guide you through your next property investment decision.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Offices</h4>
                <p className="text-white/60 text-sm">Dubai, UAE & Colombo, Sri Lanka</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Phone</h4>
                <p className="text-white/60 text-sm">+94 77 393 8453</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Email</h4>
                <p className="text-white/60 text-sm break-all">surah.sobhapro@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">First Name</label>
                  <input
                    type="text"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Last Name</label>
                  <input
                    type="text"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors text-sm"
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
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors text-sm"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your investment goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
      </section>

    </div>
  );
}

// MobileHero is already exported as a named function
