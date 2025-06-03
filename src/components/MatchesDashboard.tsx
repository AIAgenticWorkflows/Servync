
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Star, Phone, MessageCircle, CheckCircle } from 'lucide-react';

interface MatchesDashboardProps {
  userType: 'customer' | 'worker';
}

const MatchesDashboard = ({ userType }: MatchesDashboardProps) => {
  const customerMatches = [
    {
      id: 1,
      workerName: "Raj Patel",
      workerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Fix leaking tap",
      location: "Quatre Bornes",
      status: "Confirmed",
      scheduledTime: "Today, 2:00 PM",
      price: "Rs 800",
      rating: 4.8
    },
    {
      id: 2,
      workerName: "Sarah Chen",
      workerAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Deep house cleaning",
      location: "Phoenix",
      status: "Pending",
      scheduledTime: "Saturday, 8:00 AM",
      price: "Rs 1,200",
      rating: 4.9
    }
  ];

  const workerMatches = [
    {
      id: 1,
      customerName: "Marie Dubois",
      customerAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Electrical wiring installation",
      location: "Curepipe",
      status: "Accepted",
      scheduledTime: "Tomorrow, 9:00 AM",
      price: "Rs 2,500",
      duration: "4 hours"
    },
    {
      id: 2,
      customerName: "David Wong",
      customerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
      jobTitle: "Fix leaking tap",
      location: "Quatre Bornes",
      status: "In Progress",
      scheduledTime: "Today, 2:00 PM",
      price: "Rs 800",
      duration: "2 hours"
    }
  ];

  const getStatusColor = (status: string) => {
    const colors = {
      'Confirmed': 'bg-green-100 text-green-800',
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Accepted': 'bg-blue-100 text-blue-800',
      'In Progress': 'bg-purple-100 text-purple-800'
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const matches = userType === 'customer' ? customerMatches : workerMatches;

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

      {matches.length === 0 ? (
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
            <Card key={match.id} className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <img 
                  src={userType === 'customer' ? match.workerAvatar : match.customerAvatar} 
                  alt={userType === 'customer' ? match.workerName : match.customerName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {userType === 'customer' ? match.workerName : match.customerName}
                    </h3>
                    <Badge className={getStatusColor(match.status)}>
                      {match.status}
                    </Badge>
                  </div>
                  
                  <p className="text-gray-700 font-medium mb-2">{match.jobTitle}</p>
                  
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
                      {userType === 'customer' && match.rating && (
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-sm">{match.rating}</span>
                        </div>
                      )}
                      {userType === 'worker' && match.duration && (
                        <span className="text-sm text-gray-600">({match.duration})</span>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Phone className="w-4 h-4" />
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
