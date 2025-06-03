
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings } from 'lucide-react';

interface JobPreferencesProps {
  selectedCategories: string[];
  onCategoriesChange: (categories: string[]) => void;
}

const JobPreferences = ({ selectedCategories, onCategoriesChange }: JobPreferencesProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const categories = ['Plumbing', 'Electrical', 'Cleaning', 'Handyman'];

  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoriesChange(selectedCategories.filter(c => c !== category));
    } else {
      onCategoriesChange([...selectedCategories, category]);
    }
  };

  return (
    <Card className="p-4 mb-4">
      <Button
        variant="ghost"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-0"
      >
        <div className="flex items-center gap-2">
          <Settings className="w-4 h-4" />
          <span>Job Preferences</span>
        </div>
        <span>{isExpanded ? '−' : '+'}</span>
      </Button>
      
      {isExpanded && (
        <div className="mt-3 space-y-3">
          <p className="text-sm text-gray-600">Select job types you want to see:</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategories.includes(category) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => toggleCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default JobPreferences;
