import { useState, useRef } from 'react';
import { Upload, X, Loader2, Image as ImageIcon, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface MultiImageUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
  bucket?: string;
  maxImages?: number;
  maxSizeMB?: number;
}

const MAX_SIZE_MB = 2;
const MAX_IMAGES = 5;

export default function MultiImageUpload({ 
  value = [], 
  onChange, 
  bucket = 'property-images',
  maxImages = MAX_IMAGES,
  maxSizeMB = MAX_SIZE_MB
}: MultiImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleUpload = async (files: FileList) => {
    const filesToUpload = Array.from(files);
    
    // Check if adding these files would exceed the limit
    if (value.length + filesToUpload.length > maxImages) {
      toast({
        title: 'Too many images',
        description: `You can upload a maximum of ${maxImages} images. Currently ${value.length} uploaded.`,
        variant: 'destructive',
      });
      return;
    }

    // Validate all files before uploading
    for (const file of filesToUpload) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: 'Invalid file type',
          description: `"${file.name}" is not an image file. Please upload JPEG, PNG, or WebP.`,
          variant: 'destructive',
        });
        return;
      }

      // Validate file size (max 2MB per file)
      const maxSizeBytes = maxSizeMB * 1024 * 1024;
      if (file.size > maxSizeBytes) {
        const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
        toast({
          title: 'File too large',
          description: `"${file.name}" is ${fileSizeMB}MB. Each image must be less than ${maxSizeMB}MB.`,
          variant: 'destructive',
        });
        return;
      }
    }

    setIsUploading(true);
    const uploadedUrls: string[] = [];

    try {
      for (const file of filesToUpload) {
        // Generate unique filename
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

        // Upload to Supabase Storage
        const { error: uploadError } = await supabase.storage
          .from(bucket)
          .upload(fileName, file, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) {
          throw uploadError;
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from(bucket)
          .getPublicUrl(fileName);

        uploadedUrls.push(publicUrl);
      }

      onChange([...value, ...uploadedUrls]);

      toast({
        title: 'Images uploaded',
        description: `${uploadedUrls.length} image${uploadedUrls.length > 1 ? 's' : ''} uploaded successfully.`,
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: 'Upload failed',
        description: 'Failed to upload images. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleUpload(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleUpload(e.target.files);
    }
  };

  const handleRemove = (indexToRemove: number) => {
    const newUrls = value.filter((_, index) => index !== indexToRemove);
    onChange(newUrls);
  };

  const handleMoveLeft = (index: number) => {
    if (index === 0) return;
    const newUrls = [...value];
    [newUrls[index - 1], newUrls[index]] = [newUrls[index], newUrls[index - 1]];
    onChange(newUrls);
  };

  const handleMoveRight = (index: number) => {
    if (index === value.length - 1) return;
    const newUrls = [...value];
    [newUrls[index], newUrls[index + 1]] = [newUrls[index + 1], newUrls[index]];
    onChange(newUrls);
  };

  const canAddMore = value.length < maxImages;

  return (
    <div className="space-y-3">
      {/* Image Grid */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {value.map((url, index) => (
            <div key={url} className="relative group aspect-[4/3]">
              <img
                src={url}
                alt={`Property image ${index + 1}`}
                className="w-full h-full object-cover rounded-lg border border-border"
              />
              <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-black/60 text-white text-xs rounded">
                {index === 0 ? 'Main' : index + 1}
              </div>
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {index > 0 && (
                  <Button type="button" variant="secondary" size="icon" onClick={() => handleMoveLeft(index)} className="h-6 w-6 bg-black/60 hover:bg-black/80 text-white border-0">
                    <ChevronLeft className="w-3 h-3" />
                  </Button>
                )}
                {index < value.length - 1 && (
                  <Button type="button" variant="secondary" size="icon" onClick={() => handleMoveRight(index)} className="h-6 w-6 bg-black/60 hover:bg-black/80 text-white border-0">
                    <ChevronRight className="w-3 h-3" />
                  </Button>
                )}
              </div>
              <Button
                type="button"
                variant="destructive"
                size="icon"
                onClick={() => handleRemove(index)}
                className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Area */}
      {canAddMore && (
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`
            relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
            ${dragActive 
              ? 'border-primary bg-primary/5' 
              : 'border-border hover:border-primary/50 hover:bg-muted/50'
            }
            ${isUploading ? 'pointer-events-none opacity-50' : ''}
          `}
        >
          {isUploading ? (
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Uploading...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              {dragActive ? (
                <ImageIcon className="w-6 h-6 text-primary" />
              ) : value.length > 0 ? (
                <Plus className="w-6 h-6 text-muted-foreground" />
              ) : (
                <Upload className="w-6 h-6 text-muted-foreground" />
              )}
              <div>
                <p className="text-sm font-medium text-foreground">
                  {dragActive 
                    ? 'Drop images here' 
                    : value.length > 0 
                      ? 'Add more images' 
                      : 'Click to upload or drag and drop'}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PNG, JPG, WebP • Max {maxSizeMB}MB each • {value.length}/{maxImages} images
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Limit reached message */}
      {!canAddMore && (
        <p className="text-xs text-muted-foreground text-center">
          Maximum {maxImages} images reached
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
