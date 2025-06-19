import { useState } from 'react'; // useEffect removed
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
// Import custom hooks
import { useAuth } from '@/hooks/useAuth';
import { useJobs } from '@/hooks/useJobs';
import { useWorkerFilters } from '@/hooks/useWorkerFilters';
import { useSwipe } from '@/hooks/useSwipe';
import { Badge } from '@/components/ui/badge';
import ServiceCard from '@/components/ServiceCard';
import WorkerCard from '@/components/WorkerCard';
import WorkerSearch from '@/components/WorkerSearch';
import MatchesDashboard from '@/components/MatchesDashboard';
import WorkerProfileEditButton from "@/components/WorkerProfileEditButton";
import { Users, Briefcase, Heart, LogOut, Loader2 } from 'lucide-react'; // Added Loader2
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useTranslate } from '@/utils/translate';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { User as UserIcon } from 'lucide-react'; // alias the icon import
import NavCTAButtons from "@/components/NavCTAButtons"; // NEW

// Import View Components
import BrowseWorkersView from '@/components/views/BrowseWorkersView';
import BrowseJobsView from '@/components/views/BrowseJobsView';

const Index = () => {
  const { user, loading: authLoading } = useAuth(); // Renamed loading to authLoading
  const { realJobs, isLoadingJobs, error: jobsError, fetchJobs: fetchJobsFromHook } = useJobs(); // Get isLoadingJobs and jobsError
  const t = useTranslate();

  // Mock data for workers (remains here for now, passed to hook)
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

  const {
    workerSearchTerm,
    // setWorkerSearchTerm, // Not directly used in Index.tsx if WorkerSearch handles its own state via onSearchChange
    workerSelectedSkills,
    // setWorkerSelectedSkills, // Same as above
    workerLocation,
    // setWorkerLocation, // Same as above
    handleWorkerSearch,
    filteredWorkers: filteredWorkersFromHook
  } = useWorkerFilters(mockWorkers, t);

  const {
    swipedJobs,
    swipedWorkers,
    handleJobSwipe,
    handleWorkerSwipe
  } = useSwipe(); // Initialize useSwipe hook

  const [userType, setUserType] = useState<'customer' | 'worker'>('customer');
  const [currentView, setCurrentView] = useState<'browse' | 'matches' | 'my-jobs'>('browse');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Plumbing', 'Electrical', 'Cleaning', 'Handyman']);
  // workerSearchTerm, workerSelectedSkills, workerLocation states are now from useWorkerFilters
  // swipedJobs and swipedWorkers states are now from useSwipe hook
  // const [realJobs, setRealJobs] = useState<any[]>([]); // realJobs is now from useJobs
  const [jobPrefLocation, setJobPrefLocation] = useState<string>(""); // New state for job preference location
  // workerLocation state is now from useWorkerFilters
  const [workerPage, setWorkerPage] = useState(1);
  const workersPerPage = 3; // how many workers per page
  const { toast } = useToast();
  // t is already defined above

  // useEffect for auth state listener is removed (now in useAuth.ts)
  // useEffect for fetching jobs is removed (now in useJobs.ts)
  // fetchJobs function is removed (now in useJobs.ts)
  // extraMockJobs array is removed (now in useJobs.ts)
  // workerSearchTerm, workerSelectedSkills, workerLocation states are now from useWorkerFilters hook.
  // handleWorkerSearch function is now from useWorkerFilters hook.
  // filterWorkers, extractSkillKeyFromSentence, skillKeys, professionToSkill, cityToCountry are moved to useWorkerFilters hook.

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

  // The mockWorkers array is defined above where useWorkerFilters is initialized.
  // This redundant declaration will be removed.

  // Filtering jobs uses English keys (selectedCategories -> job.category)
  // Show all jobs if no categories are selected
  // swipedJobs is now from useSwipe()
  const filteredJobs = realJobs.filter(job =>
    (selectedCategories.length === 0 || selectedCategories.includes(job.category)) &&
    !swipedJobs.includes(job.id)
  );

  // availableWorkers now uses filteredWorkersFromHook and then applies swipedWorkers filter
  // swipedWorkers is now from useSwipe()
  const availableWorkers = filteredWorkersFromHook.filter(worker => !swipedWorkers.includes(worker.id));

  // handleJobSwipe and handleWorkerSwipe are now from useSwipe()

  // Logic to handle paged workers display for customers
  const paginatedWorkers = (() => {
    const all = availableWorkers; // Use the new availableWorkers list
    const start = (workerPage - 1) * workersPerPage;
    return all.slice(start, start + workersPerPage);
  })();

  const totalFilteredWorkers = availableWorkers.length;
  const totalWorkerPages = Math.max(Math.ceil(totalFilteredWorkers / workersPerPage), 1);

  // Combined loading state for initial page load (auth)
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background"> {/* Changed to use theme background */}
      {/* Header */}
      <div className="bg-card shadow-sm border-b"> {/* Changed to use card background */}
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
                  className="flex items-center gap-1 truncate" // Added truncate
                >
                  <Users className="w-4 h-4" />
                  {t('Client')}
                </Button>
                <Button
                  variant={userType === 'worker' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setUserType('worker')}
                  className="flex items-center gap-1 truncate" // Added truncate
                >
                  <Briefcase className="w-4 h-4" />
                  {t('Travailleur')}
                </Button>
              </div>
              
              {/* Profile edit (worker only & logged in) */}
              {user && userType === 'worker' && (
                <WorkerProfileEditButton userId={user.id} />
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
                  className="truncate" // Added truncate
                >
                  {t('Login')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Responsive CTA/navigation bar */}
      <div className="max-w-md mx-auto px-4 py-3">
        <NavCTAButtons
          userType={userType}
          currentView={currentView}
          setCurrentView={setCurrentView}
          onMatchesClick={handleMatchesClick}
          onMyJobsClick={handleMyJobsClick}
          showPostJob={user && userType === "customer" && currentView !== "matches"}
          onPostJobClick={fetchJobsFromHook} // Changed to fetchJobsFromHook
        />
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 pb-8">
        {currentView === 'browse' ? (
          userType === 'customer' ? (
            <BrowseWorkersView
              onWorkerSearchChange={handleWorkerSearch}
              workerLocation={workerLocation}
              paginatedWorkers={paginatedWorkers}
              onWorkerSwipe={handleWorkerSwipe}
              totalWorkerPages={totalWorkerPages}
              workerPage={workerPage}
              setWorkerPage={setWorkerPage}
              t={t}
              isLoading={authLoading} // Using authLoading as a proxy for worker loading
            />
          ) : ( // userType === 'worker'
            // isLoadingJobs is handled by BrowseJobsView now, jobsError is handled here
            jobsError ? (
              <div className="text-center py-10 text-red-600">
                <p>{t("Error loading jobs. Please try again.")}</p>
              </div>
            ) : (
              <BrowseJobsView
                selectedCategories={selectedCategories}
                onCategoriesChange={setSelectedCategories}
                jobPrefLocation={jobPrefLocation}
                onJobPrefLocationChange={setJobPrefLocation}
                filteredJobs={filteredJobs}
                onJobSwipe={handleJobSwipe}
                t={t}
                isLoading={isLoadingJobs}
              />
            )
            // The erroneous loading div that was here has been removed.
          )
        ) : currentView === 'my-jobs' ? (
          user ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">{t('My Jobs')}</h3>
              {realJobs // realJobs from useJobs hook
                .filter(job => job.user_id === user.id) // Changed to job.user_id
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
