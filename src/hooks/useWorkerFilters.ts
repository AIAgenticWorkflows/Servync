import { useState, useCallback } from 'react';
import type { Worker } from '../types/worker'; // Assuming Worker type is defined
import type { TFunction } from 'i18next'; // Or whatever type your t function is

// These constants are moved here as they are specific to worker filtering.
const skillKeys = [
  "Plumbing", "Electrical", "Cleaning", "Handyman", "Gardening",
  "Painting", "Moving", "Carpentry", "Solar Installation", "HVAC", "Cooking" // Added Cooking
];

const professionToSkill: Record<string, string> = {
  // --- ENGLISH ---
  plumber: "Plumbing",
  plumbing: "Plumbing",
  electrician: "Electrical",
  cleaning: "Cleaning",
  cleaner: "Cleaning",
  handyman: "Handyman",
  gardener: "Gardening",
  gardening: "Gardening",
  painter: "Painting",
  painting: "Painting",
  mover: "Moving",
  move: "Moving",
  moving: "Moving",
  carpenter: "Carpentry",
  carpentry: "Carpentry",
  "solar installer": "Solar Installation",
  "solar installation": "Solar Installation",
  hvac: "HVAC",
  "ac repair": "HVAC",
  cook: "Cooking",
  cooking: "Cooking",
  // --- FRENCH ---
  plombier: "Plumbing",
  plomberie: "Plumbing",
  "réparer": "Handyman",
  "réparation": "Handyman",
  électricien: "Electrical",
  électricité: "Electrical",
  nettoyer: "Cleaning",
  nettoyage: "Cleaning",
  femme_de_menage: "Cleaning",
  "femme de ménage": "Cleaning",
  jardinier: "Gardening",
  jardinage: "Gardening",
  peindre: "Painting",
  peinture: "Painting",
  peintre: "Painting",
  déménager: "Moving",
  "déménagement": "Moving",
  déplacer: "Moving",
  menuisier: "Carpentry",
  menuiserie: "Carpentry",
  "installation solaire": "Solar Installation",
  solaire: "Solar Installation",
  "installer panneaux": "Solar Installation",
  cvc: "HVAC",
  "climatisation": "HVAC",
  "réparer clim": "HVAC",
  cuisinier: "Cooking",
  cuisiner: "Cooking",
  cuisine: "Cooking",
};

const cityToCountry: Record<string, string> = {
  "quatre bornes": "mauritius",
  "curepipe": "mauritius",
  "phoenix": "mauritius",
  // Add more as you expand!
};

export const useWorkerFilters = (initialWorkers: Worker[], t: TFunction) => {
  const [workerSearchTerm, setWorkerSearchTerm] = useState('');
  const [workerSelectedSkills, setWorkerSelectedSkills] = useState<string[]>([]);
  const [workerLocation, setWorkerLocation] = useState('');

  const handleWorkerSearch = useCallback((searchTerm: string, selectedSkills: string[], location: string) => {
    setWorkerSearchTerm(searchTerm);
    setWorkerSelectedSkills(selectedSkills);
    setWorkerLocation(location);
  }, []);

  const extractSkillKeyFromSentence = useCallback((sentence: string): string | null => {
    const lower = sentence.toLowerCase();
    for (const prof in professionToSkill) {
      const re = new RegExp(`\\b${prof}\\b`, "i");
      if (re.test(lower)) {
        return professionToSkill[prof];
      }
    }
    for (const key of skillKeys) {
      if (
        lower.includes(key.toLowerCase()) ||
        lower.includes(t(key).toLowerCase()) // t function for translation
      ) {
        return key;
      }
    }
    const words = lower.split(/[\s,;.]+/);
    for (const word of words) {
      for (const prof in professionToSkill) {
        if (
          prof === word ||
          prof.replace(/s$/, "") === word.replace(/s$/, "")
        ) {
          return professionToSkill[prof];
        }
      }
      for (const key of skillKeys) {
        if (
          key.toLowerCase() === word ||
          key.toLowerCase().replace(/s$/, "") === word.replace(/s$/, "") ||
          t(key).toLowerCase() === word ||
          t(key).toLowerCase().replace(/s$/, "") === word.replace(/s$/, "")
        ) {
          return key;
        }
      }
    }
    return null;
  }, [t]);

  const filterWorkers = useCallback((workersToFilter: Worker[]): Worker[] => {
    const mappedSkillFromText = workerSearchTerm ? extractSkillKeyFromSentence(workerSearchTerm) : null;

    return workersToFilter.filter(worker => {
      if (!workerSearchTerm && workerSelectedSkills.length === 0 && !workerLocation) {
        return true;
      }

      let searchMatch = true;
      if (workerSearchTerm) {
        if (mappedSkillFromText) {
          searchMatch = worker.skills.some(
            (workerSkill: string) =>
              workerSkill.toLowerCase() === mappedSkillFromText.toLowerCase() ||
              workerSkill.toLowerCase().includes(mappedSkillFromText.toLowerCase())
          );
        } else {
          searchMatch =
            worker.skills.some((skill: string) =>
              skill.toLowerCase().includes(workerSearchTerm.toLowerCase())
            ) ||
            (worker.name && worker.name.toLowerCase().includes(workerSearchTerm.toLowerCase()));
        }
      }

      const skillsToCheck = [...workerSelectedSkills];
      if (mappedSkillFromText && !skillsToCheck.includes(mappedSkillFromText)) {
        skillsToCheck.push(mappedSkillFromText);
      }

      const skillsMatch =
        skillsToCheck.length === 0 ||
        skillsToCheck.some(selectedSkill =>
          worker.skills.some(
            (workerSkill: string) =>
              workerSkill.toLowerCase() === selectedSkill.toLowerCase() ||
              workerSkill.toLowerCase().includes(selectedSkill.toLowerCase())
          )
        );

      let locationMatch = true;
      if (workerLocation) {
        const workerLocStr = (worker.location || "").toLowerCase();
        const searchLocStr = workerLocation.toLowerCase().trim();
        locationMatch = workerLocStr.includes(searchLocStr) || searchLocStr.includes(workerLocStr);
        const mappedCountry = cityToCountry[workerLocStr] || '';
        if (!locationMatch && mappedCountry && mappedCountry === searchLocStr) {
          locationMatch = true;
        }
        if (!locationMatch && Object.keys(cityToCountry).some(city => city === searchLocStr && workerLocStr === city)) {
          locationMatch = true;
        }
      }
      return searchMatch && skillsMatch && locationMatch;
    });
  }, [workerSearchTerm, workerSelectedSkills, workerLocation, extractSkillKeyFromSentence]);

  const filteredWorkers = filterWorkers(initialWorkers);

  return {
    workerSearchTerm,
    setWorkerSearchTerm,
    workerSelectedSkills,
    setWorkerSelectedSkills,
    workerLocation,
    setWorkerLocation,
    handleWorkerSearch,
    filteredWorkers, // These are filtered by term, skills, location but NOT by swiped status
  };
};

// Define a placeholder Worker type if not available globally
// export type Worker = {
//   id: number | string;
//   name: string;
//   skills: string[];
//   location: string;
//   // Add other properties as needed from mockWorkers or your actual data structure
//   rating?: number;
//   completedJobs?: number;
//   distance?: string;
//   hourlyRate?: string;
//   avatar?: string;
//   lastJob?: string;
//   verified?: boolean;
//   responseTime?: string;
// };
