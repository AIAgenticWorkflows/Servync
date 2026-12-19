import { useState } from 'react'; // useEffect removed
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
// Import custom hooks
import { useAuth } from '@/hooks/useAuth';
import { useJobs } from '@/hooks/useJobs';
import { useWorkers } from '@/hooks/useWorkers';
import RequestWorkerDialog, { type RequestTarget } from '@/components/RequestWorkerDialog';
import { useNavigate } from 'react-router-dom';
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
import WorkerProfileStatus from '@/components/WorkerProfileStatus';
import NavCTAButtons from "@/components/NavCTAButtons"; // NEW

// Import View Components
import BrowseWorkersView from '@/components/views/BrowseWorkersView';
import BrowseJobsView from '@/components/views/BrowseJobsView';

const Index = () => {
  const { user, loading: authLoading } = useAuth(); // Renamed loading to authLoading
  const { realJobs, isLoadingJobs, error: jobsError, fetchJobs: fetchJobsFromHook } = useJobs(); // Get isLoadingJobs and jobsError
  const t = useTranslate();

  const { data: workers = [], isLoading: isLoadingWorkers, error: workersError } = useWorkers();
  const [requestTarget, setRequestTarget] = useState<RequestTarget | null>(null);
  const navigate = useNavigate();

  const {
    workerSearchTerm,
    // setWorkerSearchTerm, // Not directly used in Index.tsx if WorkerSearch handles its own state via onSearchChange
    workerSelectedSkills,
    // setWorkerSelectedSkills, // Same as above
    workerLocation,
    // setWorkerLocation, // Same as above
    handleWorkerSearch,
    filteredWorkers: filteredWorkersFromHook
  } = useWorkerFilters(workers, t);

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

  // Swipe left = skip. Swipe right = send a job request (sign-in needed).
  const onWorkerSwipe = (direction: 'left' | 'right', workerId: string) => {
    if (direction === 'left') {
      handleWorkerSwipe('left', workerId);
      return;
    }
    if (!user) {
      toast({ title: t('Login Required'), description: t('Please log in to send a request.') });
      navigate('/auth');
      return;
    }
    const w = workers.find(x => x.id === workerId);
    if (!w) return;
    if (w.id === user.id) {
      toast({ title: t("That's you!"), description: t('You cannot send a request to yourself.') });
      return;
    }
    setRequestTarget({ id: w.id, name: w.name, skills: w.skills, location: w.location });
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

      {user && (
        <RequestWorkerDialog
          worker={requestTarget}
          customerId={user.id}
          onClose={() => setRequestTarget(null)}
          onSent={(id) => handleWorkerSwipe('right', id)}
        />
      )}

      {/* Content */}
      <div className="max-w-md mx-auto px-4 pb-8">
        {currentView === 'browse' ? (
          userType === 'customer' ? (
            <BrowseWorkersView
              onWorkerSearchChange={handleWorkerSearch}
              workerLocation={workerLocation}
              paginatedWorkers={paginatedWorkers}
              onWorkerSwipe={onWorkerSwipe}
              totalWorkerPages={totalWorkerPages}
              workerPage={workerPage}
              setWorkerPage={setWorkerPage}
              t={t}
              isLoading={isLoadingWorkers}
              hasError={!!workersError}
              totalWorkers={workers.length}
              onBecomeWorker={() => setUserType('worker')}
            />
          ) : ( // userType === 'worker'
            // isLoadingJobs is handled by BrowseJobsView now, jobsError is handled here
            jobsError ? (
              <div className="text-center py-10 text-red-600">
                <p>{t("Error loading jobs. Please try again.")}</p>
              </div>
            ) : (
              <div className="space-y-4">
              <WorkerProfileStatus userId={user?.id ?? null} />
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
              </div>
            )
            // The erroneous loading div that was here has been removed.
          )
        ) : currentView === 'my-jobs' ? (
          user ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">{t('My Jobs')}</h3>
              {realJobs // realJobs from useJobs hook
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
