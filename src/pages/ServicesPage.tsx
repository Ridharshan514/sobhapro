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
import { Home, Wallet, Key, TrendingUp, FileSearch, Scale, ArrowRight, CheckCircle } from "lucide-react";
import { SEOHead, structuredData } from "@/components/seo/SEOHead";

// Import images
import servicesHeroConsultation from "@/assets/services-hero-consultation.jpg";
import globalAdvisoryOffice from "@/assets/global-advisory-office.jpg";

// SEO Configuration
const servicesSEO = {
  title: 'Sobha Property Advisory Services | Investment Guidance Dubai & Sri Lanka',
  description: 'Expert Sobha property advisory services including acquisition guidance, investment consulting, and cross-border transaction support for Dubai and Sri Lanka. Professional compliance and regulatory advisory.',
  keywords: 'Sobha property advisory, Sobha investment consulting, property acquisition Dubai, Sobha real estate services, cross-border property investment, Dubai property guidance, Sri Lanka property advisory, Sobha compliance services',
  canonicalUrl: 'https://sobhapro.com/services',
};

const services = [
  {
    icon: Home,
    title: "Property Buying & Selling Advisory",
    description: "Professional guidance for buying and selling residential and commercial properties in Sri Lanka and UAE. Due diligence, documentation coordination, and structured advisory."
  },
  {
    icon: Wallet,
    title: "Leasing & Rental Advisory",
    description: "Comprehensive property leasing advisory including tenant evaluation, lease structuring, and ongoing rental management coordination for your investment properties."
  },
  {
    icon: Key,
    title: "Sri Lanka Property Services",
    description: "Residential and commercial property advisory in Sri Lanka. Property buying and selling coordination, leasing advisory, and due diligence support."
  },
  {
    icon: TrendingUp,
    title: "UAE Property Services",
    description: "Advisory for UAE (Dubai and other Emirates) property investments. Support for Sri Lankans and expatriates investing in UAE property with developer coordination."
  },
  {
    icon: FileSearch,
    title: "Investor Support & Coordination",
    description: "End-to-end transaction coordination, liaison with lawyers, banks, and professionals. Compliance-focused, transparent, and client-centric service."
  },
  {
    icon: Scale,
    title: "Cross-Border Investment Guidance",
    description: "Guidance on cross-border investment considerations between Sri Lanka and UAE, including regulatory compliance, tax implications, and ownership structures."
  }
];

const processSteps = [
  { step: "01", title: "Initial Consultation", description: "Understanding your investment objectives, risk tolerance, and timeline" },
  { step: "02", title: "Market Analysis", description: "Comprehensive research on suitable properties across both jurisdictions" },
  { step: "03", title: "Due Diligence", description: "Thorough verification of legal, financial, and regulatory aspects" },
  { step: "04", title: "Execution Support", description: "Coordinated transaction management with all stakeholders" }
];

const benefits = [
  "Cross-border Sri Lanka–UAE property expertise",
  "Finance, tax, and compliance-backed advice",
  "Clear and transparent communication",
  "Ethical, client-first approach",
  "Long-term relationship focus over transactional gains"
];

