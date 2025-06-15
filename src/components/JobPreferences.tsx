import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings } from 'lucide-react';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import LocationSearchInput from "./LocationSearchInput";

interface JobPreferencesProps {
  selectedCategories: string[];
  onCategoriesChange: (categories: string[]) => void;
  location?: string;
  onLocationChange?: (location: string) => void;
}

const CATEGORIES = [
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Handyman",
  "Painting",
  "Gardening",
  "Moving",
  "IT Support",
  "Pest Control"
];

const JobPreferences = ({
  selectedCategories,
  onCategoriesChange,
  location,
  onLocationChange,
}: JobPreferencesProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [categoryInput, setCategoryInput] = useState("");
  const [filteredCategories, setFilteredCategories] = useState(CATEGORIES);

  // For location search, you may store your public Mapbox token here for development.
  // You can make this a prop or fetch from env/secrets as preferred.
  const mapboxToken = ""; // <-- Insert your Mapbox public token here.

  useEffect(() => {
    if (categoryInput.length === 0) {
      setFilteredCategories(CATEGORIES);
    } else {
      setFilteredCategories(
        CATEGORIES.filter((cat) =>
          cat.toLowerCase().includes(categoryInput.toLowerCase())
        )
      );
    }
  }, [categoryInput]);

  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoriesChange(selectedCategories.filter((c) => c !== category));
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
        <span>{isExpanded ? "−" : "+"}</span>
      </Button>

      {isExpanded && (
        <div className="mt-3 space-y-4">
          {/* Job category (searchable) */}
          <div>
            <label className="block text-sm text-gray-700 mb-1 font-medium">
              Job Types
            </label>
            <div className="mb-2">
              <input
                className="border rounded px-3 py-2 w-full text-sm focus:outline-none"
                placeholder="Type to search or add job types..."
                value={categoryInput}
                onChange={e => setCategoryInput(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filteredCategories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategories.includes(category) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleCategory(category)}
                >
                  {category}
                </Badge>
              ))}
              {categoryInput &&
                !CATEGORIES.some(
                  cat => cat.toLowerCase() === categoryInput.toLowerCase()
                ) && (
                  <Badge
                    variant={selectedCategories.includes(categoryInput) ? "default" : "outline"}
                    className="cursor-pointer border-dashed border-blue-400 text-blue-800"
                    onClick={() => toggleCategory(categoryInput)}
                  >
                    + {categoryInput}
                  </Badge>
                )}
            </div>
          </div>

          {/* Location search */}
          <div>
            <label className="block text-sm text-gray-700 mb-1 font-medium">
              Location
            </label>
            <LocationSearchInput
              value={location ?? ""}
              onChange={onLocationChange ? onLocationChange : () => {}}
              mapboxToken={mapboxToken}
            />
          </div>
        </div>
      )}
    </Card>
  );
};

export default JobPreferences;
