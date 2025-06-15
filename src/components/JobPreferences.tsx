
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings } from 'lucide-react';
import LocationSearchInput from "./LocationSearchInput";
import { useTranslate } from '@/utils/translate';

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
  const t = useTranslate();

  // Map typed value or clicked badge to its canonical English key
  const findKeyByTranslation = (input: string) => {
    const lower = input.trim().toLowerCase();
    for (const key of CATEGORIES) {
      if (t(key).toLowerCase() === lower || key.toLowerCase() === lower) {
        return key;
      }
    }
    return input; // fallback for custom/free categories
  };

  useEffect(() => {
    if (categoryInput.length === 0) {
      setFilteredCategories(CATEGORIES);
    } else {
      setFilteredCategories(
        CATEGORIES.filter((cat) =>
          t(cat).toLowerCase().includes(categoryInput.toLowerCase())
        )
      );
    }
  }, [categoryInput, t]);

  // Toggle and propagate canonical English key, never translation
  const toggleCategory = (inputKey: string) => {
    const key = findKeyByTranslation(inputKey);
    if (selectedCategories.includes(key)) {
      onCategoriesChange(selectedCategories.filter((c) => c !== key));
    } else {
      onCategoriesChange([...selectedCategories, key]);
    }
  };

  // Detect if custom input is actually an existing (translated) category
  const matchedKnownKey = CATEGORIES.find(cat =>
    t(cat).toLowerCase() === categoryInput.trim().toLowerCase()
  );

  return (
    <Card className="p-4 mb-4">
      <Button
        variant="ghost"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-0"
      >
        <div className="flex items-center gap-2">
          <Settings className="w-4 h-4" />
          <span>{t("Job Preferences")}</span>
        </div>
        <span>{isExpanded ? "−" : "+"}</span>
      </Button>

      {isExpanded && (
        <div className="mt-3 space-y-4">
          {/* Job category (searchable) */}
          <div>
            <label className="block text-sm text-gray-700 mb-1 font-medium">
              {t("Job Types")}
            </label>
            <div className="mb-2">
              <input
                className="border rounded px-3 py-2 w-full text-sm focus:outline-none"
                placeholder={t("Type to search or add job types...")}
                value={categoryInput}
                onChange={e => setCategoryInput(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {filteredCategories.map((categoryKey) => (
                <Badge
                  key={categoryKey}
                  variant={selectedCategories.includes(categoryKey) ? "default" : "outline"}
                  className={`cursor-pointer ${selectedCategories.includes(categoryKey) ? "bg-blue-100 text-blue-800" : ""}`}
                  onClick={() => toggleCategory(categoryKey)}
                >
                  {t(categoryKey)}
                </Badge>
              ))}
              {categoryInput &&
                !CATEGORIES.some(
                  cat => t(cat).toLowerCase() === categoryInput.toLowerCase()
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
              {t("Location")}
            </label>
            <LocationSearchInput
              value={location ?? ""}
              onChange={onLocationChange ? onLocationChange : () => {}}
            />
          </div>
        </div>
      )}
    </Card>
  );
};

export default JobPreferences;
