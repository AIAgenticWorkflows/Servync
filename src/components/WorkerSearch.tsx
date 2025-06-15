
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Search, X } from 'lucide-react';

interface WorkerSearchProps {
  onSearchChange: (searchTerm: string, selectedSkills: string[]) => void;
}

const WorkerSearch = ({ onSearchChange }: WorkerSearchProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const availableSkills = [
    'Plumbing', 'Electrical', 'Cleaning', 'Handyman', 'Gardening', 
    'Painting', 'Moving', 'Carpentry', 'Solar Installation', 'HVAC'
  ];

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onSearchChange(value, selectedSkills);
  };

  const toggleSkill = (skill: string) => {
    const newSkills = selectedSkills.includes(skill)
      ? selectedSkills.filter(s => s !== skill)
      : [...selectedSkills, skill];
    
    setSelectedSkills(newSkills);
    onSearchChange(searchTerm, newSkills);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSelectedSkills([]);
    onSearchChange('', []);
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="space-y-2">
        <Label htmlFor="worker-search">What type of worker do you need?</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            id="worker-search"
            type="text"
            placeholder="e.g., I want a plumber, need electrician, cleaning help..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
          {(searchTerm || selectedSkills.length > 0) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Or select skills:</Label>
        <div className="flex flex-wrap gap-2">
          {availableSkills.map((skill) => (
            <Badge
              key={skill}
              variant={selectedSkills.includes(skill) ? 'default' : 'outline'}
              className="cursor-pointer hover:bg-blue-100"
              onClick={() => toggleSkill(skill)}
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      {(searchTerm || selectedSkills.length > 0) && (
        <div className="text-sm text-gray-600">
          Showing workers matching: {searchTerm && `"${searchTerm}"`}
          {searchTerm && selectedSkills.length > 0 && ' and '}
          {selectedSkills.length > 0 && selectedSkills.join(', ')}
        </div>
      )}
    </Card>
  );
};

export default WorkerSearch;
