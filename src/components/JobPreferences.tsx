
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
                  className={`cursor-pointer ${
                    selectedCategories.includes(categoryKey)
                      ? "bg-blue-100 text-blue-800 hover:bg-blue-200 dark:hover:bg-blue-700" // Selected hover
                      : "hover:bg-gray-100 dark:hover:bg-gray-800" // Unselected hover
                  }`}
                  onClick={() => toggleCategory(categoryKey)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      toggleCategory(categoryKey);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                >
                  {t(categoryKey)}
                </Badge>
              ))}
              {categoryInput &&
                !CATEGORIES.some(
                  // Ensure we use the translated category for comparison if `cat` is a key
                  (cat) => t(cat).toLowerCase() === categoryInput.trim().toLowerCase() || cat.toLowerCase() === categoryInput.trim().toLowerCase()
                ) && !selectedCategories.includes(findKeyByTranslation(categoryInput)) && ( // Also check if the (potentially mapped) custom input is already selected
                  <Badge
                    variant={"outline"} // Keep outline to indicate it's not yet a "solid" category from the main list
                    className="cursor-pointer border-dashed border-blue-400 text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/50 hover:text-blue-800"
                    onClick={() => {
                      const keyToAdd = findKeyByTranslation(categoryInput.trim()); // Ensure we add the canonical key if it matches one
                      if (keyToAdd) { // Add only if non-empty after trim
                        toggleCategory(keyToAdd);
                        setCategoryInput(""); // Clear input after adding
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        const keyToAdd = findKeyByTranslation(categoryInput.trim());
                        if (keyToAdd) {
                          toggleCategory(keyToAdd);
                          setCategoryInput("");
                        }
                      }
                    }}
                    tabIndex={0}
                    role="button"
                  >
                    + {categoryInput.trim()}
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
