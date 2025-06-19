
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
  const toggleCategory = (inputKey: string, isCustomAdd: boolean = false) => {
    const key = findKeyByTranslation(inputKey); // inputKey here is the value from input or a known key
    const isActuallyKnown = CATEGORIES.some(cat => cat.toLowerCase() === key.toLowerCase() || t(cat).toLowerCase() === key.toLowerCase());

    if (selectedCategories.includes(key)) {
      onCategoriesChange(selectedCategories.filter((c) => c !== key));
    } else {
      onCategoriesChange([...selectedCategories, key]);
      // If it was a custom add (from the special badge) and the input matches what's being added, clear input
      // Or if user types a known category and clicks the suggestion badge for it.
      if ((isCustomAdd && inputKey === categoryInput) || (isActuallyKnown && inputKey === categoryInput)) {
        setCategoryInput("");
      }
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
                className="border rounded px-3 py-2 w-full text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
                  className={`focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer ${
                    selectedCategories.includes(categoryKey)
                      ? "bg-blue-100 text-blue-800 border-blue-300"
                      : "hover:bg-gray-100 dark:hover:bg-gray-700"
                  } border`}
                  onClick={() => toggleCategory(categoryKey)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleCategory(categoryKey);
                    }
                  }}
                  tabIndex={0}
                  role="checkbox"
                  aria-checked={selectedCategories.includes(categoryKey)}
                >
                  {t(categoryKey)}
                </Badge>
              ))}
              {categoryInput &&
                !CATEGORIES.some( // Ensure it's truly custom and not just a typed version of an existing category
                  cat => cat.toLowerCase() === categoryInput.trim().toLowerCase() || t(cat).toLowerCase() === categoryInput.trim().toLowerCase()
                ) && (
                  <Badge
                    variant="outline" // Keep outline for the "add new"
                    className="focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-pointer border-dashed border-blue-500 text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/50"
                    onClick={() => toggleCategory(categoryInput.trim(), true)} // Pass true for isCustomAdd
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleCategory(categoryInput.trim(), true);
                      }
                    }}
                    tabIndex={0}
                    role="button" // This badge acts more like a button to add a new category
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
