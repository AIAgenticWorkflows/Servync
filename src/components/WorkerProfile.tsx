import { useState, useEffect } from 'react'; // Added useEffect
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';
import { useTranslate } from '@/utils/translate';
import { useLanguage } from '@/context/LanguageContext';
import WorkerProfileHeader from '@/components/WorkerProfileHeader';
import WorkerProfileAbout from '@/components/WorkerProfileAbout';
import WorkerProfileReviews from '@/components/WorkerProfileReviews';
import WorkerProfileGallery from '@/components/WorkerProfileGallery';
import WorkerProfileHeaderSkeleton from '@/components/WorkerProfileHeaderSkeleton'; // Import Header Skeleton
import WorkerProfileAboutSkeleton from '@/components/WorkerProfileAboutSkeleton'; // Import About Skeleton
import { Skeleton } from "@/components/ui/skeleton";

// Define types for Worker Profile data
interface TranslatedText {
  en: string;
  fr: string;
}

interface Review {
  id: number;
  name: string;
  rating: number;
  date: TranslatedText;
  comment: TranslatedText;
}

export interface WorkerProfileData { // Export to be used by child components if they are separate files
  id: number;
  name: string;
  rating: number;
  completedJobs: number;
  skills: string[];
  location: string;
  distance?: string; // Optional as not always present in all mock/contexts
  hourlyRate: string;
  avatar: string;
  lastJob?: string; // Optional
  verified: boolean;
  responseTime: string;
  joinedDate: string;
  phone: string;
  email: string;
  description: TranslatedText;
  services: { en: string[]; fr: string[] }; // Assuming services are also translated texts arrays
  certifications: string[];
  workingHours: string;
  gallery: string[];
  reviews: Review[];
}

// Mock worker data - now includes both English and French
const mockWorkers: Record<string, WorkerProfileData> = { // Apply type to mockWorkers
  '1': {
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
    responseTime: "Usually responds within 30 min",
    joinedDate: "March 2022",
    phone: "+230 5234 5678",
    email: "raj.patel@email.com",
    description: {
      en: "Professional plumber with over 8 years of experience. Specializing in residential and commercial plumbing installations, repairs, and maintenance. I take pride in providing quality work and excellent customer service.",
      fr: "Plombier professionnel avec plus de 8 ans d'expérience. Spécialisé dans les installations, réparations et entretiens de plomberie résidentielle et commerciale. Je suis fier de fournir un travail de qualité et un excellent service client."
    },
    services: {
      en: [
        "Pipe installation and repair",
        "Bathroom renovations",
        "Leak detection and fixing",
        "Drain cleaning",
        "Water heater installation",
        "Emergency plumbing services"
      ],
      fr: [
        "Installation et réparation de tuyaux",
        "Rénovations de salle de bain",
        "Détection et réparation de fuites",
        "Nettoyage de drains",
        "Installation de chauffe-eau",
        "Services de plomberie d'urgence"
      ]
    },
    certifications: ["Licensed Plumber", "Water Safety Certified"],
    workingHours: "Monday - Saturday: 8:00 AM - 6:00 PM",
    gallery: [
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=300&h=200&fit=crop",
      "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=300&h=200&fit=crop"
    ],
    reviews: [
      {
        id: 1,
        name: "Sarah Johnson",
        rating: 5,
        date: {
          en: "2 days ago",
          fr: "il y a 2 jours"
        },
        comment: {
          en: "Excellent work! Fixed my kitchen sink quickly and professionally. Highly recommended!",
          fr: "Excellent travail ! Il a réparé mon évier de cuisine rapidement et avec professionnalisme. Je le recommande vivement !"
        }
      },
      {
        id: 2,
        name: "Mike Chen",
        rating: 5,
        date: {
          en: "1 week ago",
          fr: "il y a 1 semaine"
        },
        comment: {
          en: "Very reliable and skilled. Completed the bathroom renovation on time and within budget.",
          fr: "Très fiable et compétent. La rénovation de la salle de bain a été réalisée dans les temps et dans le budget."
        }
      },
      {
        id: 3,
        name: "Lisa Williams",
        rating: 4,
        date: {
          en: "2 weeks ago",
          fr: "il y a 2 semaines"
        },
        comment: {
          en: "Good service, arrived on time and fixed the issue efficiently.",
          fr: "Bon service, arrivé à l'heure et a résolu le problème efficacement."
        }
      }
    ]
  },
  '2': {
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
    responseTime: "Usually responds within 15 min",
    joinedDate: "January 2023",
    phone: "+230 5789 1234",
    email: "sarah.chen@email.com",
    description: {
      en: "Professional cleaning service with attention to detail. I provide thorough cleaning for homes and offices, using eco-friendly products and ensuring customer satisfaction.",
      fr: "Service de nettoyage professionnel avec un grand souci du détail. J'effectue des nettoyages approfondis pour les maisons et les bureaux, en utilisant des produits écologiques avec la satisfaction du client comme priorité."
    },
    services: {
      en: [
        "Deep house cleaning",
        "Regular maintenance cleaning",
        "Office cleaning",
        "Move-in/move-out cleaning",
        "Post-construction cleanup",
        "Window cleaning"
      ],
      fr: [
        "Nettoyage complet de la maison",
        "Entretien régulier",
        "Nettoyage de bureaux",
        "Nettoyage avant/après déménagement",
        "Nettoyage après travaux",
        "Nettoyage de vitres"
      ]
    },
    certifications: ["Certified Cleaning Professional", "Eco-Friendly Products Trained"],
    workingHours: "Monday - Friday: 9:00 AM - 5:00 PM",
    gallery: [
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop",
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=300&h=200&fit=crop"
    ],
    reviews: [
      {
        id: 1,
        name: "David Kumar",
        rating: 5,
        date: {
          en: "3 days ago",
          fr: "il y a 3 jours"
        },
        comment: {
          en: "Amazing cleaning service! Left my house spotless. Very professional and reliable.",
          fr: "Service de nettoyage incroyable ! Ma maison est impeccable. Très professionnelle et fiable."
        }
      }
    ]
  }
};