export default function ServicesPage() {
  const pageStructuredData = [
    structuredData.organization(),
    structuredData.breadcrumb([
      { name: 'Home', url: 'https://sobhapro.com/' },
      { name: 'Services', url: 'https://sobhapro.com/services' }
    ]),
    structuredData.service(
      'Sobha Property Advisory Services',
      'Comprehensive cross-border Sobha property investment advisory including acquisition, disposal, leasing, and compliance services for Dubai and Sri Lanka markets.'
    ),
    ...services.map(service => structuredData.service(service.title, service.description))
  ];

  return (
    <Layout>
      <SEOHead {...servicesSEO} structuredData={pageStructuredData} />
      
      {/* Hero Section */}
      <CinematicHero
        backgroundImage={servicesHeroConsultation}
        backgroundAlt="Professional Sobha property advisory consultation session"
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
                Property Advisory Services
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-[1.1]"
            >
              Our Services
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg md:text-xl text-primary-foreground/85 max-w-2xl mx-auto"
            >
              Professional guidance for buying, selling, leasing, and investing in residential and commercial properties in Sri Lanka and UAE.
            </motion.p>
          </div>
        </div>
      </CinematicHero>

      {/* Intro Section */}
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
              Advisory, not brokerage.
            </ScrollRevealText>

            <ProgressiveReveal delay={0.2}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our service model is <span className="text-foreground font-medium">advisory-focused, not transaction-driven</span>. 
                We provide structured property investment guidance informed by research, regulatory expertise, and cross-border market knowledge.
              </p>
            </ProgressiveReveal>

            <ProgressiveReveal delay={0.3}>
              <p className="text-muted-foreground leading-relaxed">
                From property acquisition and disposal advisory to leasing coordination and compliance guidance, 
                we offer comprehensive support across the property investment lifecycle in Sri Lanka and UAE.
              </p>
            </ProgressiveReveal>
          </div>
        </div>
      </EditorialSection>

      {/* Services Grid */}
      <EditorialSection variant="muted" className="py-16 md:py-32">
        <div className="container">
          <ProgressiveReveal className="text-center mb-16">
            <div className="w-10 h-[2px] bg-copper mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Advisory Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Comprehensive cross-border property investment guidance.
            </p>
          </ProgressiveReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {services.map((service, index) => (
              <StaggerItem key={index}>
                <div className="h-full p-8 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-all duration-500 hover:shadow-lg">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </EditorialSection>

      {/* Process Section */}
      <SlowParallaxSection
        backgroundImage={globalAdvisoryOffice}
        backgroundAlt="Professional Sobha property advisory environment"
        overlayOpacity={0.9}
      >
        <div className="container">
          <ProgressiveReveal className="text-center mb-16">
            <div className="w-10 h-[2px] bg-gold mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Our Investment Process
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
              A structured approach to property investment guidance.
            </p>
          </ProgressiveReveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.15}>
            {processSteps.map((item, index) => (
              <StaggerItem key={index}>
                <div className="p-6 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm">
                  <div className="text-4xl font-bold text-gold/50 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-primary-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-primary-foreground/70 text-sm">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </SlowParallaxSection>

      {/* Benefits Section */}
      <EditorialSection variant="light" className="py-16 md:py-36">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
            <ProgressiveReveal direction="left">
              <div className="w-10 h-[2px] bg-teal mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why Work With Us
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Unlike traditional brokers, we focus on professional advisory and structured decision-making 
                across both Sri Lanka and UAE markets.
              </p>

              <ul className="space-y-4">
                {benefits.map((item, index) => (
                  <ProgressiveReveal key={index} delay={0.1 * index}>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  </ProgressiveReveal>
                ))}
              </ul>
            </ProgressiveReveal>

            <ProgressiveReveal direction="right">
              <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-lg">
                <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                  <Scale className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Trusted Advisory Partner
                </h3>
                <p className="text-muted-foreground mb-6">
                  We act as a trusted advisory partner, ensuring clients make informed decisions 
                  with clarity and confidence at every step.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-primary">2</div>
                    <div className="text-sm text-muted-foreground">Markets Covered</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-gold">End-to-End</div>
                    <div className="text-sm text-muted-foreground">Support</div>
                  </div>
                </div>
              </div>
            </ProgressiveReveal>
          </div>
        </div>
      </EditorialSection>

      {/* CTA Section */}
      <EditorialSection variant="dark" className="py-16 md:py-36">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <FadeInCTA>
              <div className="w-12 h-[2px] bg-gold mx-auto mb-10" />
              
              <h2 className="text-3xl md:text-4xl font-bold text-slate-foreground mb-6">
                Request Property Advisory Consultation
              </h2>
              
              <p className="text-slate-foreground/80 text-lg leading-relaxed mb-10">
                Schedule a confidential consultation to discuss your property investment objectives in Sri Lanka or UAE.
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
                  <a href="mailto:surah.sobhapro@gmail.com">Email Advisory Team</a>
                </Button>
              </div>
            </FadeInCTA>
          </div>
        </div>
      </EditorialSection>
    </Layout>
  );
}
