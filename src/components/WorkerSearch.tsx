
import { useState, useEffect, useCallback } from 'react'; // Added useCallback
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Search, X, ChevronDown, ChevronUp } from 'lucide-react'; // Added Chevron icons
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible'; // Added Collapsible
import LocationSearchInput from './LocationSearchInput';
import { useTranslate } from '@/utils/translate';

interface WorkerSearchProps {
  onSearchChange: (searchTerm: string, selectedSkills: string[], location: string) => void;
  location?: string;
}

const skillKeys = [
  "Plumbing", "Electrical", "Cleaning", "Handyman", "Gardening", 
  "Painting", "Moving", "Carpentry", "Solar Installation", "HVAC"
];

const WorkerSearch = ({ onSearchChange, location = "" }: WorkerSearchProps) => {
  const [inputText, setInputText] = useState(''); // Renamed from searchTerm for immediate input
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [searchLocation, setSearchLocation] = useState(location);
  const [isSkillsOpen, setIsSkillsOpen] = useState(false); // State for Collapsible
  const t = useTranslate();

  // Send all changes upward, always using canonical keys for skills
  // Wrapped in useCallback to stabilize its reference for useEffect
  // MOVED UP: Defined before useEffect that uses it.
  const propagateSearch = useCallback((nextTerm: string, nextSkills: string[], nextLocation: string) => {
    onSearchChange(nextTerm, nextSkills, nextLocation);
  }, [onSearchChange]);

  // Debounce effect for search term, and also reacts to skill/location changes
  useEffect(() => {
    const handler = setTimeout(() => {
      propagateSearch(inputText, selectedSkills, searchLocation);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [inputText, selectedSkills, searchLocation, propagateSearch]); // Added propagateSearch

  // When searching, if user enters a translated skill, map it back to the English key if possible.
  const findKeyByTranslation = (input: string) => {
    const lower = input.trim().toLowerCase();
    for (const key of skillKeys) {
      if (t(key).toLowerCase() === lower || key.toLowerCase() === lower) {
        return key;
      }
    }
    return input; // fallback: could be free text
  };

  // Send all changes upward, always using canonical keys for skills
  // Wrapped in useCallback to stabilize its reference for useEffect
  const propagateSearch = useCallback((nextTerm: string, nextSkills: string[], nextLocation: string) => {
    onSearchChange(nextTerm, nextSkills, nextLocation);
  }, [onSearchChange]);

  // Handles immediate input change for the text field
  const handleInputChange = (value: string) => {
    setInputText(value);
    // Actual search propagation is debounced via useEffect
  };

  const toggleSkill = (clickedSkillKeyOrLabel: string) => {
    // Always map to canonical key if user clicks a translated label
    const key = findKeyByTranslation(clickedSkillKeyOrLabel);
    const newSkills = selectedSkills.includes(key)
      ? selectedSkills.filter(s => s !== key)
      : [...selectedSkills, key];
    setSelectedSkills(newSkills);
    // propagateSearch is called by useEffect due to selectedSkills change
  };

  const clearSearch = () => {
    setInputText(''); // Clear immediate input
    setSelectedSkills([]);
    setSearchLocation('');
    // propagateSearch is called by useEffect due to state changes
    // For an absolutely immediate clear action, also call it here:
    onSearchChange('', [], '');
  };

  const handleLocationChange = (loc: string) => {
    setSearchLocation(loc);
    // propagateSearch is called by useEffect due to searchLocation change
  };

  const hasActiveFilters = inputText || selectedSkills.length > 0 || searchLocation;

  return (
    <Card className="p-4 space-y-4">
      <div className="space-y-2">
        <Label htmlFor="worker-search">{t("What type of worker do you need?")}</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            id="worker-search"
            type="text"
            placeholder={t("e.g., I want a plumber, need electrician, cleaning help...")}
            value={inputText} // Bind value to inputText
            onChange={(e) => handleInputChange(e.target.value)} // Use new handler
            className="pl-10"
          />
        </div>
      </div>

      <Collapsible open={isSkillsOpen} onOpenChange={setIsSkillsOpen} className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>{t("Filter by Skills")}</Label>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="w-9 p-0">
              {isSkillsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              <span className="sr-only">{isSkillsOpen ? t("Hide skills") : t("Show skills")}</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {skillKeys.map((skillKey) => (
              <Badge
                key={skillKey}
                variant={selectedSkills.includes(skillKey) ? 'default' : 'outline'}
                className={`cursor-pointer hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
                  ${selectedSkills.includes(skillKey) ? 'bg-blue-100 text-blue-800 border-blue-300' : 'bg-gray-100 text-gray-800 border-gray-300'}`}
                onClick={() => toggleSkill(skillKey)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault(); // Prevent space from scrolling
                    toggleSkill(skillKey);
                  }
                }}
                tabIndex={0}
                role="checkbox"
                aria-checked={selectedSkills.includes(skillKey)}
              >
                {t(skillKey)}
              </Badge>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      <div>
        <Label>{t("Location")}</Label>
        <LocationSearchInput value={searchLocation} onChange={handleLocationChange} />
      </div>

      {hasActiveFilters && (
        <div className="flex flex-col items-end mt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={clearSearch}
            className="flex items-center gap-2"
          >
            <X className="w-4 h-4" />
            {t("Clear filters")}
          </Button>
        </div>
      )}

      {hasActiveFilters && (
        <div className="text-sm text-gray-600 mt-2 space-y-1">
          <p className="font-medium">{t("Active Filters:")}</p>
          <ul className="list-disc list-inside pl-2">
            {inputText && (
              <li>{t("Search Term:")} <span className="italic">"{inputText}"</span></li>
            )}
            {selectedSkills.length > 0 && (
              <li>{t("Skills:")} {selectedSkills.map(s => t(s)).join(', ')}</li>
            )}
            {searchLocation && (
              <li>{t("Location:")} <span className="italic">{searchLocation}</span></li>
            )}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default WorkerSearch;