const WorkerProfile = () => {
  const { workerId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'gallery'>('about');
  const [isLoadingProfile, setIsLoadingProfile] = useState(true); // Added loading state
  const t = useTranslate();
  const { language } = useLanguage();

  // Simulate loading profile data
  useEffect(() => {
    setIsLoadingProfile(true);
    const timer = setTimeout(() => {
      setIsLoadingProfile(false);
    }, 750); // Simulate network delay
    return () => clearTimeout(timer);
  }, [workerId]);


  const worker = mockWorkers[workerId as keyof typeof mockWorkers];

  // This check should ideally happen after loading state is false and worker is still not found
  if (!isLoadingProfile && !worker) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">Worker Not Found</h2>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </Card>
      </div>
    );
  }

  const handleContactWorker = () => {
    toast({
      title: "Request Sent! 💼",
      description: `You've sent a request to ${worker.name}`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('Back')}
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {isLoadingProfile ? (
          <Card className="mb-6 p-6"> {/* Card wrapper for header skeleton */}
            <WorkerProfileHeaderSkeleton />
          </Card>
        ) : worker ? (
          <Card className="mb-6">
            <div className="p-6">
              <WorkerProfileHeader worker={worker} onContact={handleContactWorker} />
            </div>
          </Card>
        ) : null}

        {/* NEW STRUCTURE: Tabs and Content are now part of the main content block, not separate top-level conditionals after header */}
        {!isLoadingProfile && worker && (
          <>
            {/* Tabs */}
            <div className="mb-6">
              <div className="flex border-b">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                    activeTab === 'about'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {t('About')}
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                    activeTab === 'reviews'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {t('Reviews')} ({worker.reviews?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                    activeTab === 'gallery'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {t('Gallery')}
                </button>
              </div>
            </div>

            {/* Actual Tab Content */}
            {activeTab === 'about' && <WorkerProfileAbout worker={worker} />}
            {activeTab === 'reviews' && <WorkerProfileReviews worker={worker} />}
            {activeTab === 'gallery' && <WorkerProfileGallery worker={worker} />}
          </>
        )}

        {/* Skeletons for Tab Content if main profile is loading (and header skeleton is already shown) */}
        {isLoadingProfile && (
          activeTab === 'about' ? <WorkerProfileAboutSkeleton /> :
          activeTab === 'reviews' ? <Card className="p-6"><Skeleton className="h-40 w-full" /><div><ListItemSkeleton /><ListItemSkeleton /></div></Card> :
          activeTab === 'gallery' ? <Card className="p-6"><div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{Array.from({length:4}).map((_,i)=><Skeleton key={i} className="w-full h-48"/>)}</div></Card> : null
        )}
      </div>
    </div>
  );
};

export default WorkerProfile;
