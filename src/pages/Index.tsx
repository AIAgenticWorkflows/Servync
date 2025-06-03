
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ServiceCard from '@/components/ServiceCard';
import WorkerCard from '@/components/WorkerCard';
import MatchesDashboard from '@/components/MatchesDashboard';
import { Users, Briefcase, Heart } from 'lucide-react';

const Index = () => {
  const [userType, setUserType] = useState<'customer' | 'worker'>('customer');
  const [currentView, setCurrentView] = useState<'browse' | 'matches'>('browse');

  const mockJobs = [
    {
      id: 1,
      title: "Fix leaking tap",
      location: "Quatre Bornes",
      price: "Rs 800",
      duration: "2 hours",
      category: "Plumbing",
      description: "Kitchen tap is dripping constantly, needs urgent repair",
      images: ["https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400"],
      urgency: "Urgent",
      dateTime: "Today, 2:00 PM"
    },
    {
      id: 2,
      title: "Electrical wiring installation",
      location: "Curepipe",
      price: "Rs 2,500",
      duration: "4 hours",
      category: "Electrical",
      description: "Need to install additional power outlets in living room",
      images: ["https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400"],
      urgency: "This week",
      dateTime: "Tomorrow, 9:00 AM"
    },
    {
      id: 3,
      title: "Deep house cleaning",
      location: "Phoenix",
      price: "Rs 1,200",
      duration: "3 hours",
      category: "Cleaning",
      description: "Pre-event deep cleaning for a family gathering",
      images: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400"],
      urgency: "This weekend",
      dateTime: "Saturday, 8:00 AM"
    }
  ];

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-900">ServiceMatch</h1>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <Button
                variant={userType === 'customer' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setUserType('customer')}
                className="flex items-center gap-1"
              >
                <Users className="w-4 h-4" />
                Customer
              </Button>
              <Button
                variant={userType === 'worker' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setUserType('worker')}
                className="flex items-center gap-1"
              >
                <Briefcase className="w-4 h-4" />
                Worker
              </Button>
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
            {userType === 'customer' ? 'Find Workers' : 'Find Jobs'}
          </Button>
          <Button
            variant={currentView === 'matches' ? 'default' : 'ghost'}
            className="flex-1 flex items-center gap-2"
            onClick={() => setCurrentView('matches')}
          >
            <Heart className="w-4 h-4" />
            Matches
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 pb-8">
        {currentView === 'browse' ? (
          <div className="space-y-4">
            <div className="text-center py-2">
              <p className="text-gray-600">
                {userType === 'customer' 
                  ? 'Swipe right to request a worker' 
                  : 'Swipe right to accept a job'
                }
              </p>
            </div>
            
            {userType === 'customer' ? (
              <div className="space-y-4">
                {mockWorkers.map((worker) => (
                  <WorkerCard key={worker.id} worker={worker} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {mockJobs.map((job) => (
                  <ServiceCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <MatchesDashboard userType={userType} />
        )}
      </div>
    </div>
  );
};

export default Index;
