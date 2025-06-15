import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ServiceCard from '@/components/ServiceCard';
import WorkerCard from '@/components/WorkerCard';
import JobPreferences from '@/components/JobPreferences';
import WorkerSearch from '@/components/WorkerSearch';
import MatchesDashboard from '@/components/MatchesDashboard';
import PostJobModal from '@/components/PostJobModal';
import WorkerProfileEditModal from '@/components/WorkerProfileEditModal';
import { Users, Briefcase, Heart, LogOut } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { User } from '@supabase/supabase-js';
import { useToast } from '@/hooks/use-toast';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useTranslate } from '@/utils/translate';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { User as UserIcon } from 'lucide-react'; // alias the icon import

const Index = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [userType, setUserType] = useState<'customer' | 'worker'>('customer');
  const [currentView, setCurrentView] = useState<'browse' | 'matches' | 'my-jobs'>('browse');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Plumbing', 'Electrical', 'Cleaning', 'Handyman']);
  const [workerSearchTerm, setWorkerSearchTerm] = useState('');
  const [workerSelectedSkills, setWorkerSelectedSkills] = useState<string[]>([]);
  const [swipedJobs, setSwipedJobs] = useState<number[]>([]);
  const [swipedWorkers, setSwipedWorkers] = useState<number[]>([]);
  const [realJobs, setRealJobs] = useState<any[]>([]);
  const [jobPrefLocation, setJobPrefLocation] = useState<string>(""); // New state for job preference location
  const [workerLocation, setWorkerLocation] = useState(""); // state for location filter
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [workerPage, setWorkerPage] = useState(1);
  const workersPerPage = 3; // how many workers per page
  const { toast } = useToast();
  const t = useTranslate();

  // ADDITIONAL MOCK JOBS for testing and pagination
  const extraMockJobs = [
    {
      id: 201,
      title: "Fix leaking kitchen sink",
      location: "Rose Hill",
      price: "Rs 1200",
      duration: "2 hours",
      category: "Plumbing",
      description: "The kitchen sink is leaking and needs urgent fixing.",
      media_urls: [],
      urgency: "Urgent",
      date_time: "Tuesday 4pm"
    },
    {
      id: 202,
      title: "Paint bedroom",
      location: "Vacoas",
      price: "Rs 4500",
      duration: "6 hours",
      category: "Handyman",
      description: "Repaint a medium-sized bedroom. Paint and materials provided.",
      media_urls: [],
      urgency: "Flexible",
      date_time: "Saturday"
    },
    {
      id: 203,
      title: "Install solar water heater",
      location: "Quatre Bornes",
      price: "Rs 8000",
      duration: "1 day",
      category: "Electrical",
      description: "Need a qualified electrician to install a solar water heater.",
      media_urls: [],
      urgency: "Within 1 week",
      date_time: "Next Monday"
    },
    {
      id: 204,
      title: "Deep clean office",
      location: "Port Louis",
      price: "Rs 3500",
      duration: "4 hours",
      category: "Cleaning",
      description: "Full deep cleaning of a small office space, including carpet.",
      media_urls: [],
      urgency: "Flexible",
      date_time: "Friday morning"
    },
    {
      id: 205,
      title: "Fix garden fence",
      location: "Curepipe",
      price: "Rs 2500",
      duration: "5 hours",
      category: "Handyman",
      description: "Several fence posts need to be repaired or replaced.",
      media_urls: [],
      urgency: "Not urgent",
      date_time: "End of month"
    },
    {
      id: 206,
      title: "Replace bathroom lights",
      location: "Phoenix",
      price: "Rs 600",
      duration: "45 min",
      category: "Electrical",
      description: "Replace two broken lights and check wiring.",
      media_urls: [],
      urgency: "Soon",
      date_time: "Tomorrow evening"
    },
    {
      id: 207,
      title: "Move furniture",
      location: "Ebene",
      price: "Rs 2000",
      duration: "3 hours",
      category: "Handyman",
      description: "Assistance needed to move furniture between rooms.",
      media_urls: [],
      urgency: "Flexible",
      date_time: "This weekend"
    },
    {
      id: 208,
      title: "Spring clean apartment",
      location: "Rose Hill",
      price: "Rs 2500",
      duration: "5 hours",
      category: "Cleaning",
      description: "Full spring cleaning of two bedroom apartment.",
      media_urls: [],
      urgency: "Flexible",
      date_time: "Next week"
    },
    {
      id: 209,
      title: "Install light fixtures",
      location: "Curepipe",
      price: "Rs 1200",
      duration: "1 hour",
      category: "Electrical",
      description: "Install new light fixtures in 3 rooms.",
      media_urls: [],
      urgency: "Flexible",
      date_time: "Wednesday"
    },
    {
      id: 210,
      title: "Mow lawn",
      location: "Vacoas",
      price: "Rs 700",
      duration: "1 hour",
      category: "Handyman",
      description: "Need lawn mowing and some basic gardening.",
      media_urls: [],
      urgency: "Not urgent",
      date_time: "This Friday"
    },
  ];

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    // Fetch real jobs from database
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching jobs:', error);
      // If DB call fails, fall back to mock data to allow UI development
      setRealJobs([...extraMockJobs]);
    } else {
      // Add mock jobs (unless there are collisions)
      // Prioritize unique IDs to not clash with real DB jobs (DB should use UUID)
      setRealJobs([...(data || []), ...extraMockJobs]);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({
        title: "Error",
        description: "Failed to log out. Please try again.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Logged out successfully.",
      });
    }
  };

  const handleMatchesClick = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please log in to view your matches.",
        variant: "destructive",
      });
      return;
    }
    setCurrentView('matches');
  };

  const handleMyJobsClick = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please log in to view your jobs.",
        variant: "destructive",
      });
      return;
    }
    setCurrentView('my-jobs');
  };

  // Mock data for workers (keeping existing mock data)
  const mockWorkers = [
    {
      id: 1,
      name: "Raj Patel",
      rating: 4.8,
      completedJobs: 127,
      skills: ["Plumbing", "Basic Electrical"],
      location: "Quatre Bornes",
      distance: "0.8 km",
      hourlyRate: "Rs 400/hr",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      lastJob: "Fixed bathroom shower - 2 days ago",
      verified: true,
      responseTime: "Usually responds within 30 min"
    },
    {
      id: 2,
      name: "Sarah Chen",
      rating: 4.9,
      completedJobs: 89,
      skills: ["House Cleaning", "Office Cleaning"],
      location: "Curepipe",
      distance: "1.2 km",
      hourlyRate: "Rs 350",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&h=200&fit=crop&crop=face",
      lastJob: "Deep cleaned 3-bedroom house - 1 day ago",
      verified: true,
      responseTime: "Usually responds within 15 min"
    },
    {
      id: 3,
      name: "Ahmed Hassan",
      rating: 4.7,
      completedJobs: 156,
      skills: ["Electrical", "Solar Installation"],
      location: "Phoenix",
      distance: "2.1 km",
      hourlyRate: "Rs 500/hr",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      lastJob: "Installed ceiling fans - 3 hours ago",
      verified: true,
      responseTime: "Usually responds within 1 hour"
    },
    // Additional mock workers to test pagination and navigation:
    {
      id: 4,
      name: "Emily Thomas",
      rating: 4.6,
      completedJobs: 47,
      skills: ["Gardening", "Landscaping"],
      location: "Vacoas",
      distance: "3.2 km",
      hourlyRate: "Rs 300/hr",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
      lastJob: "Garden maintenance - 6 days ago",
      verified: false,
      responseTime: "Usually responds within 4 hours"
    },
    {
      id: 5,
      name: "Jean-David Pascal",
      rating: 4.3,
      completedJobs: 19,
      skills: ["Handyman", "Painting"],
      location: "Rose Hill",
      distance: "4.3 km",
      hourlyRate: "Rs 250/hr",
      avatar: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=200&h=200&fit=crop&crop=face",
      lastJob: "Apartment paint job - 4 days ago",
      verified: true,
      responseTime: "Usually responds within 6 hours"
    },
    {
      id: 6,
      name: "Fatima Dar",
      rating: 4.9,
      completedJobs: 80,
      skills: ["Cooking", "Cleaning"],
      location: "Port Louis",
      distance: "6.9 km",
      hourlyRate: "Rs 400/hr",
      avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&h=200&fit=crop&crop=face",
      lastJob: "Catered birthday event - 1 week ago",
      verified: false,
      responseTime: "Usually responds within 45 min"
    },
    // --- NEW MOVING WORKER BELOW ---
    {
      id: 7,
      name: "Samuel Mover",
      rating: 4.5,
      completedJobs: 62,
      skills: ["Moving", "Handyman"],
      location: "Ebene",
      distance: "2.4 km",
      hourlyRate: "Rs 350/hr",
      avatar: "https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?w=200&h=200&fit=crop&crop=face",
      lastJob: "Helped move an office - 3 days ago",
      verified: true,
      responseTime: "Usually responds within 1 hour"
    }
    // Add more as needed...
  ];

  // Mapping from city names to countries for location search
  const cityToCountry: Record<string, string> = {
    "quatre bornes": "mauritius",
    "curepipe": "mauritius",
    "phoenix": "mauritius",
    // Add more as you expand!
  };

  const skillKeys = [
    "Plumbing", "Electrical", "Cleaning", "Handyman", "Gardening", 
    "Painting", "Moving", "Carpentry", "Solar Installation", "HVAC"
  ];

  // Helper mappings for text -> skill keys
  // Add common synonyms and profession words that map to skillKeys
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

  const handleWorkerSearch = (searchTerm: string, selectedSkills: string[], location: string) => {
    setWorkerSearchTerm(searchTerm);
    setWorkerSelectedSkills(selectedSkills);
    setWorkerLocation(location);
  };

  // Updated to allow broader location matching by tokenizing location strings:
  // If any word in search location appears in worker location (or vice versa), it's considered a match
  const filterWorkers = (workers: any[]) => {
    // Helper to find if the search text matches a known skill
    const canonicalSkillKeys = [...skillKeys];

    // Improved: semantic mapping from sentence to skill, using the above dictionary and combined logic
    const extractSkillKeyFromSentence = (sentence: string): string | null => {
      const lower = sentence.toLowerCase();

      // Try to find explicit profession/skill words as full phrase (as before)
      for (const prof in professionToSkill) {
        const re = new RegExp(`\\b${prof}\\b`, "i");
        if (re.test(lower)) {
          return professionToSkill[prof];
        }
      }
      // Try to find canonical skill in sentence (as before)
      for (const key of canonicalSkillKeys) {
        if (
          lower.includes(key.toLowerCase()) ||
          lower.includes(t(key).toLowerCase())
        ) {
          return key;
        }
      }
      // New: check individual words for mapping to either professionToSkill or canonical skill
      const words = lower.split(/[\s,;.]+/);
      for (const word of words) {
        // First, check profession/synonym mapping
        for (const prof in professionToSkill) {
          if (
            prof === word || // match exact word
            prof.replace(/s$/, "") === word.replace(/s$/, "")
          ) {
            return professionToSkill[prof];
          }
        }
        // Then, check canonical skills by word
        for (const key of canonicalSkillKeys) {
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
    };

    // Determine if search term matches a known skill
    const mappedSkillFromText = workerSearchTerm ? extractSkillKeyFromSentence(workerSearchTerm) : null;
    if (workerSearchTerm) {
      console.log('Search term:', workerSearchTerm, 'Mapped skill:', mappedSkillFromText);
    }

    const filtered = workers.filter(worker => {
      // If no search criteria, show all workers
      if (
        !workerSearchTerm &&
        workerSelectedSkills.length === 0 &&
        !workerLocation
      ) {
        return true;
      }

      // Search term logic: if it maps to a skill, match if worker has it
      let searchMatch = true;
      if (workerSearchTerm) {
        if (mappedSkillFromText) {
          // The text is interpreted as a skill
          const hasSkill = worker.skills.some(
            (workerSkill: string) =>
              workerSkill.toLowerCase() === mappedSkillFromText.toLowerCase() ||
              workerSkill.toLowerCase().includes(mappedSkillFromText.toLowerCase())
          );
          if (!hasSkill) {
            console.log(`[MISMATCH] ${worker.name} does not have skill`, mappedSkillFromText, 'skills:', worker.skills);
          }
          searchMatch = hasSkill;
        } else {
          // Fallback to default substring logic for name/skills
          searchMatch =
            worker.skills.some((skill: string) =>
              skill.toLowerCase().includes(workerSearchTerm.toLowerCase())
            ) ||
            worker.name.toLowerCase().includes(workerSearchTerm.toLowerCase());
        }
      }

      const skillsToCheck = [...workerSelectedSkills];
      // If search term mapped to a skill, pretend it was also selected as a skill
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

        locationMatch =
          workerLocStr.includes(searchLocStr) || searchLocStr.includes(workerLocStr);

        const mappedCountry = cityToCountry[workerLocStr] || '';
        if (!locationMatch && mappedCountry && mappedCountry === searchLocStr) {
          locationMatch = true;
        }
        if (
          !locationMatch &&
          Object.keys(cityToCountry).some(
            city => city === searchLocStr && workerLocStr === city
          )
        ) {
          locationMatch = true;
        }
      }

      const result = searchMatch && skillsMatch && locationMatch;
      if (result) {
        console.log(`[MATCH] Worker: ${worker.name}`);
      }
      return result;
    });
    console.log('Filtered workers:', filtered.map(w => w.name));
    return filtered;
  };

  // Filtering jobs uses English keys (selectedCategories -> job.category)
  // Show all jobs if no categories are selected
  const filteredJobs = realJobs.filter(job =>
    (selectedCategories.length === 0 || selectedCategories.includes(job.category)) &&
    !swipedJobs.includes(job.id)
  );

  const availableWorkers = filterWorkers(mockWorkers.filter(worker => !swipedWorkers.includes(worker.id)));

  const handleJobSwipe = (direction: 'left' | 'right', jobId: number) => {
    setSwipedJobs(prev => [...prev, jobId]);
  };

  const handleWorkerSwipe = (direction: 'left' | 'right', workerId: number) => {
    setSwipedWorkers(prev => [...prev, workerId]);
  };

  // Logic to handle paged workers display for customers
  const paginatedWorkers = (() => {
    const all = filterWorkers(mockWorkers.filter(worker => !swipedWorkers.includes(worker.id)));
    const start = (workerPage - 1) * workersPerPage;
    return all.slice(start, start + workersPerPage);
  })();

  const totalFilteredWorkers = filterWorkers(mockWorkers.filter(worker => !swipedWorkers.includes(worker.id))).length;
  const totalWorkerPages = Math.max(Math.ceil(totalFilteredWorkers / workersPerPage), 1);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">{t('Servync')}</h1>
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <LanguageSwitcher />

              {/* User Type Toggle - Always visible */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <Button
                  variant={userType === 'customer' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setUserType('customer')}
                  className="flex items-center gap-1"
                >
                  <Users className="w-4 h-4" />
                  {t('Customer')}
                </Button>
                <Button
                  variant={userType === 'worker' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setUserType('worker')}
                  className="flex items-center gap-1"
                >
                  <Briefcase className="w-4 h-4" />
                  {t('Worker')}
                </Button>
              </div>
              
              {/* Profile edit (worker only & logged in) */}
              {user && userType === 'worker' && (
                <>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setShowProfileModal(true)}
                        className="flex items-center justify-center p-2"
                        aria-label={t('Update Profile')}
                      >
                        <UserIcon className="w-5 h-5" /> {/* updated icon usage */}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>{t('Update Profile')}</TooltipContent>
                  </Tooltip>
                  <WorkerProfileEditModal
                    userId={user.id}
                    open={showProfileModal}
                    setOpen={setShowProfileModal}
                  />
                </>
              )}

              {/* Login/Logout - Only show login button when not authenticated */}
              {user ? (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="p-2"
                  title={t("Logout")}
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={() => window.location.href = '/auth'}
                  size="sm"
                >
                  {t('Login')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="max-w-md mx-auto px-4 py-3">
        <div className="flex bg-white rounded-lg shadow-sm">
          <Button
            variant={currentView === 'browse' ? 'default' : 'ghost'}
            className="flex-1"
            onClick={() => setCurrentView('browse')}
          >
            {userType === 'customer' ? t('Find Workers') : t('Find Jobs')}
          </Button>
          {user && userType === 'customer' && (
            <Button
              variant={currentView === 'my-jobs' ? 'default' : 'ghost'}
              className="flex-1"
              onClick={handleMyJobsClick}
            >
              {t('My Jobs')}
            </Button>
          )}
          <Button
            variant={currentView === 'matches' ? 'default' : 'ghost'}
            className="flex-1 flex items-center gap-2"
            onClick={handleMatchesClick}
          >
            <Heart className="w-4 h-4" />
            {t('Matches')}
          </Button>
        </div>
      </div>

      {/* Post Job Button for Customers */}
      {user && userType === 'customer' && currentView !== 'matches' && (
        <div className="max-w-md mx-auto px-4 pb-4">
          <PostJobModal onJobPosted={fetchJobs} />
        </div>
      )}

      {/* Content */}
      <div className="max-w-md mx-auto px-4 pb-8">
        {currentView === 'browse' ? (
          <div className="space-y-4">
            {/* Worker Search for Customers */}
            {userType === 'customer' && (
              <WorkerSearch 
                onSearchChange={handleWorkerSearch}
                location={workerLocation}
              />
            )}

            {/* Job Preferences for Workers */}
            {userType === 'worker' && (
              <JobPreferences
                selectedCategories={selectedCategories}
                onCategoriesChange={setSelectedCategories}
                location={jobPrefLocation}
                onLocationChange={setJobPrefLocation}
              />
            )}

            <div className="text-center py-2">
              <p className="text-gray-600">
                {userType === 'customer' 
                  ? t('Swipe right to request a worker') 
                  : t('Swipe right to accept a job')
                }
              </p>
            </div>
            
            {userType === 'customer' ? (
              <div className="space-y-4">
                {paginatedWorkers.length > 0 ? (
                  paginatedWorkers.map((worker) => (
                    <WorkerCard 
                      key={worker.id} 
                      worker={worker} 
                      onSwipe={handleWorkerSwipe}
                    />
                  ))
                ) : (
                  <Card className="p-8 text-center">
                    <p className="text-gray-600">{t('No workers match your search')}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      {t('Try adjusting your search terms or clearing filters')}
                    </p>
                  </Card>
                )}
                {/* Paging control, only show if >1 page */}
                {totalWorkerPages > 1 && (
                  <div className="flex justify-center mt-4">
                    <nav className="flex gap-2" aria-label="Pagination">
                      <button
                        onClick={() => setWorkerPage(Math.max(workerPage - 1, 1))}
                        className={`px-3 py-2 rounded-md ${workerPage === 1 ? "bg-gray-300 text-gray-400 cursor-default" : "bg-white hover:bg-gray-100 text-gray-700"}`}
                        disabled={workerPage === 1}
                      >
                        &lt;
                      </button>
                      {[...Array(totalWorkerPages)].map((_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setWorkerPage(i + 1)}
                          className={`px-3 py-2 rounded-md ${workerPage === i + 1 ? "bg-blue-600 text-white" : "bg-white hover:bg-blue-50 text-blue-600"}`}
                        >
                          {i + 1}
                        </button>
                      ))}
                      <button
                        onClick={() => setWorkerPage(Math.min(workerPage + 1, totalWorkerPages))}
                        className={`px-3 py-2 rounded-md ${workerPage === totalWorkerPages ? "bg-gray-300 text-gray-400 cursor-default" : "bg-white hover:bg-gray-100 text-gray-700"}`}
                        disabled={workerPage === totalWorkerPages}
                      >
                        &gt;
                      </button>
                    </nav>
                  </div>
                )}
              </div>
            ) : (
              // Worker View
              // Display available jobs based on selected categories
              // No paging for jobs (not needed for now)
              <div className="space-y-4">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map((job) => (
                    <ServiceCard 
                      key={job.id} 
                      job={{
                        id: job.id,
                        title: job.title,
                        location: job.location || '',
                        price: job.price || '',
                        duration: job.duration || '',
                        category: job.category,
                        description: job.description || '',
                        images: job.media_urls || [],
                        urgency: job.urgency,
                        dateTime: job.date_time || ''
                      }} 
                      onSwipe={handleJobSwipe}
                    />
                  ))
                ) : (
                  <Card className="p-8 text-center">
                    <p className="text-gray-600">{t('No jobs match your preferences')}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      {t('Try adjusting your job preferences above')}
                    </p>
                  </Card>
                )}
              </div>
            )}
          </div>
        ) : currentView === 'my-jobs' ? (
          user ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">{t('My Jobs')}</h3>
              {realJobs
                .filter(job => job.customer_id === user.id)
                .map((job) => (
                  <Card key={job.id} className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold">{job.title}</h4>
                      <Badge variant={job.status === 'active' ? 'default' : 'secondary'}>
                        {job.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{job.description}</p>
                    <div className="flex gap-2 text-xs text-gray-500">
                      <span>{job.category}</span>
                      <span>•</span>
                      <span>{job.location}</span>
                      <span>•</span>
                      <span>{job.price}</span>
                    </div>
                  </Card>
                ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <h3 className="text-lg font-semibold mb-4">{t('Login Required')}</h3>
              <p className="text-gray-600 mb-4">
                {t('Please log in to view your posted jobs.')}
              </p>
              <Button onClick={() => window.location.href = '/auth'}>
                {t('Go to Login')}
              </Button>
            </Card>
          )
        ) : (
          user ? (
            <MatchesDashboard userType={userType} />
          ) : (
            <Card className="p-8 text-center">
              <h3 className="text-lg font-semibold mb-4">{t('Login Required')}</h3>
              <p className="text-gray-600 mb-4">
                {t('Please log in to view your matches and connect with workers.')}
              </p>
              <Button onClick={() => window.location.href = '/auth'}>
                {t('Go to Login')}
              </Button>
            </Card>
          )
        )}
      </div>
    </div>
  );
};

export default Index;
