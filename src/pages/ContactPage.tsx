import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { AnimatedSection, fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/components/ui/animated-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { ScrollAnimate, GlowCard } from "@/components/ui/scroll-animations";
import { MultiLayerParallax } from "@/components/ui/parallax-image";
import { supabase } from "@/integrations/supabase/client";
import { contactFormSchema } from "@/lib/validations";
import { SEOHead, structuredData } from "@/components/seo/SEOHead";
import { Mail, Phone, MessageCircle, Clock, Shield, CheckCircle, Send, ChevronDown, Loader2 } from "lucide-react";

// Import unique background images
import globalAdvisoryOffice from "@/assets/global-advisory-office.jpg";
import heroCrossborderSkyline from "@/assets/hero-crossborder-skyline.jpg";

// SEO Configuration
const contactSEO = {
  title: 'Contact SobhaPro | Sobha Property Consultation Dubai & Sri Lanka',
  description: 'Schedule a free Sobha property consultation. Contact our expert advisory team for investment guidance in Dubai Marina, Palm Jumeirah, and Sri Lanka. 24-hour response guaranteed.',
  keywords: 'contact Sobha property advisor, Sobha consultation Dubai, property investment Sri Lanka contact, Sobha real estate inquiry, schedule property viewing Dubai',
  canonicalUrl: 'https://sobhapro.com/contact',
};

const consultationProcess = [
  { icon: <Clock className="w-5 h-5" />, text: "Initial consultations focus on understanding your investment objectives" },
  { icon: <Shield className="w-5 h-5" />, text: "All discussions conducted with strict confidentiality" },
  { icon: <CheckCircle className="w-5 h-5" />, text: "Tailored advisory approach based on your needs" },
  { icon: <Send className="w-5 h-5" />, text: "No obligation for initial consultation" },
];

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    jurisdiction: "",
    message: "",
  });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const fgY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // Validate with Zod
    const result = contactFormSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await supabase.functions.invoke('submit-enquiry', {
        body: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || '',
          jurisdiction: formData.jurisdiction || '',
          message: formData.message,
        },
      });

      if (response.error) throw response.error;
      
      const data = response.data;
      if (!data?.success) {
        throw new Error(data?.error || 'Failed to submit enquiry');
      }

      toast({
        title: "Enquiry Submitted",
        description: "Thank you for your message. Our advisory team will respond within 24 hours.",
      });

      setFormData({ name: "", email: "", phone: "", jurisdiction: "", message: "" });
    } catch (error: unknown) {
      console.error('Error submitting enquiry:', error);
      const errorMessage = error instanceof Error ? error.message : 'Failed to submit enquiry. Please try again.';
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const { [field]: _, ...rest } = prev;
        return rest;
      });
    }
  };

  const pageStructuredData = [
    structuredData.organization(),
    structuredData.localBusiness('dubai'),
    structuredData.localBusiness('colombo'),
    structuredData.breadcrumb([
      { name: 'Home', url: 'https://sobhapro.com/' },
      { name: 'Contact', url: 'https://sobhapro.com/contact' }
    ])
  ];

  return (
    <Layout>
      <SEOHead {...contactSEO} structuredData={pageStructuredData} />
      <section 
        ref={heroRef}
        className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden"
      >
        <motion.div 
          className="absolute inset-0 -z-30"
          style={{ y: bgY, scale: bgScale }}
        >
          <img
            src={globalAdvisoryOffice}
            alt="Global advisory office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate/90 via-slate/75 to-slate/85" />
        </motion.div>

        <motion.div 
          className="container relative z-10 text-center text-primary-foreground py-20"
          style={{ y: fgY, opacity: heroOpacity }}
        >
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="flex justify-center mb-6">
              <div className="w-16 h-1 rounded-full bg-gold" />
            </motion.div>
            
            <motion.p
              variants={fadeInUp}
              className="text-sm md:text-base font-semibold tracking-widest uppercase text-gold mb-4"
            >
              Get In Touch
            </motion.p>
            
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            >
              Get In Touch
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto"
            >
              Whether you are planning to invest, buy, sell, or lease property in Sri Lanka or UAE, our team is here to guide you.
            </motion.p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-primary-foreground/60 uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-5 h-5 text-gold/70" />
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Form Section */}
      <AnimatedSection>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <ScrollAnimate variant="fadeLeft" className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Get In <span className="text-primary">Touch</span>
            </h2>
            
            <div className="space-y-4 mb-8">
              <GlowCard glowColor="primary">
                <motion.div
                  whileHover={{ y: -3 }}
                  className="bg-card p-5 rounded-xl border border-border/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 text-foreground font-semibold mb-2">
                    <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary-foreground" />
                    </div>
                    Email
                  </div>
                  <a href="mailto:surah.sobhapro@gmail.com" className="text-primary hover:underline font-medium">
                    surah.sobhapro@gmail.com
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">Response within 24 hours</p>
                </motion.div>
              </GlowCard>

              <GlowCard glowColor="gold">
                <motion.div
                  whileHover={{ y: -3 }}
                  className="bg-card p-5 rounded-xl border border-border/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 text-foreground font-semibold mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold to-copper flex items-center justify-center">
                      <Phone className="w-5 h-5 text-gold-foreground" />
                    </div>
                    Phone
                  </div>
                  <a href="tel:+94773938453" className="text-gold hover:underline font-medium">
                    +94 77 393 8453
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">Business hours: 9 AM - 6 PM IST</p>
                </motion.div>
              </GlowCard>

              <GlowCard glowColor="teal">
                <motion.div
                  whileHover={{ y: -3 }}
                  className="bg-card p-5 rounded-xl border border-border/50 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 text-foreground font-semibold mb-2">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal to-primary flex items-center justify-center">
                      <MessageCircle className="w-5 h-5 text-primary-foreground" />
                    </div>
                    WhatsApp
                  </div>
                  <a
                    href="https://wa.me/94773938453"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal hover:underline font-medium"
                  >
                    Message on WhatsApp
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">Quick response for consultations</p>
                </motion.div>
              </GlowCard>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-muted/50 p-6 rounded-xl border border-primary/10"
            >
              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Consultation Process
              </h4>
              <ul className="space-y-3">
                {consultationProcess.map((item, index) => (
                  <motion.li 
                    key={index} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-muted-foreground text-sm flex items-start gap-3"
                  >
                    <span className="text-primary shrink-0 mt-0.5">{item.icon}</span>
                    <span>{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </ScrollAnimate>

          {/* Contact Form */}
          <ScrollAnimate variant="fadeRight" className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Send Us a <span className="text-gold">Message</span>
            </h2>
            
            <form
              onSubmit={handleSubmit}
              className="bg-card p-8 rounded-2xl border border-border/50 shadow-card"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className={`border-primary/20 focus:border-primary transition-all duration-300 ${errors.name ? 'border-destructive' : ''}`}
                  />
                  {errors.name && <p className="text-destructive text-sm">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={`border-primary/20 focus:border-primary transition-all duration-300 ${errors.email ? 'border-destructive' : ''}`}
                  />
                  {errors.email && <p className="text-destructive text-sm">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+94 XX XXX XXXX"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className="border-primary/20 focus:border-primary transition-all duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jurisdiction">Jurisdictional Interest</Label>
                  <Select value={formData.jurisdiction} onValueChange={(value) => handleChange("jurisdiction", value)}>
                    <SelectTrigger className="border-primary/20 focus:border-primary">
                      <SelectValue placeholder="Select market" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Sri Lanka">Sri Lanka</SelectItem>
                      <SelectItem value="UAE">United Arab Emirates (UAE)</SelectItem>
                      <SelectItem value="Both">Both Markets</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2 mb-8">
                <Label htmlFor="message">Investment Objectives / Enquiry Details *</Label>
                <Textarea
                  id="message"
                  placeholder={`Please share:
• Your property investment objectives
• Jurisdictional interests (Sri Lanka/UAE)
• Investment timeline and decision stage
• Any specific questions

All information is treated with strict confidentiality.`}
                  rows={6}
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  className={`border-primary/20 focus:border-primary transition-all duration-300 ${errors.message ? 'border-destructive' : ''}`}
                />
                {errors.message && <p className="text-destructive text-sm">{errors.message}</p>}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold shadow-button hover:shadow-glow transition-all duration-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Submit Confidential Enquiry
                    <Send className="w-4 h-4" />
                  </span>
                )}
              </Button>

              <p className="text-center text-muted-foreground text-sm mt-4 flex items-center justify-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Protected by strict confidentiality. Your information will never be shared.
              </p>
            </form>
          </ScrollAnimate>
        </div>
      </AnimatedSection>

      {/* Location CTA */}
      <MultiLayerParallax
        backgroundImage={heroCrossborderSkyline}
        backgroundAlt="Cross-border skyline"
        className="py-20 md:py-28"
        overlay="gradient"
        overlayOpacity={0.9}
      >
        <div className="text-center relative z-10">
          <ScrollAnimate variant="fadeUp">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-1 rounded-full bg-gold" />
            </div>
          </ScrollAnimate>
          
          <ScrollAnimate variant="fadeUp" delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Operating Across <span className="text-gold">Two Jurisdictions</span>
            </h2>
          </ScrollAnimate>
          
          <ScrollAnimate variant="fadeUp" delay={0.2}>
            <p className="text-primary-foreground/85 text-lg mb-8 max-w-2xl mx-auto">
              Our advisory team serves investors in both Sri Lanka and the United Arab Emirates, providing localized expertise with cross-border coordination.
            </p>
          </ScrollAnimate>
          
          <ScrollAnimate variant="scale" delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <GlowCard glowColor="primary">
                <div className="glass px-8 py-4 rounded-xl border border-primary/30">
                  <div className="text-3xl mb-2">🇱🇰</div>
                  <div className="text-primary-foreground font-semibold">Sri Lanka</div>
                  <div className="text-primary-foreground/70 text-sm">Colombo Office</div>
                </div>
              </GlowCard>
              <GlowCard glowColor="gold">
                <div className="glass px-8 py-4 rounded-xl border border-gold/30">
                  <div className="text-3xl mb-2">🇦🇪</div>
                  <div className="text-primary-foreground font-semibold">UAE</div>
                  <div className="text-primary-foreground/70 text-sm">Dubai Office</div>
                </div>
              </GlowCard>
            </div>
          </ScrollAnimate>
        </div>
      </MultiLayerParallax>
    </Layout>
  );
}
