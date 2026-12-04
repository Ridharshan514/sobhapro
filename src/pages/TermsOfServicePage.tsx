import { Layout } from '@/components/layout/Layout';
import { motion } from 'framer-motion';

export default function TermsOfServicePage() {
  return (
    <Layout>
      <div className="container py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <div className="w-16 h-1 rounded-full bg-gold mb-6" />
          <h1 className="text-4xl font-bold text-foreground mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-muted-foreground text-lg mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using SobhaPro's website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not access our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">2. Services Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                SobhaPro provides cross-border property advisory services connecting investors with real estate opportunities in Sri Lanka and the United Arab Emirates. Our services include investment advisory, portfolio management, and cross-border consulting.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">3. Advisory Nature</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong className="text-foreground">Important:</strong> Our services are advisory in nature. We provide information, analysis, and recommendations, but:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>We do not guarantee investment returns or property appreciation</li>
                <li>All investment decisions are made at your own risk</li>
                <li>Past performance does not indicate future results</li>
                <li>We recommend seeking independent legal and financial advice before making investment decisions</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">4. User Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">You agree to:</p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide accurate and complete information when submitting enquiries</li>
                <li>Conduct your own due diligence before making investment decisions</li>
                <li>Comply with all applicable laws in your jurisdiction</li>
                <li>Not use our services for any unlawful purpose</li>
                <li>Not attempt to gain unauthorized access to our systems</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">5. Property Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                Property listings and information on our website are provided for informational purposes. While we strive for accuracy, we do not warrant that all information is complete, current, or error-free. Property availability, pricing, and specifications are subject to change without notice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">6. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All content on our website, including text, graphics, logos, and images, is the property of SobhaPro or our licensors and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">7. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                To the fullest extent permitted by law, SobhaPro shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. Our total liability shall not exceed the fees paid by you for our services in the preceding twelve months.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">8. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws applicable in the jurisdiction where services are rendered (either Sri Lanka or UAE, as applicable). Any disputes shall be resolved through good-faith negotiation or, failing that, through arbitration.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">9. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to our website. Your continued use of our services constitutes acceptance of the modified terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">10. Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these Terms, please contact us at:
              </p>
              <p className="text-muted-foreground mt-4">
                <strong className="text-foreground">Email:</strong> legal@sobhapro.com<br />
                <strong className="text-foreground">Phone:</strong> +91 987 654 3210
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
