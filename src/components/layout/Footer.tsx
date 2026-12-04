import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, MessageCircle, Linkedin, Instagram, Facebook } from "lucide-react";
import dubaiMarinaTwilight from "@/assets/dubai-marina-twilight.jpg";
import sobhaproLogo from "@/assets/sobhapro-logo.png";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/properties", label: "Properties" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
];

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [30, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.5, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 -z-10"
        style={{ y: bgY }}
      >
        <img
          src={dubaiMarinaTwilight}
          alt="Dubai Marina at twilight"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-footer via-footer/95 to-footer/80" />
      </motion.div>

      <motion.div 
        className="container py-12 relative z-10 text-footer-foreground"
        style={{ opacity }}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <img src={sobhaproLogo} alt="SobhaPro" className="h-16 w-auto mb-2" />
            <p className="text-footer-muted text-sm leading-relaxed mb-4">
              Professional property investment guidance for investors operating between Sri Lanka and UAE. Structured. Compliant. Trusted.
            </p>
            <div className="flex gap-3">
              <a href="https://www.linkedin.com/company/sobhapro/about/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Linkedin size={16} className="text-footer-foreground/60 hover:text-primary" />
              </a>
              <a href="https://www.instagram.com/sobhapro" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Instagram size={16} className="text-footer-foreground/60 hover:text-primary" />
              </a>
              <a href="https://www.facebook.com/sobhapro" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Facebook size={16} className="text-footer-foreground/60 hover:text-primary" />
              </a>
              <a href="https://www.tiktok.com/@sobhapro" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <svg className="w-4 h-4 text-footer-foreground/60 hover:text-primary" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.7a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.13z"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Quick Links and Contact - side by side on mobile */}
          <div className="grid grid-cols-2 md:contents gap-6">
            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold text-primary mb-4">Quick Links</h3>
              <div className="flex flex-col gap-2">
                {quickLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
                    viewport={{ once: true }}
                  >
                    <Link
                      to={link.href}
                      className="text-footer-foreground/80 hover:text-primary transition-colors text-sm inline-block hover:translate-x-1 duration-200"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-semibold text-primary mb-4">Contact</h3>
              <div className="flex flex-col gap-3">
                <motion.a
                  href="mailto:surah.sobhapro@gmail.com"
                  className="flex items-center gap-2 text-footer-foreground/80 hover:text-primary transition-colors text-xs sm:text-sm group break-all"
                  whileHover={{ x: 3 }}
                >
                  <Mail size={16} className="group-hover:scale-110 transition-transform" />
                  surah.sobhapro@gmail.com
                </motion.a>
                <motion.a
                  href="tel:+94773938453"
                  className="flex items-center gap-2 text-footer-foreground/80 hover:text-primary transition-colors text-sm group"
                  whileHover={{ x: 3 }}
                >
                  <Phone size={16} className="group-hover:scale-110 transition-transform" />
                  +94 77 393 8453
                </motion.a>
                <motion.a
                  href="https://wa.me/94773938453"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-footer-foreground/80 hover:text-primary transition-colors text-sm group"
                  whileHover={{ x: 3 }}
                >
                  <MessageCircle size={16} className="group-hover:scale-110 transition-transform" />
                  WhatsApp
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="border-t border-footer-muted/30 pt-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-footer-muted text-sm">
              © {new Date().getFullYear()} SobhaPro. All rights reserved.
            </p>
            <div className="flex gap-4">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-footer-muted text-sm hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
