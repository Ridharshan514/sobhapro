import { useState, useRef, useEffect } from "react";
import { PropertyGridSkeleton } from "@/components/ui/property-skeleton";
import { motion, useScroll, useTransform } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { SEOHead, structuredData } from "@/components/seo/SEOHead";
import { 
  Search, 
  ChevronDown, 
  ArrowRight, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  SlidersHorizontal,
  X,
  Waves,
  Dumbbell,
  Car,
  Sparkles,
  Eye,
  Loader2
} from "lucide-react";
import { Link } from "react-router-dom";
import type { Database } from "@/integrations/supabase/types";

type Property = Database['public']['Tables']['properties']['Row'];

// SEO Configuration
const propertiesSEO = {
  title: 'Sobha Properties for Sale | Dubai Marina, Palm Jumeirah & Sri Lanka',
  description: 'Explore exclusive Sobha apartments, villas, and penthouses for sale in Dubai Marina, Palm Jumeirah, Business Bay, Downtown Dubai, and Colombo Sri Lanka. Premium investment properties with expert advisory.',
  keywords: 'Sobha properties for sale Sri Lanka, Sobha luxury villas Colombo, invest Sobha Dubai properties, Sobha beachfront apartments, Sobha off-plan projects Dubai, Sobha property prices, Sobha payment plans Dubai, Sobha ready properties, Dubai Marina apartments, Palm Jumeirah villas',
  canonicalUrl: 'https://sobhapro.com/properties',
};

const locations = [
  "All Locations",
  "Dubai Marina",
  "Palm Jumeirah",
  "Business Bay",
  "Downtown Dubai",
  "Colombo",
  "Galle",
  "JBR",
  "DIFC",
];

const propertyTypes = ["Apartment", "Villa", "Penthouse", "Commercial", "Townhouse"];

