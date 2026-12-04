import { Suspense, lazy } from 'react';
import { LoadingScreen } from '@/components/3d/LoadingScreen';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobileHero } from '@/components/3d/MobileHero';
import { MobileBuildingBackground } from '@/components/3d/MobileBuildingBackground';
import { SEOHead, structuredData } from '@/components/seo/SEOHead';

// Lazy load heavy 3D component for better code splitting
const ScrollBuilding = lazy(() => import('@/components/3d/ScrollBuilding').then(mod => ({ default: mod.ScrollBuilding })));

// Homepage SEO Configuration
const homeSEO = {
  title: 'SobhaPro - Sobha Properties Sri Lanka & Dubai | Cross-Border Property Advisory',
  description: 'Discover premium Sobha properties in Sri Lanka and Dubai UAE. Expert cross-border property advisory for luxury apartments, villas, and investment properties. Schedule your free consultation today.',
  keywords: 'Sobha properties Sri Lanka, Sobha apartments Dubai, Sobha villas Sri Lanka, Sobha developers Dubai, Sobha real estate Sri Lanka, Sobha luxury apartments Dubai, Sobha investment properties, buy Sobha property Dubai, Sobha Colombo residences, Dubai Sobha projects, cross-border property investment',
  canonicalUrl: 'https://sobhapro.com/',
};

export default function HomePage() {
  const isMobile = useIsMobile();

  // Structured data for homepage
  const pageStructuredData = [
    structuredData.organization(),
    structuredData.localBusiness('dubai'),
    structuredData.localBusiness('colombo'),
    structuredData.webpage(
      'SobhaPro - Cross-Border Property Advisory',
      homeSEO.description,
      'https://sobhapro.com/'
    ),
    structuredData.faq([
      {
        question: 'What Sobha properties are available in Dubai?',
        answer: 'SobhaPro offers exclusive access to Sobha apartments, villas, and penthouses across Dubai Marina, Palm Jumeirah, Business Bay, Downtown Dubai, JBR, and DIFC. Our portfolio includes off-plan and ready properties from Sobha developers.'
      },
      {
        question: 'Can I invest in Sobha properties in Sri Lanka?',
        answer: 'Yes, SobhaPro provides expert advisory for Sobha real estate investments in Sri Lanka, including properties in Colombo, Galle Face, and Kollupitiya. We guide international investors through the entire acquisition process.'
      },
      {
        question: 'What services does SobhaPro offer?',
        answer: 'SobhaPro offers property acquisition advisory, disposal guidance, leasing coordination, cross-border investment consulting, transaction management, and regulatory compliance support for investors in both Sri Lanka and UAE markets.'
      },
      {
        question: 'How do I schedule a property consultation?',
        answer: 'You can schedule a free, no-obligation consultation by visiting our Contact page, calling +94 77 393 8453, or sending a WhatsApp message. Our advisory team responds within 24 hours.'
      }
    ])
  ];

  // Mobile: Show optimized mobile 3D background + content overlay
  if (isMobile) {
    return (
      <div
        className="relative flex flex-col min-h-screen"
        style={{ background: "radial-gradient(circle at 50% 20%, #2a3b55 0%, #000000 80%)" }}
      >
        <SEOHead {...homeSEO} structuredData={pageStructuredData} />
        <MobileBuildingBackground />

        {/* Keep all interactive UI above the canvas */}
        <div className="relative z-10 flex flex-col flex-1">
          <Navbar />
          <MobileHero />
          {/* Footer at the end of mobile scroll */}
          <Footer />
        </div>
      </div>
    );
  }

  // Desktop: Full 3D experience with lazy loading
  // 600vh matches the 6 pages in ScrollControls (6 * 100vh = 600vh)
  return (
    <div 
      className="relative" 
      style={{ background: "radial-gradient(circle at 50% 20%, #2a3b55 0%, #000000 80%)" }}
    >
      <SEOHead {...homeSEO} structuredData={pageStructuredData} />
      
      {/* Fixed Navbar - Always on top */}
      <Navbar />
      
      {/* 3D Scroll Experience Container - exactly 600vh to match ScrollControls pages */}
      <div className="relative min-h-[600vh]">
        {/* Full-screen 3D Building with Loading Fallback */}
        <Suspense fallback={<LoadingScreen />}>
          <ScrollBuilding className="fixed inset-0 w-full h-full z-0" />
        </Suspense>
      </div>
      
      {/* Footer - positioned after the 3D experience ends */}
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
