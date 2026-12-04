import { useState, useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';
import MultiImageUpload from './MultiImageUpload';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { logActivity } from '@/hooks/useActivityLog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { Database } from '@/integrations/supabase/types';

type Property = Database['public']['Tables']['properties']['Row'];
type PropertyInsert = Database['public']['Tables']['properties']['Insert'];

interface PropertyFormSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  property?: Property | null;
  onSuccess: () => void;
}

const propertyTypes = ['Apartment', 'Villa', 'Penthouse', 'Commercial', 'Townhouse'];
const locations = [
  // UAE
  'Dubai Marina',
  'Palm Jumeirah',
  'Downtown Dubai',
  'Business Bay',
  'JBR',
  'DIFC',
  'Dubai Hills Estate',
  'Jumeirah Village Circle',
  'Dubai Creek Harbour',
  'Emaar Beachfront',
  'Sobha Hartland',
  'MBR City',
  'Dubai South',
  'Al Barsha',
  'Jumeirah Lake Towers',
  'Arabian Ranches',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  // Sri Lanka
  'Colombo',
  'Colombo 01 - Fort',
  'Colombo 03 - Kollupitiya',
  'Colombo 05 - Havelock Town',
  'Colombo 07 - Cinnamon Gardens',
  'Kandy',
  'Galle',
  'Negombo',
  'Battaramulla',
  'Rajagiriya',
];
const amenitiesList = [
  'Pool',
  'Gym',
  'Sea View',
  'Parking',
  'Concierge',
  'Balcony',
  'Smart Home',
  'Private Beach',
];

