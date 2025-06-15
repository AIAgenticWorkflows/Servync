
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Search, X } from 'lucide-react';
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
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [searchLocation, setSearchLocation] = useState(location);
  const t = useTranslate();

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
  const propagateSearch = (nextTerm: string, nextSkills: string[], nextLocation: string) => {
    // nextSkills should always be canonical keys (English)
    onSearchChange(nextTerm, nextSkills, nextLocation);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    propagateSearch(value, selectedSkills, searchLocation);
  };

  const toggleSkill = (clickedSkillKeyOrLabel: string) => {
    // Always map to canonical key if user clicks a translated label
    const key = findKeyByTranslation(clickedSkillKeyOrLabel);
    const newSkills = selectedSkills.includes(key)
      ? selectedSkills.filter(s => s !== key)
      : [...selectedSkills, key];
    setSelectedSkills(newSkills);
    propagateSearch(searchTerm, newSkills, searchLocation);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSelectedSkills([]);
    setSearchLocation('');
    propagateSearch('', [], '');
  };

  const handleLocationChange = (loc: string) => {
    setSearchLocation(loc);
    propagateSearch(searchTerm, selectedSkills, loc);
  };

  const hasActiveFilters = searchTerm || selectedSkills.length > 0 || searchLocation;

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
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>{t("Or select skills:")}</Label>
        <div className="flex flex-wrap gap-2">
          {skillKeys.map((skillKey) => (
            <Badge
              key={skillKey}
              variant={selectedSkills.includes(skillKey) ? 'default' : 'outline'}
              className={`cursor-pointer hover:bg-blue-100
                ${selectedSkills.includes(skillKey) ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}
              onClick={() => toggleSkill(skillKey)}
            >
              {t(skillKey)}
            </Badge>
          ))}
        </div>
      </div>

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
        <div className="text-sm text-gray-600 mt-2">
          {t("Showing workers matching:")} {searchTerm && `"${searchTerm}"`}
          {searchTerm && (selectedSkills.length > 0 || searchLocation) && ` ${t("and")} `}
          {selectedSkills.length > 0 && selectedSkills.map(s => t(s)).join(', ')}
          {(selectedSkills.length > 0 && searchLocation) && ` ${t("and")} `}
          {searchLocation && (<>{t("near")} <span className="font-medium">{searchLocation}</span></>)}
        </div>
      )}
    </Card>
  );
};

export default WorkerSearch;
