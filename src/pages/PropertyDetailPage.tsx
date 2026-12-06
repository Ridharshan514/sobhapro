import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { 
  ArrowLeft, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Share2,
  MessageCircle,
  Phone,
  Mail,
  Check,
  Loader2
} from 'lucide-react';
import type { Database } from '@/integrations/supabase/types';
import { SEOHead, structuredData } from '@/components/seo/SEOHead';

type Property = Database['public']['Tables']['properties']['Row'];

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [relatedProperties, setRelatedProperties] = useState<Property[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    async function fetchProperty() {
      if (!id) return;
      
      setIsLoading(true);
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error('Error fetching property:', error);
      } else {
        setProperty(data);
        
        // Fetch related properties (same location or type)
        const { data: related } = await supabase
          .from('properties')
          .select('*')
          .neq('id', id)
          .or(`location.eq.${data.location},property_type.eq.${data.property_type}`)
          .limit(3);
        
        if (related) setRelatedProperties(related);
      }
      setIsLoading(false);
    }

    fetchProperty();
  }, [id]);

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `AED ${(price / 1000000).toFixed(1)}M`;
    }
    return `AED ${(price / 1000).toFixed(0)}K`;
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        text: `Check out this property: ${property?.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hi, I'm interested in this property: ${property?.title} - ${window.location.href}`);
    window.open(`https://wa.me/94773938453?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-gold" />
        </div>
      </Layout>
    );
  }

  if (!property) {
    return (
      <Layout>
        <div className="min-h-screen flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Property Not Found</h1>
          <p className="text-muted-foreground mb-6">The property you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/properties">Back to Properties</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEOHead
        title={`${property.title} | SobhaPro`}
        description={property.description || `${property.title} - Premium ${property.property_type} in ${property.location}. Contact SobhaPro for details.`}
        keywords={`${property.title}, ${property.location} property, ${property.property_type} for sale, Sobha ${property.location}`}
        canonicalUrl={`https://sobhapro.com/property/${property.id}`}
        ogImage={property.image_url || undefined}
        structuredData={[
          structuredData.realEstateListing({
            id: property.id,
            title: property.title,
            description: property.description || undefined,
            price: Number(property.price),
            location: property.location,
            propertyType: property.property_type,
            bedrooms: property.bedrooms || undefined,
            bathrooms: property.bathrooms || undefined,
            sqft: property.sqft || undefined,
            imageUrl: property.image_url || undefined,
            amenities: property.amenities || undefined,
          }),
          structuredData.breadcrumb([
            { name: 'Home', url: 'https://sobhapro.com/' },
            { name: 'Properties', url: 'https://sobhapro.com/properties' },
            { name: property.title, url: `https://sobhapro.com/property/${property.id}` },
          ]),
        ]}
      />
      {/* Back Button */}
      <div className="container pt-24 pb-4">
        <Link 
          to="/properties" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Properties
        </Link>
      </div>

      {/* Hero Image Gallery */}
      <section className="relative">
        {/* Main Image */}
        <div className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] bg-black/90">
          {(() => {
            const allImages = property.images && property.images.length > 0 
              ? property.images 
              : property.image_url 
                ? [property.image_url]
                : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80'];
            
            return (
              <>
                <img
                  src={allImages[selectedImageIndex] || allImages[0]}
                  alt={`${property.title} - Image ${selectedImageIndex + 1}`}
                  className="w-full h-full object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
                
                {/* Badges */}
                <div className="absolute top-6 left-6 flex gap-2">
                  {property.is_exclusive && (
                    <span className="px-3 py-1 bg-gold text-gold-foreground rounded-full text-xs font-semibold uppercase">
                      Exclusive
                    </span>
                  )}
                  {property.is_new && (
                    <span className="px-3 py-1 bg-emerald-500 text-white rounded-full text-xs font-semibold uppercase">
                      New
                    </span>
                  )}
                </div>

                {/* Share Button */}
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleShare}
                  className="absolute top-6 right-6 bg-background/80 backdrop-blur-sm"
                >
                  <Share2 className="w-4 h-4" />
                </Button>

                {/* Image Counter */}
                {allImages.length > 1 && (
                  <div className="absolute bottom-6 right-6 px-3 py-1 bg-black/60 text-white text-sm rounded-full">
                    {selectedImageIndex + 1} / {allImages.length}
                  </div>
                )}
              </>
            );
          })()}
        </div>

        {/* Thumbnail Gallery */}
        {(() => {
          const allImages = property.images && property.images.length > 0 
            ? property.images 
            : property.image_url 
              ? [property.image_url]
              : [];
          
          if (allImages.length <= 1) return null;
          
          return (
            <div className="container py-4">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {allImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index 
                        ? 'border-gold ring-2 ring-gold/30' 
                        : 'border-transparent hover:border-border'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${property.title} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          );
        })()}
      </section>

      {/* Content */}
      <section className="container py-8 md:py-12">
        <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <MapPin className="w-4 h-4 text-gold" />
                <span>{property.location}</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {property.title}
              </h1>

              <p className="text-3xl font-bold text-gold mb-8">
                {formatPrice(Number(property.price))}
              </p>

              {/* Specs */}
              <div className="flex flex-wrap gap-6 p-6 bg-card rounded-xl border border-border mb-8">
                {property.bedrooms && property.bedrooms > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                      <Bed className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{property.bedrooms}</p>
                      <p className="text-sm text-muted-foreground">Bedrooms</p>
                    </div>
                  </div>
                )}
                {property.bathrooms && property.bathrooms > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                      <Bath className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{property.bathrooms}</p>
                      <p className="text-sm text-muted-foreground">Bathrooms</p>
                    </div>
                  </div>
                )}
                {property.sqft && property.sqft > 0 && (
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center">
                      <Square className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{property.sqft.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">Sq Ft</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Description */}
              {property.description && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-foreground mb-4">About This Property</h2>
                  <p className="text-muted-foreground leading-relaxed">{property.description}</p>
                </div>
              )}

              {/* Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-2 p-3 bg-card rounded-lg border border-border">
                        <Check className="w-4 h-4 text-gold" />
                        <span className="text-sm text-foreground">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar - Contact */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="sticky top-24 p-6 bg-card rounded-xl border border-border"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">Interested in this property?</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Contact our advisory team for a private viewing or investment consultation.
              </p>

              <div className="space-y-3">
                <Button 
                  onClick={handleWhatsApp}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Enquiry
                </Button>
                
                <Button variant="outline" asChild className="w-full">
                  <a href="tel:+94773938453">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </a>
                </Button>

                <Button variant="outline" asChild className="w-full">
                  <a href={`mailto:surah.sobhapro@gmail.com?subject=${encodeURIComponent(`Enquiry: ${property.title}`)}&body=${encodeURIComponent(`Hi, I'm interested in the property: ${property.title} (${property.location})\n\nPlease share more details.\n\nThank you.`)}`}>
                    <Mail className="w-4 h-4 mr-2" />
                    Email Enquiry
                  </a>
                </Button>
              </div>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Response within 24 hours • No obligation
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Properties */}
      {relatedProperties.length > 0 && (
        <section className="container py-12 border-t border-border">
          <h2 className="text-2xl font-bold text-foreground mb-8">Similar Properties</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedProperties.map((relProp) => (
              <Link 
                key={relProp.id} 
                to={`/property/${relProp.id}`}
                className="group block"
              >
                <div className="rounded-xl overflow-hidden bg-card border border-border hover:border-gold/30 transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={relProp.image_url || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'}
                      alt={relProp.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground group-hover:text-gold transition-colors line-clamp-1">
                      {relProp.title}
                    </h3>
                    <p className="text-gold font-bold">{formatPrice(Number(relProp.price))}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </Layout>
  );
}
