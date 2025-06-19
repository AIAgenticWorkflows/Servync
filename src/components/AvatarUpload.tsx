
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Camera } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface AvatarUploadProps {
  userId: string;
  currentAvatar?: string;
  onAvatarUpdate: (url: string) => void;
  size?: 'sm' | 'md' | 'lg';
}

const AvatarUpload = ({ userId, currentAvatar, onAvatarUpdate, size = 'md' }: AvatarUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32'
  };

  const uploadAvatar = async (file: File) => {
    try {
      setUploading(true);
      
      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}/avatar.${fileExt}`;
      
      // Delete existing avatar if any
      if (currentAvatar) {
        const oldPath = currentAvatar.split('/').slice(-2).join('/');
        await supabase.storage.from('avatars').remove([oldPath]);
      }
      
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, { upsert: true });

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('avatars')
        .getPublicUrl(fileName);

      // Update profile with new avatar URL
      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: data.publicUrl })
        .eq('id', userId);

      if (updateError) {
        throw updateError;
      }

      onAvatarUpdate(data.publicUrl);
      
      toast({
        title: "Success",
        description: "Avatar updated successfully!",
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
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please select an image smaller than 5MB",
        variant: "destructive",
      });
      return;
    }

    await uploadAvatar(file);
    event.target.value = '';
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="relative">
        <Avatar className={sizeClasses[size]}>
          <AvatarImage src={currentAvatar} />
          <AvatarFallback>
            <Camera className="w-6 h-6 text-gray-400" />
          </AvatarFallback>
        </Avatar>
        
        <Label htmlFor="avatar-upload" className="absolute bottom-0 right-0 cursor-pointer">
          <div className="bg-blue-500 text-white rounded-full p-1 shadow-lg hover:bg-blue-600 transition-colors">
            <Camera className="w-3 h-3" />
          </div>
        </Label>
        
        <Input
          id="avatar-upload"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />
      </div>
      
      <p className="text-xs text-gray-500 text-center">
        {uploading ? 'Uploading...' : 'Click to upload'}
      </p>
    </div>
  );
};

export default AvatarUpload;
