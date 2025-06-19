
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import ImageUpload from './ImageUpload';
import { useTranslate } from '@/utils/translate';

interface PostJobModalProps {
  onJobPosted?: () => void;
}

const PostJobModal = ({ onJobPosted }: PostJobModalProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    price: '',
    duration: '',
    urgency: 'Flexible',
    dateTime: ''
  });
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const { toast } = useToast();
  const t = useTranslate();

  const categories = [
    t("Plumbing"),
    t("Electrical"),
    t("Cleaning"),
    t("Handyman"),
    t("Gardening"),
    t("Painting"),
    t("Moving"),
    t("Other")
  ];
  const urgencyOptions = [
    t("Urgent"),
    t("This week"),
    t("This weekend"),
    t("Flexible")
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        toast({
          title: t("Authentication required"),
          description: t("Please log in to post a job"),
          variant: "destructive",
        });
        return;
      }

      const { error } = await supabase
        .from('jobs')
        .insert({
          customer_id: user.id,
          title: formData.title,
          description: formData.description,
          category: formData.category,
          location: formData.location,
          price: formData.price,
          duration: formData.duration,
          urgency: formData.urgency,
          date_time: formData.dateTime,
          media_urls: mediaUrls
        });

      if (error) throw error;

      toast({
        title: t("Success!"),
        description: t("Job posted successfully"),
      });

      // Reset form
      setFormData({
        title: '',
        description: '',
        category: '',
        location: '',
        price: '',
        duration: '',
        urgency: 'Flexible',
        dateTime: ''
      });
      setMediaUrls([]);
      setOpen(false);
      
      if (onJobPosted) {
        onJobPosted();
      }
    } catch (error) { // Removed :any
      const message = error instanceof Error ? error.message : "An unknown error occurred while posting the job.";
      toast({
        title: t("Error"),
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMediaUpload = (url: string) => {
    setMediaUrls(prev => [...prev, url]);
  };

  const handleMediaRemove = (url: string) => {
    setMediaUrls(prev => prev.filter(u => u !== url));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          {t("Post a Job")}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("Post a New Job")}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">{t("Job Title")}</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder={t("e.g., Fix leaking tap")}
              required
            />
          </div>

          <div>
            <Label htmlFor="description">{t("Description")}</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder={t("Describe the work needed in detail...")}
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>{t("Category")}</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder={t("Select category")} />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>{t("Urgency")}</Label>
              <Select value={formData.urgency} onValueChange={(value) => setFormData(prev => ({ ...prev, urgency: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {urgencyOptions.map(option => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="location">{t("Location")}</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                placeholder={t("e.g., Quatre Bornes")}
              />
            </div>

            <div>
              <Label htmlFor="price">{t("Budget")}</Label>
              <Input
                id="price"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                placeholder={t("e.g., Rs 800")}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="duration">{t("Estimated Duration")}</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                placeholder={t("e.g., 2 hours")}
              />
            </div>

            <div>
              <Label htmlFor="dateTime">{t("Preferred Date/Time")}</Label>
              <Input
                id="dateTime"
                value={formData.dateTime}
                onChange={(e) => setFormData(prev => ({ ...prev, dateTime: e.target.value }))}
                placeholder={t("e.g., Tomorrow, 2:00 PM")}
              />
            </div>
          </div>

          <div>
            <Label>{t("Upload Photos/Videos of the Issue")}</Label>
            <ImageUpload
              bucket="job-media"
              folder={`jobs`}
              onUpload={handleMediaUpload}
              onRemove={handleMediaRemove}
              maxFiles={5}
              existingUrls={mediaUrls}
            />
            <p className="text-sm text-gray-500 mt-1">
              {t("Upload photos or videos to help workers understand the job better")}
            </p>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              {t("Cancel")}
            </Button>
            <Button type="submit" disabled={loading || !formData.title || !formData.category}>
              {loading ? t('Posting...') : t('Post Job')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PostJobModal;
