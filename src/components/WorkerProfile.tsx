import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { 
  ArrowLeft, 
  MapPin, 
  Star, 
  CheckCircle, 
  Clock, 
  Phone, 
  Mail,
  Calendar,
  Award,
  Users,
  Heart
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTranslate } from '@/utils/translate';

const WorkerProfile = () => {
  const { workerId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'gallery'>('about');
  const t = useTranslate();

  // Mock worker data - in a real app, this would come from your database
  const mockWorkers = {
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
      description: "Professional plumber with over 8 years of experience. Specializing in residential and commercial plumbing installations, repairs, and maintenance. I take pride in providing quality work and excellent customer service.",
      services: [
        "Pipe installation and repair",
        "Bathroom renovations", 
        "Leak detection and fixing",
        "Drain cleaning",
        "Water heater installation",
        "Emergency plumbing services"
      ],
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
          date: "2 days ago",
          comment: "Excellent work! Fixed my kitchen sink quickly and professionally. Highly recommended!"
        },
        {
          id: 2,
          name: "Mike Chen",
          rating: 5,
          date: "1 week ago", 
          comment: "Very reliable and skilled. Completed the bathroom renovation on time and within budget."
        },
        {
          id: 3,
          name: "Lisa Williams",
          rating: 4,
          date: "2 weeks ago",
          comment: "Good service, arrived on time and fixed the issue efficiently."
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
      description: "Professional cleaning service with attention to detail. I provide thorough cleaning for homes and offices, using eco-friendly products and ensuring customer satisfaction.",
      services: [
        "Deep house cleaning",
        "Regular maintenance cleaning",
        "Office cleaning",
        "Move-in/move-out cleaning",
        "Post-construction cleanup",
        "Window cleaning"
      ],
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
          date: "3 days ago",
          comment: "Amazing cleaning service! Left my house spotless. Very professional and reliable."
        }
      ]
    }
  };

  const worker = mockWorkers[workerId as keyof typeof mockWorkers];

  if (!worker) {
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

  const getSkillColor = (skill: string) => {
    const colors = {
      'Plumbing': 'bg-blue-100 text-blue-800',
      'Electrical': 'bg-yellow-100 text-yellow-800',
      'Basic Electrical': 'bg-yellow-100 text-yellow-800',
      'House Cleaning': 'bg-green-100 text-green-800',
      'Office Cleaning': 'bg-green-100 text-green-800',
      'Solar Installation': 'bg-orange-100 text-orange-800'
    };
    return colors[skill as keyof typeof colors] || 'bg-gray-100 text-gray-800';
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
        {/* Worker Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex flex-col items-center md:items-start">
                <div className="relative mb-4">
                  <Avatar className="w-32 h-32">
                    <AvatarImage src={worker.avatar} alt={worker.name} />
                    <AvatarFallback>{worker.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  {worker.verified && (
                    <CheckCircle className="absolute -bottom-2 -right-2 w-8 h-8 text-green-500 bg-white rounded-full p-1" />
                  )}
                </div>
                <Badge variant="secondary" className="mb-2">
                  <Users className="w-3 h-3 mr-1" />
                  {worker.completedJobs} {t('jobs completed')}
                </Badge>
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{worker.name}</h1>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 text-yellow-500 fill-current" />
                        <span className="font-semibold">{worker.rating}</span>
                        <span className="text-gray-600">({worker.reviews?.length || 0} {t('Reviews')})</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{worker.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600 mb-2">{worker.hourlyRate}</div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Clock className="w-4 h-4" />
                      {worker.responseTime}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {worker.skills.map((skill, index) => (
                    <Badge key={index} className={getSkillColor(skill)}>
                      {skill}
                    </Badge>
                  ))}
                </div>

                <p className="text-gray-700 mb-6">{worker.description}</p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    onClick={handleContactWorker}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
                  >
                    <Heart className="w-4 h-4" />
                    {t('Send Request')}
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {t('Call')}
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {t('Message')}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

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

        {/* Tab Content */}
        {activeTab === 'about' && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">{t('Services Offered')}</h3>
                <ul className="space-y-2">
                  {worker.services.map((service, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      {service}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4">{t('Professional Info')}</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-600">{t('Joined:')}</span>
                    <span>{worker.joinedDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-600">{t('Hours:')}</span>
                    <span>{worker.workingHours}</span>
                  </div>
                  <div className="mt-4">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Award className="w-4 h-4 text-yellow-600" />
                      {t('Certifications')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {worker.certifications.map((cert, index) => (
                        <Badge key={index} variant="outline">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-4">
            {worker.reviews?.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">{review.name}</h4>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-600">{review.date}</span>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="grid md:grid-cols-3 gap-4">
            {worker.gallery?.map((image, index) => (
              <Card key={index} className="overflow-hidden">
                <img
                  src={image}
                  alt={`Work sample ${index + 1}`}
                  className="w-full h-48 object-cover hover:scale-105 transition-transform cursor-pointer"
                />
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkerProfile;
