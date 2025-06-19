
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { X, Upload, Image } from 'lucide-react';

interface ImageUploadProps {
  bucket: string;
  folder: string;
  onUpload: (url: string) => void;
  onRemove?: (url: string) => void;
  maxFiles?: number;
  accept?: string;
  existingUrls?: string[];
}

const ImageUpload = ({ 
  bucket, 
  folder, 
  onUpload, 
  onRemove, 
  maxFiles = 5, 
  accept = "image/*,video/*",
  existingUrls = []
}: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const uploadFile = async (file: File) => {
    try {
      setUploading(true);
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${folder}/${Date.now()}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from(bucket)
        .getPublicUrl(fileName);

      onUpload(data.publicUrl);
      
      toast({
        title: "Success",
        description: "File uploaded successfully!",
      });
    } catch (error) { // Removed :any
      const message = error instanceof Error ? error.message : "An unknown error occurred during upload.";
      toast({
        title: "Upload failed",
        description: message,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    if (existingUrls.length + files.length > maxFiles) {
      toast({
        title: "Too many files",
        description: `Maximum ${maxFiles} files allowed`,
        variant: "destructive",
      });
      return;
    }

    for (let i = 0; i < files.length; i++) {
      await uploadFile(files[i]);
    }
    
    // Reset the input
    event.target.value = '';
  };

  const removeFile = (url: string) => {
    if (onRemove) {
      onRemove(url);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="file-upload">Upload Files</Label>
        <div className="mt-2">
          <Input
            id="file-upload"
            type="file"
            accept={accept}
            multiple={maxFiles > 1}
            onChange={handleFileChange}
            disabled={uploading || existingUrls.length >= maxFiles}
          />
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {existingUrls.length}/{maxFiles} files uploaded
        </p>
      </div>

      {existingUrls.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {existingUrls.map((url, index) => (
            <div key={index} className="relative group">
              {url.includes('.mp4') || url.includes('.webm') || url.includes('.mov') ? (
                <video 
                  src={url} 
                  className="w-full h-24 object-cover rounded border"
                  controls
                />
              ) : (
                <img 
                  src={url} 
                  alt={`Upload ${index + 1}`}
                  className="w-full h-24 object-cover rounded border"
                />
              )}
              {onRemove && (
                <button
                  onClick={() => removeFile(url)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {uploading && (
        <div className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded">
          <div className="text-center">
            <Upload className="w-6 h-6 mx-auto mb-2 animate-bounce" />
            <p className="text-sm text-gray-600">Uploading...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
