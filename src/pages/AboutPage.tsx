import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import {
  CinematicHero,
  ScrollRevealText,
  ProgressiveReveal,
  EditorialSection,
  SlowParallaxSection,
  StaggerContainer,
  StaggerItem,
  FadeInCTA
} from "@/components/ui/cinematic-scroll";
import { Target, Trophy, Gem, Star, Handshake, BarChart3, Globe, Scale, ArrowRight, CheckCircle } from "lucide-react";
import { SEOHead, structuredData } from "@/components/seo/SEOHead";

// Import images
import globalAdvisoryOffice from "@/assets/global-advisory-office.jpg";
import advisoryMeeting from "@/assets/advisory-meeting.jpg";

// SEO Configuration
const aboutSEO = {
  title: 'About SobhaPro | Sobha Property Experts Sri Lanka & Dubai UAE',
  description: 'Learn about SobhaPro - trusted Sobha property advisory specialists with expertise in Sri Lanka and Dubai UAE real estate. Our team provides professional cross-border investment guidance.',
  keywords: 'Sobha property experts, Sobha developers authorized, cross-border property advisory, Sri Lanka real estate experts, Dubai property consultants, Sobha investment specialists, property advisory team',
  canonicalUrl: 'https://sobhapro.com/about',
};

const coreValues = [
  { icon: Gem, title: "Integrity", description: "Complete transparency and honesty, building trust through ethical practices in every property transaction." },
  { icon: Star, title: "Excellence", description: "Striving for excellence in every property advisory engagement across Sri Lanka and UAE." },
  { icon: Handshake, title: "Client-First", description: "Your investment goals are our priority. Services tailored to your unique needs." },
  { icon: BarChart3, title: "Transparency", description: "Clear and transparent communication at every stage of your property journey." },
  { icon: Globe, title: "Cross-Border Expertise", description: "Specialized knowledge in Sri Lanka–UAE property investment corridors." },
  { icon: Scale, title: "Compliance-Focused", description: "Structured property advisory ensuring full regulatory adherence in both jurisdictions." }
];

const founder = {
  initials: "SH",
  name: "Surah Hasheem",
  qualifications: "CTA, ACCS, LLB (Hon), LLM (Hon), MBA (Ent.)",
  position: "Founder / CEO",
  description: "Extensive expertise in cross-border Sobha property investment advisory with comprehensive knowledge of regulatory frameworks. A qualified professional in taxation, accounting, law, and business strategy — bringing a multi-disciplinary approach to every investment decision."
};

const benefits = [
  { title: "Advisory-Only Model", description: "Professional advisory and structured decision-making, not sales-driven" },
  { title: "Cross-Border Sri Lanka–UAE Expertise", description: "Specialized in Sri Lanka and UAE property markets" },
  { title: "Finance, Tax & Compliance-Backed", description: "Strong financial, legal, and compliance background" },
  { title: "Transparent & Ethical", description: "Clear and transparent communication with ethical practices" },
  { title: "Long-Term Relationship Focus", description: "Confidential relationships built on integrity and trust" },
  { title: "End-to-End Support", description: "Comprehensive coordination from initial advisory to transaction completion" }
];

