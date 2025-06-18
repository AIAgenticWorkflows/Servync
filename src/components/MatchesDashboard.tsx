
import { useState, useEffect } from 'react'; // Import useState and useEffect
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SkeletonCard from '@/components/ui/SkeletonCard'; // Import SkeletonCard
import { MapPin, Clock, Star, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast'; // Import useToast

interface MatchBase {
  id: number;
  jobTitle: string;
  jobDescription: string; // New field
  location: string;
  status: string;
  scheduledTime: string; // For display
  sortableDate: string; // New field for sorting
  price: string;
}

interface MatchCustomerView extends MatchBase {
  workerName: string;
  workerAvatar: string;
  rating?: number;
}

interface MatchWorkerView extends MatchBase {
  customerName: string;
  customerAvatar: string;
  duration?: string;
}

type Match = MatchCustomerView | MatchWorkerView;

interface MatchesDashboardProps {
  userType: 'customer' | 'worker';
}

const MatchesDashboard = ({ userType }: MatchesDashboardProps) => {
  const { toast } = useToast(); // Initialize useToast
  const [matchesLoading, setMatchesLoading] = useState(true); // Added matchesLoading state

  // Simulate data fetching for matches
  useEffect(() => {
    const timer = setTimeout(() => {
      setMatchesLoading(false);
    }, 750); // Simulate 0.75 second load time
    return () => clearTimeout(timer);
  }, [userType]); // Re-fetch if userType changes (simulating different data sets)

  const customerMatches: MatchCustomerView[] = [
    {
      id: 1,
      workerName: "Raj Patel",
      workerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Fix leaking tap",
      jobDescription: "Kitchen sink tap is dripping constantly. Needs washer replacement or new tap installation.",
      location: "Quatre Bornes",
      status: "Confirmed",
      scheduledTime: "Today, 2:00 PM",
      sortableDate: new Date(new Date().setDate(new Date().getDate())).toISOString(), // Today
      price: "Rs 800",
      rating: 4.8
    },
    {
      id: 2,
      workerName: "Sarah Chen",
      workerAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Deep house cleaning",
      jobDescription: "Full deep cleaning for a 3-bedroom house, including windows and kitchen appliances.",
      location: "Phoenix",
      status: "Pending",
      scheduledTime: "Tomorrow, 8:00 AM",
      sortableDate: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString(), // Tomorrow
      price: "Rs 1,200",
      rating: 4.9
    },
    {
      id: 3,
      workerName: "John Doe",
      workerAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Garden Maintenance",
      jobDescription: "Lawn mowing, hedge trimming, and weeding for a medium-sized garden.",
      location: "Curepipe",
      status: "In Progress",
      scheduledTime: "Ongoing",
      sortableDate: new Date(new Date().setDate(new Date().getDate() -1)).toISOString(), // Yesterday (to test "In Progress" sort)
      price: "Rs 1,500",
      rating: 4.7
    }
  ];

  const workerMatches: MatchWorkerView[] = [
    {
      id: 1,
      customerName: "Marie Dubois",
      customerAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Electrical wiring installation",
      jobDescription: "New wiring for a renovated room, including 3 power outlets and a ceiling light fixture.",
      location: "Curepipe",
      status: "Accepted",
      scheduledTime: "Day After Tomorrow, 9:00 AM",
      sortableDate: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString(), // Day after tomorrow
      price: "Rs 2,500",
      duration: "4 hours"
    },
    {
      id: 2,
      customerName: "David Wong",
      customerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Fix leaking tap",
      jobDescription: "Bathroom tap is leaking from the base. Needs urgent attention.",
      location: "Quatre Bornes",
      status: "In Progress",
      scheduledTime: "Today, 2:00 PM",
      sortableDate: new Date().toISOString(), // Today
      price: "Rs 800",
      duration: "2 hours"
    }
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      'Confirmed': 'bg-green-100 text-green-800',
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Accepted': 'bg-blue-100 text-blue-800',
      'In Progress': 'bg-purple-100 text-purple-800', // Maintained purple for In Progress
      'Completed': 'bg-gray-200 text-gray-700', // Example for future
      'Cancelled': 'bg-red-100 text-red-700'   // Example for future
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const statusOrder: { [key: string]: number } = {
    "In Progress": 1,
    "Confirmed": 2,
    "Accepted": 3,
    "Pending": 4,
    // Add other statuses like "Completed", "Cancelled" here with higher numbers
  };

  const sortMatches = (matchesToSort: Match[]): Match[] => {
    return [...matchesToSort].sort((a, b) => {
      const statusAOrder = statusOrder[a.status] || 99; // Default for unknown/past statuses
      const statusBOrder = statusOrder[b.status] || 99;

      if (statusAOrder !== statusBOrder) {
        return statusAOrder - statusBOrder;
      }
      // If statuses are the same (and not "In Progress" which is primary sorted), sort by date
      if (a.status !== "In Progress" && b.status !== "In Progress") {
        return new Date(a.sortableDate).getTime() - new Date(b.sortableDate).getTime();
      }
      return 0; // Keep original order for "In Progress" if multiple, or if dates are same
    });
  };

  const rawMatches = userType === 'customer' ? customerMatches : workerMatches;
  const matches = sortMatches(rawMatches);

  return (
    <div className="space-y-4">
      <div className="text-center py-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {userType === 'customer' ? 'Your Requested Workers' : 'Your Accepted Jobs'}
        </h2>
        <p className="text-gray-600">
          {matches.length} active {matches.length === 1 ? 'match' : 'matches'}
        </p>
      </div>

      {matchesLoading ? (
        <div className="space-y-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      ) : matches.length === 0 ? (
        <Card className="p-8 text-center">
          <div className="text-gray-400 mb-4">
            <CheckCircle className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No matches yet</h3>
          <p className="text-gray-600">
            Start swiping to find {userType === 'customer' ? 'workers' : 'jobs'}!
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {matches.map((match) => (
            <Card key={match.id} className={`p-4 ${match.status === "In Progress" ? "border-l-4 border-purple-500" : ""}`}>
              <div className="flex items-start gap-3 mb-3">
                <img 
                  src={userType === 'customer' ? (match as MatchCustomerView).workerAvatar : (match as MatchWorkerView).customerAvatar}
                  alt={userType === 'customer' ? (match as MatchCustomerView).workerName : (match as MatchWorkerView).customerName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-semibold text-gray-900"> {/* Added text-lg */}
                      {userType === 'customer' ? (match as MatchCustomerView).workerName : (match as MatchWorkerView).customerName}
                    </h3>
                    <Badge className={getStatusColor(match.status)}>
                      {match.status}
                    </Badge>
                  </div>
                  
                  <button
                    onClick={() => toast({ title: "Job Details", description: match.jobDescription })}
                    className="text-base font-medium text-gray-700 mb-2 text-left hover:underline cursor-pointer" /* Changed to text-base */
                  >
                    {match.jobTitle}
                  </button>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {match.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {match.scheduledTime}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-green-600">{match.price}</span>
                      {userType === 'customer' && (match as MatchCustomerView).rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-sm">{(match as MatchCustomerView).rating}</span>
                        </div>
                      )}
                      {userType === 'worker' && (match as MatchWorkerView).duration && (
                        <span className="text-sm text-gray-600">({(match as MatchWorkerView).duration})</span>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex items-center gap-1.5">
                        <MessageCircle className="w-4 h-4" /> Message
                      </Button>
                      <Button size="sm" variant="outline" className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4" /> Call
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default MatchesDashboard;