export default function PropertyFormSheet({
  open,
  onOpenChange,
  property,
  onSuccess,
}: PropertyFormSheetProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [useCustomLocation, setUseCustomLocation] = useState(false);
  const customLocationRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState<Partial<PropertyInsert>>({
    title: '',
    description: '',
    price: 0,
    location: '',
    property_type: '',
    listing_type: 'sale',
    bedrooms: 0,
    bathrooms: 0,
    sqft: 0,
    image_url: '',
    images: [],
    amenities: [],
    status: 'available',
    is_exclusive: false,
    is_new: true,
  });
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    if (property) {
      const isPreset = locations.includes(property.location);
      setUseCustomLocation(!isPreset);
      setFormData({
        title: property.title,
        description: property.description || '',
        price: Number(property.price),
        location: property.location,
        property_type: property.property_type,
        listing_type: property.listing_type || 'sale',
        bedrooms: property.bedrooms || 0,
        bathrooms: property.bathrooms || 0,
        sqft: property.sqft || 0,
        image_url: property.image_url || '',
        images: property.images || [],
        amenities: property.amenities || [],
        status: property.status || 'available',
        is_exclusive: property.is_exclusive || false,
        is_new: property.is_new || false,
      });
    } else {
      setUseCustomLocation(false);
      setFormData({
        title: '',
        description: '',
        price: 0,
        location: '',
        property_type: '',
        listing_type: 'sale',
        bedrooms: 0,
        bathrooms: 0,
        sqft: 0,
        image_url: '',
        images: [],
        amenities: [],
        status: 'available',
        is_exclusive: false,
        is_new: true,
      });
    }
  }, [property, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (property) {
        // Update existing property
        // Use first image from images array as the main image_url
        const mainImageUrl = formData.images && formData.images.length > 0 
          ? formData.images[0] 
          : formData.image_url || '';
          
        const { error } = await supabase
          .from('properties')
          .update({
            ...formData,
            image_url: mainImageUrl,
            updated_at: new Date().toISOString(),
          })
          .eq('id', property.id);

        if (error) throw error;

        await logActivity({
          userEmail: user?.email || 'Unknown',
          action: 'UPDATE_PROPERTY',
          details: `Updated property: ${formData.title} (${formData.location})`,
        });

        toast({
          title: 'Property Updated',
          description: 'The property has been successfully updated.',
        });
      } else {
        // Create new property - ensure required fields
        // Use first image from images array as the main image_url
        const mainImageUrl = formData.images && formData.images.length > 0 
          ? formData.images[0] 
          : formData.image_url || '';
          
        const insertData = {
          title: formData.title || '',
          price: formData.price || 0,
          location: formData.location || '',
          property_type: formData.property_type || '',
          description: formData.description,
          bedrooms: formData.bedrooms,
          bathrooms: formData.bathrooms,
          sqft: formData.sqft,
          image_url: mainImageUrl,
          images: formData.images || [],
          amenities: formData.amenities,
          status: formData.status,
          is_exclusive: formData.is_exclusive,
          is_new: formData.is_new,
        };
        const { error } = await supabase.from('properties').insert([insertData]);

        if (error) throw error;

        await logActivity({
          userEmail: user?.email || 'Unknown',
          action: 'CREATE_PROPERTY',
          details: `Created new property: ${formData.title} in ${formData.location}`,
        });

        toast({
          title: 'Property Added',
          description: 'The new property has been successfully added.',
        });
      }

      onSuccess();
    } catch (error) {
      console.error('Error saving property:', error);
      toast({
        title: 'Error',
        description: 'Failed to save property. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAmenityToggle = (amenity: string) => {
    const currentAmenities = formData.amenities || [];
    if (currentAmenities.includes(amenity)) {
      setFormData({
        ...formData,
        amenities: currentAmenities.filter((a) => a !== amenity),
      });
    } else {
      setFormData({
        ...formData,
        amenities: [...currentAmenities, amenity],
      });
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>
            {property ? 'Edit Property' : 'Add New Property'}
          </SheetTitle>
          <SheetDescription>
            {property
              ? 'Update the property details below.'
              : 'Fill in the details to add a new property listing.'}
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Luxury Marina View Apartment"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description || ''}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Describe the property..."
              rows={4}
            />
          </div>

          {/* Price & Type Row */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price (AED) *</Label>
              <Input
                id="price"
                type="number"
                value={formData.price || ''}
                onChange={(e) =>
                  setFormData({ ...formData, price: Number(e.target.value) })
                }
                placeholder="1500000"
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Property Type *</Label>
              <Select
                value={formData.property_type}
                onValueChange={(value) =>
                  setFormData({ ...formData, property_type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Listing Type */}
          <div className="space-y-2">
            <Label>Listing Type *</Label>
            <Select
              value={formData.listing_type || 'sale'}
              onValueChange={(value) =>
                setFormData({ ...formData, listing_type: value as 'sale' | 'rent' | 'short_rent' })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sale">For Sale</SelectItem>
                <SelectItem value="rent">For Rent</SelectItem>
                <SelectItem value="short_rent">Short-Term Rent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location & Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Location *</Label>
                <button
                  type="button"
                  className="text-xs text-primary hover:underline"
                  onClick={() => {
                    setUseCustomLocation(!useCustomLocation);
                    if (!useCustomLocation) {
                      setFormData({ ...formData, location: '' });
                      setTimeout(() => customLocationRef.current?.focus(), 100);
                    }
                  }}
                >
                  {useCustomLocation ? 'Choose from list' : 'Custom location'}
                </button>
              </div>
              {useCustomLocation ? (
                <Input
                  ref={customLocationRef}
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Enter custom location"
                  required
                />
              ) : (
                <Select
                  value={formData.location}
                  onValueChange={(value) =>
                    setFormData({ ...formData, location: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {locations.map((loc) => (
                      <SelectItem key={loc} value={loc}>
                        {loc}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={formData.status || 'available'}
                onValueChange={(value) =>
                  setFormData({
                    ...formData,
                    status: value as 'available' | 'sold' | 'pending',
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="sold">Sold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Specs Row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bedrooms">Bedrooms</Label>
              <Input
                id="bedrooms"
                type="number"
                value={formData.bedrooms || ''}
                onChange={(e) =>
                  setFormData({ ...formData, bedrooms: Number(e.target.value) })
                }
                min={0}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bathrooms">Bathrooms</Label>
              <Input
                id="bathrooms"
                type="number"
                value={formData.bathrooms || ''}
                onChange={(e) =>
                  setFormData({ ...formData, bathrooms: Number(e.target.value) })
                }
                min={0}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sqft">Sqft</Label>
              <Input
                id="sqft"
                type="number"
                value={formData.sqft || ''}
                onChange={(e) =>
                  setFormData({ ...formData, sqft: Number(e.target.value) })
                }
                min={0}
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label>Property Images (up to 5, max 2MB each)</Label>
            <MultiImageUpload
              value={formData.images || []}
              onChange={(urls) => setFormData({ ...formData, images: urls })}
              maxImages={5}
              maxSizeMB={2}
            />
          </div>

          {/* Amenities */}
          <div className="space-y-3">
            <Label>Amenities</Label>
            <div className="grid grid-cols-2 gap-3">
              {amenitiesList.map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox
                    id={amenity}
                    checked={formData.amenities?.includes(amenity)}
                    onCheckedChange={() => handleAmenityToggle(amenity)}
                  />
                  <label
                    htmlFor={amenity}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {amenity}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div className="flex gap-6">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="is_exclusive"
                checked={formData.is_exclusive}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_exclusive: !!checked })
                }
              />
              <label htmlFor="is_exclusive" className="text-sm font-medium">
                Exclusive
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="is_new"
                checked={formData.is_new}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_new: !!checked })
                }
              />
              <label htmlFor="is_new" className="text-sm font-medium">
                New Listing
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : property ? (
                'Update Property'
              ) : (
                'Add Property'
              )}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
