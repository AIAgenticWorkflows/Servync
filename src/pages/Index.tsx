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
  const { toast } = useToast();
  const t = useTranslate();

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
    } else {
      setRealJobs(data || []);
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
      hourlyRate: "Rs 350/hr",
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
    }
  ];

  // Mapping from city names to countries for location search
  const cityToCountry: Record<string, string> = {
    "quatre bornes": "mauritius",
    "curepipe": "mauritius",
    "phoenix": "mauritius",
    // Add more as you expand!
  };

  const handleWorkerSearch = (searchTerm: string, selectedSkills: string[], location: string) => {
    setWorkerSearchTerm(searchTerm);
    setWorkerSelectedSkills(selectedSkills);
    setWorkerLocation(location);
  };

  // Updated to allow broader location matching by tokenizing location strings:
  // If any word in search location appears in worker location (or vice versa), it's considered a match
  const filterWorkers = (workers: any[]) => {
    return workers.filter(worker => {
      // If no search criteria, show all workers
      if (!workerSearchTerm && workerSelectedSkills.length === 0 && !workerLocation) {
        return true;
      }

      const searchMatch = !workerSearchTerm || 
        worker.skills.some((skill: string) => 
          skill.toLowerCase().includes(workerSearchTerm.toLowerCase())
        ) ||
        worker.name.toLowerCase().includes(workerSearchTerm.toLowerCase());

      const skillsMatch = workerSelectedSkills.length === 0 ||
        workerSelectedSkills.some(selectedSkill =>
          worker.skills.some((workerSkill: string) =>
            workerSkill.toLowerCase().includes(selectedSkill.toLowerCase())
          )
        );

      let locationMatch = true;
      if (workerLocation) {
        const workerLocStr = (worker.location || "").toLowerCase();
        const searchLocStr = workerLocation.toLowerCase().trim();

        // If search is direct substring match (as fallback)
        locationMatch =
          workerLocStr.includes(searchLocStr) ||
          searchLocStr.includes(workerLocStr);

        // City-to-country enhancement:
        if (!locationMatch) {
          // Is search a country, and worker's city maps to that country?
          const mappedCountry = cityToCountry[workerLocStr] || '';
          if (mappedCountry && mappedCountry === searchLocStr) {
            locationMatch = true;
          }
        }
        // Optional: also handle country search by mapping city synonyms
        if (!locationMatch) {
          // Is user searching city, and worker is explicitly in that city?
          locationMatch = Object.keys(cityToCountry).some(
            city => 
              city === searchLocStr && workerLocStr === city
          );
        }
      }

      return searchMatch && skillsMatch && locationMatch;
    });
  };

  const filteredJobs = realJobs.filter(job => 
    selectedCategories.includes(job.category) && !swipedJobs.includes(job.id)
  );

  const availableWorkers = filterWorkers(mockWorkers.filter(worker => !swipedWorkers.includes(worker.id)));

  const handleJobSwipe = (direction: 'left' | 'right', jobId: number) => {
    setSwipedJobs(prev => [...prev, jobId]);
  };

  const handleWorkerSwipe = (direction: 'left' | 'right', workerId: number) => {
    setSwipedWorkers(prev => [...prev, workerId]);
  };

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
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowProfileModal(true)}
                    className="flex items-center gap-1"
                  >
                    <Users className="w-4 h-4" />
                    {t('Update Profile')}
                  </Button>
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
                {availableWorkers.length > 0 ? (
                  availableWorkers.map((worker) => (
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
              </div>
            ) : (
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