const amenitiesList = [
  { id: "Pool", label: "Pool", icon: Waves },
  { id: "Gym", label: "Gym", icon: Dumbbell },
  { id: "Sea View", label: "Sea View", icon: Eye },
  { id: "Parking", label: "Parking", icon: Car },
  { id: "Concierge", label: "Concierge", icon: Sparkles },
];

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [propertyType, setPropertyType] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 10000000]);
  const [beds, setBeds] = useState<number | null>(null);
  const [baths, setBaths] = useState<number | null>(null);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // Fetch properties from database
  useEffect(() => {
    async function fetchProperties() {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching properties:', error);
      } else {
        setProperties(data || []);
      }
      setIsLoading(false);
    }

    fetchProperties();
  }, []);

  const togglePropertyType = (type: string) => {
    setPropertyType(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type) 
        : [...prev, type]
    );
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setLocation("All Locations");
    setPropertyType([]);
    setPriceRange([0, 10000000]);
    setBeds(null);
    setBaths(null);
    setSelectedAmenities([]);
  };

  const filteredProperties = properties.filter((property) => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = location === "All Locations" || property.location.includes(location);
    const matchesType = propertyType.length === 0 || propertyType.includes(property.property_type);
    const matchesPrice = Number(property.price) >= priceRange[0] && Number(property.price) <= priceRange[1];
    const matchesBeds = beds === null || (property.bedrooms && property.bedrooms >= beds);
    const matchesBaths = baths === null || (property.bathrooms && property.bathrooms >= baths);
    const matchesAmenities = selectedAmenities.length === 0 || 
      selectedAmenities.every(a => property.amenities?.includes(a));
    
    return matchesSearch && matchesLocation && matchesType && matchesPrice && matchesBeds && matchesBaths && matchesAmenities;
  });

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `AED ${(price / 1000000).toFixed(1)}M`;
    }
    return `AED ${(price / 1000).toFixed(0)}K`;
  };

  const FilterSidebar = ({ className = "", onClose }: { className?: string; onClose?: () => void }) => (
    <div className={`space-y-8 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <SlidersHorizontal className="w-5 h-5 text-gold" />
          Advanced Filters
        </h3>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose} className="lg:hidden">
            <X className="w-5 h-5" />
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Search</label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search properties..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-background/50 border-white/10 focus:border-gold/50"
          />
        </div>
      </div>

      {/* Location */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Location</label>
        <Select value={location} onValueChange={setLocation}>
          <SelectTrigger className="bg-background/50 border-white/10 focus:border-gold/50">
            <SelectValue placeholder="Select location" />
          </SelectTrigger>
          <SelectContent className="bg-card border-white/10">
            {locations.map((loc) => (
              <SelectItem key={loc} value={loc}>{loc}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Property Type */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Property Type</label>
        <div className="grid grid-cols-2 gap-2">
          {propertyTypes.map((type) => (
            <Button
              key={type}
              variant="outline"
              size="sm"
              onClick={() => togglePropertyType(type)}
              className={`border-white/10 transition-all duration-300 ${
                propertyType.includes(type)
                  ? "bg-gold/20 border-gold/50 text-gold"
                  : "hover:bg-white/5 hover:border-white/20"
              }`}
            >
              {type}
            </Button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-muted-foreground">Price Range</label>
          <span className="text-sm text-gold font-medium">
            {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
          </span>
        </div>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={10000000}
          step={100000}
          className="[&_[role=slider]]:bg-gold [&_[role=slider]]:border-gold [&_.range]:bg-gold/50"
        />
      </div>

      {/* Bedrooms */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Bedrooms</label>
        <div className="flex gap-2">
          {[null, 1, 2, 3, 4, 5].map((num) => (
            <Button
              key={num ?? "any"}
              variant="outline"
              size="sm"
              onClick={() => setBeds(num)}
              className={`flex-1 border-white/10 transition-all duration-300 ${
                beds === num
                  ? "bg-gold/20 border-gold/50 text-gold"
                  : "hover:bg-white/5 hover:border-white/20"
              }`}
            >
              {num === null ? "Any" : num === 5 ? "5+" : num}
            </Button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Bathrooms</label>
        <div className="flex gap-2">
          {[null, 1, 2, 3, 4, 5].map((num) => (
            <Button
              key={num ?? "any"}
              variant="outline"
              size="sm"
              onClick={() => setBaths(num)}
              className={`flex-1 border-white/10 transition-all duration-300 ${
                baths === num
                  ? "bg-gold/20 border-gold/50 text-gold"
                  : "hover:bg-white/5 hover:border-white/20"
              }`}
            >
              {num === null ? "Any" : num === 5 ? "5+" : num}
            </Button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-muted-foreground">Amenities</label>
        <div className="space-y-2">
          {amenitiesList.map((amenity) => (
            <label
              key={amenity.id}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
            >
              <Checkbox
                checked={selectedAmenities.includes(amenity.id)}
                onCheckedChange={() => toggleAmenity(amenity.id)}
                className="border-white/20 data-[state=checked]:bg-gold data-[state=checked]:border-gold"
              />
              <amenity.icon className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">{amenity.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button
        variant="outline"
        onClick={clearFilters}
        className="w-full border-white/10 hover:bg-white/5 hover:border-white/20"
      >
        Clear All Filters
      </Button>
    </div>
  );

  const pageStructuredData = [
    structuredData.organization(),
    structuredData.breadcrumb([
      { name: 'Home', url: 'https://sobhapro.com/' },
      { name: 'Properties', url: 'https://sobhapro.com/properties' }
    ])
  ];

  return (
    <Layout>
      <SEOHead {...propertiesSEO} structuredData={pageStructuredData} />
      
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-[40vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden"
      >
        <motion.div 
          className="absolute inset-0 -z-30"
          style={{ y: bgY, scale: bgScale }}
        >
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
            alt="Luxury property exterior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background" />
        </motion.div>

        <motion.div 
          className="container relative z-10 text-center text-foreground py-20"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-1 rounded-full bg-gold" />
            </div>
            
            <p className="text-sm md:text-base font-semibold tracking-widest uppercase text-gold mb-4">
              Curated Collection
            </p>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Discover Luxury <span className="text-gold">Properties</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our handpicked selection of premium real estate across Dubai, Sri Lanka, and beyond
            </p>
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
            <span className="text-xs text-muted-foreground uppercase tracking-widest">Explore</span>
            <ChevronDown className="w-5 h-5 text-gold/70" />
          </motion.div>
        </motion.div>
      </section>

      {/* Main Content */}
      <section className="py-8 md:py-12 min-h-screen" style={{ background: 'radial-gradient(ellipse at center, #2a3b55 0%, #0a0a0a 70%)' }}>
        <div className="container">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-6">
            <Button
              onClick={() => setShowMobileFilters(true)}
              className="w-full bg-white/5 border border-white/10 hover:bg-white/10"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {(propertyType.length > 0 || selectedAmenities.length > 0 || beds || baths) && (
                <span className="ml-2 px-2 py-0.5 bg-gold/20 text-gold text-xs rounded-full">
                  Active
                </span>
              )}
            </Button>
          </div>

          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <div className="sticky top-24 p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                <FilterSidebar />
              </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            {showMobileFilters && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 lg:hidden"
              >
                <div 
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                  onClick={() => setShowMobileFilters(false)}
                />
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 25 }}
                  className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-card/95 backdrop-blur-xl border-r border-white/10 p-6 overflow-y-auto"
                >
                  <FilterSidebar onClose={() => setShowMobileFilters(false)} />
                </motion.div>
              </motion.div>
            )}

            {/* Property Grid */}
            <div className="flex-1">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-8">
                <p className="text-muted-foreground">
                  <span className="text-foreground font-semibold">{filteredProperties.length}</span> properties found
                </p>
              </div>

              {/* Loading State */}
              {isLoading ? (
                <PropertyGridSkeleton count={6} />
              ) : (
                <>
                  {/* Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredProperties.map((property, index) => (
                      <motion.div
                        key={property.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Link to={`/property/${property.id}`}>
                          <div className="group relative rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(212,175,55,0.3)]">
                            {/* Image */}
                            <div className="relative aspect-[4/3] overflow-hidden">
                              <img
                                src={property.image_url || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"}
                                alt={property.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                              
                              {/* Badges */}
                              <div className="absolute top-4 left-4 flex gap-2">
                                {property.is_exclusive && (
                                  <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-gold text-gold-foreground">
                                    Exclusive
                                  </span>
                                )}
                                {property.is_new && (
                                  <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500 text-white">
                                    New
                                  </span>
                                )}
                              </div>

                              {/* Price Overlay */}
                              <div className="absolute bottom-4 left-4">
                                <p className="text-2xl font-bold text-white">
                                  {formatPrice(Number(property.price))}
                                </p>
                              </div>
                            </div>

                            {/* Content */}
                            <div className="p-5">
                              <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-1 group-hover:text-gold transition-colors">
                                {property.title}
                              </h3>
                              
                              <div className="flex items-center gap-1.5 text-muted-foreground mb-4">
                                <MapPin className="w-4 h-4 text-gold" />
                                <span className="text-sm">{property.location}</span>
                              </div>

                              {/* Specs Row */}
                              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                                {property.bedrooms && property.bedrooms > 0 && (
                                  <div className="flex items-center gap-1.5">
                                    <Bed className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm text-foreground">{property.bedrooms}</span>
                                  </div>
                                )}
                                {property.bathrooms && property.bathrooms > 0 && (
                                  <div className="flex items-center gap-1.5">
                                    <Bath className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm text-foreground">{property.bathrooms}</span>
                                  </div>
                                )}
                                {property.sqft && property.sqft > 0 && (
                                  <div className="flex items-center gap-1.5">
                                    <Square className="w-4 h-4 text-muted-foreground" />
                                    <span className="text-sm text-foreground">{property.sqft.toLocaleString()} sqft</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>

                  {/* No Results */}
                  {filteredProperties.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-20"
                    >
                      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                        <Search className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-xl text-foreground mb-2">No properties found</p>
                      <p className="text-muted-foreground mb-6">Try adjusting your filters</p>
                      <Button
                        onClick={clearFilters}
                        className="bg-gold text-gold-foreground hover:bg-gold/90"
                      >
                        Clear All Filters
                      </Button>
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
            alt="Luxury interior"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80" />
        </div>

        <div className="container">
          <div className="max-w-2xl">
            <div className="w-16 h-1 rounded-full bg-gold mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Looking for Something <span className="text-gold">Specific</span>?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Our advisory team can identify properties matching your exact investment criteria and preferences.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gold text-gold-foreground hover:bg-gold/90 shadow-[0_10px_40px_-10px_rgba(212,175,55,0.5)] group font-semibold"
            >
              <Link to="/contact" className="flex items-center gap-2">
                Request Tailored Advisory
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