export default function AboutPage() {
  const pageStructuredData = [
    structuredData.organization(),
    structuredData.breadcrumb([
      { name: 'Home', url: 'https://sobhapro.com/' },
      { name: 'About', url: 'https://sobhapro.com/about' }
    ]),
    structuredData.webpage(
      'About SobhaPro - Sobha Property Advisory Experts',
      aboutSEO.description,
      'https://sobhapro.com/about'
    )
  ];

  return (
    <Layout>
      <SEOHead {...aboutSEO} structuredData={pageStructuredData} />
      
      {/* Hero Section */}
      <CinematicHero
        backgroundImage={globalAdvisoryOffice}
        backgroundAlt="SobhaPro global advisory office for Sobha property investments"
        className="min-h-[70vh]"
      >
        <div className="container text-center text-primary-foreground">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <span className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-gold/90">
                About Our Firm
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-[1.1]"
            >
              Trusted Property Advisory Firm
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg md:text-xl text-primary-foreground/85 max-w-2xl mx-auto"
            >
              Professional, transparent, and value-driven property advisory for investors navigating opportunities between Sri Lanka and UAE.
            </motion.p>
          </div>
        </div>
      </CinematicHero>

      {/* Who We Are */}
      <EditorialSection variant="light" className="py-16 md:py-36">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <ProgressiveReveal delay={0}>
              <div className="w-12 h-[2px] bg-primary mx-auto mb-8" />
            </ProgressiveReveal>

            <ScrollRevealText
              as="h2"
              className="text-3xl md:text-4xl font-bold text-foreground mb-8"
              delay={0.1}
            >
              Your Trusted Property Advisory Partner
            </ScrollRevealText>

            <ProgressiveReveal delay={0.2}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                SobhaPro (Pvt) Ltd is a <span className="text-foreground font-medium">newly established property and real estate advisory company</span> focused 
                on Sri Lanka and UAE property markets.
              </p>
            </ProgressiveReveal>

            <ProgressiveReveal delay={0.3}>
              <p className="text-muted-foreground leading-relaxed mb-8">
                The company was formed in response to the increasing demand for reliable, professional, and transparent property guidance, 
                especially for cross-border investors. While newly registered, the business is supported by professionals with extensive experience 
                in finance, tax, legal, and compliance services.
              </p>
            </ProgressiveReveal>

            <ProgressiveReveal delay={0.4}>
              <div className="p-6 rounded-xl bg-muted/50 border border-border/50">
                <p className="text-foreground italic">
                  "We act as a <span className="text-primary font-semibold">trusted advisory partner</span>, ensuring clients 
                  make informed decisions with clarity and confidence."
                </p>
              </div>
            </ProgressiveReveal>
          </div>
        </div>
      </EditorialSection>

      {/* Vision & Mission */}
      <SlowParallaxSection
        backgroundImage={advisoryMeeting}
        backgroundAlt="Professional Sobha property advisory meeting"
        overlayOpacity={0.9}
      >
        <div className="container">
          <ProgressiveReveal className="text-center mb-16">
            <div className="w-10 h-[2px] bg-gold mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              Vision & Mission
            </h2>
          </ProgressiveReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <ProgressiveReveal direction="left">
              <div className="p-8 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm h-full">
                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-5">
                  <Target className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-xl font-semibold text-primary-foreground mb-3">Our Vision</h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  To become a trusted cross-border property advisory brand recognised for integrity, 
                  professionalism, and excellence in Sri Lanka–UAE real estate markets.
                </p>
              </div>
            </ProgressiveReveal>

            <ProgressiveReveal direction="right">
              <div className="p-8 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm h-full">
                <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center mb-5">
                  <Trophy className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-xl font-semibold text-primary-foreground mb-3">Our Mission</h3>
                <p className="text-primary-foreground/80 leading-relaxed">
                  To provide professional, transparent, and value-driven property advisory services for clients investing in 
                  Sri Lanka and UAE, ensuring secure and well-informed real estate decisions.
                </p>
              </div>
            </ProgressiveReveal>
          </div>
        </div>
      </SlowParallaxSection>

      {/* Core Values */}
      <EditorialSection variant="muted" className="py-16 md:py-32">
        <div className="container">
          <ProgressiveReveal className="text-center mb-16">
            <div className="w-10 h-[2px] bg-teal mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Core Values
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              The principles that guide our Sobha property advisory practice.
            </p>
          </ProgressiveReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto" staggerDelay={0.1}>
            {coreValues.map((value, index) => (
              <StaggerItem key={index} className="h-full">
                <div className="h-full flex flex-col p-6 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-colors duration-500">
                  <div className="w-11 h-11 rounded-lg bg-primary/15 flex items-center justify-center mb-5">
                    <value.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-grow">{value.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </EditorialSection>

      {/* Team Section */}
      <EditorialSection variant="light" className="py-16 md:py-32">
        <div className="container">
          <ProgressiveReveal className="text-center mb-16">
            <div className="w-10 h-[2px] bg-copper mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Leadership
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Led by an experienced multi-disciplinary professional.
            </p>
          </ProgressiveReveal>

          <ProgressiveReveal className="max-w-2xl mx-auto">
            <div className="text-center p-10 md:p-14 rounded-2xl bg-card border border-border/50 shadow-sm">
              <div className="w-24 h-24 rounded-full bg-primary/15 flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl font-bold text-primary">{founder.initials}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{founder.name}</h3>
              <p className="text-primary font-semibold text-base mb-3">{founder.position}</p>
              <p className="text-sm text-muted-foreground font-medium tracking-wide mb-6">{founder.qualifications}</p>
              <div className="w-10 h-[1px] bg-border mx-auto mb-6" />
              <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto">{founder.description}</p>
            </div>
          </ProgressiveReveal>
        </div>
      </EditorialSection>

      {/* Why Choose Us */}
      <EditorialSection variant="muted" className="py-16 md:py-32">
        <div className="container">
          <ProgressiveReveal className="text-center mb-16">
            <div className="w-10 h-[2px] bg-gold mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Work With Us
            </h2>
          </ProgressiveReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto" staggerDelay={0.08}>
            {benefits.map((benefit, index) => (
              <StaggerItem key={index} className="h-full">
                <div className="h-full flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div className="flex flex-col flex-grow">
                    <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-grow">{benefit.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </EditorialSection>

      {/* CTA Section */}
      <EditorialSection variant="dark" className="py-16 md:py-36">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <FadeInCTA>
              <div className="w-12 h-[2px] bg-gold mx-auto mb-10" />
              
              <h2 className="text-3xl md:text-4xl font-bold text-slate-foreground mb-6">
                Ready to Invest in Sobha Properties?
              </h2>
              
              <p className="text-slate-foreground/80 text-lg leading-relaxed mb-10">
                Schedule a confidential consultation to discuss your cross-border Sobha property investment objectives.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gold text-gold-foreground hover:bg-gold/90 font-semibold px-10"
                >
                  <Link to="/contact" className="flex items-center gap-2">
                    Schedule Consultation
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-slate-foreground/30 text-slate-foreground hover:bg-slate-foreground/10"
                >
                  <Link to="/services">View Our Services</Link>
                </Button>
              </div>
            </FadeInCTA>
          </div>
        </div>
      </EditorialSection>
    </Layout>
  );
}
