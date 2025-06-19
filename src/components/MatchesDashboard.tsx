
import { useState, useEffect } from 'react'; // Added useEffect
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { MapPin, Clock, Star, Phone, MessageCircle, Check, X as XIcon, CheckCircle as CheckCircleIcon, ArrowUpDown, Eye } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from "@/components/ui/skeleton"; // Import Skeleton
import ListItemSkeleton from "@/components/ListItemSkeleton"; // Import ListItemSkeleton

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

type SortByType = 'status' | 'date';
type SortOrderType = 'asc' | 'desc';

const MatchesDashboard = ({ userType }: MatchesDashboardProps) => {
  const { toast } = useToast();
  const [sortBy, setSortBy] = useState<SortByType>('status');
  const [sortOrder, setSortOrder] = useState<SortOrderType>('asc');
  const [selectedMatchForModal, setSelectedMatchForModal] = useState<Match | null>(null);
  const [isLoadingMatches, setIsLoadingMatches] = useState(true); // Added loading state

  // Simulate loading matches data
  useEffect(() => {
    setIsLoadingMatches(true);
    const timer = setTimeout(() => {
      setIsLoadingMatches(false);
    }, 750); // Simulate network delay
    return () => clearTimeout(timer);
  }, [userType]); // Reload if userType changes, for example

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

  const sortMatches = (matchesToSort: Match[], currentSortBy: SortByType, currentSortOrder: SortOrderType): Match[] => {
    return [...matchesToSort].sort((a, b) => {
      if (currentSortBy === 'status') {
        const statusAOrder = statusOrder[a.status] || 99;
        const statusBOrder = statusOrder[b.status] || 99;

        if (statusAOrder !== statusBOrder) {
          return currentSortOrder === 'asc' ? statusAOrder - statusBOrder : statusBOrder - statusAOrder;
        }
        // Secondary sort by date if statuses are equal
        const dateA = new Date(a.sortableDate).getTime();
        const dateB = new Date(b.sortableDate).getTime();
        return currentSortOrder === 'asc' ? dateA - dateB : dateB - dateA;

      } else { // currentSortBy === 'date'
        const dateA = new Date(a.sortableDate).getTime();
        const dateB = new Date(b.sortableDate).getTime();

        if (dateA !== dateB) {
          return currentSortOrder === 'asc' ? dateA - dateB : dateB - dateA;
        }
        // Secondary sort by status if dates are equal
        const statusAOrder = statusOrder[a.status] || 99;
        const statusBOrder = statusOrder[b.status] || 99;
        return currentSortOrder === 'asc' ? statusAOrder - statusBOrder : statusBOrder - statusAOrder;
      }
    });
  };

  const rawMatches = userType === 'customer' ? customerMatches : workerMatches;
  const matches = sortMatches(rawMatches, sortBy, sortOrder);

  // Define available statuses for the filter - could be dynamic in a real app
  const availableStatuses = [...new Set(rawMatches.map(match => match.status))].sort((a,b) => (statusOrder[a] || 99) - (statusOrder[b] || 99));


  return (
    <div className="space-y-4">
      <div className="text-center pt-4 pb-2"> {/* Adjusted padding */}
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          {userType === 'customer' ? 'Your Requested Workers' : 'Your Accepted Jobs'}
        </h2>
        {/* Sorting Controls Skeleton / Actual */}
        {isLoadingMatches ? (
          <div className="flex justify-center items-center gap-4 my-3 text-sm">
            <Skeleton className="h-5 w-20" /> {/* "Sort by:" label */}
            <Skeleton className="h-9 w-[180px]" /> {/* SortBy Select */}
            <Skeleton className="h-9 w-[180px]" /> {/* SortOrder Select */}
          </div>
        ) : (
          <div className="flex justify-center items-center gap-4 my-3 text-sm">
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-gray-600" />
              <span className="text-gray-700 font-medium">Sort by:</span>
            </div>
            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortByType)}>
              <SelectTrigger className="w-[180px] h-9">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="status">Status</SelectItem>
                <SelectItem value="date">Date</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortOrder} onValueChange={(value) => setSortOrder(value as SortOrderType)}>
              <SelectTrigger className="w-[180px] h-9">
                <SelectValue placeholder="Order by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asc">
                  {sortBy === 'date' ? 'Oldest First' : 'Ascending'}
                </SelectItem>
                <SelectItem value="desc">
                  {sortBy === 'date' ? 'Newest First' : 'Descending'}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
        <p className="text-gray-600">
          {isLoadingMatches ? <Skeleton className="h-4 w-24 inline-block" /> : `${matches.length} active ${matches.length === 1 ? 'match' : 'matches'}`}
        </p>
      </div>

      {isLoadingMatches ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <ListItemSkeleton key={`match-skeleton-${index}`} />
          ))}
        </div>
      ) : matches.length === 0 ? (
        <Card className="p-8 text-center">
          <div className="text-gray-400 mb-4">
            <CheckCircleIcon className="w-12 h-12 mx-auto" /> {/* Changed from CheckCircle to avoid name clash */}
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
                  alt={`Avatar of ${userType === 'customer' ? (match as MatchCustomerView).workerName : (match as MatchWorkerView).customerName}`} // Improved alt text
                  className="w-12 h-12 rounded-full object-cover"
                />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {userType === 'customer' ? (match as MatchCustomerView).workerName : (match as MatchWorkerView).customerName}
                    </h3>
                    <Badge className={getStatusColor(match.status)}>
                      {match.status}
                    </Badge>
                  </div>
                  
                  {/* Replaced toast with Dialog for Job Details */}
                  <DialogTrigger asChild>
                    <Button
                      variant="link"
                      className="text-gray-700 font-medium mb-2 text-left hover:underline cursor-pointer p-0 h-auto"
                      onClick={() => setSelectedMatchForModal(match)}
                    >
                      {match.jobTitle}
                    </Button>
                  </DialogTrigger>
                  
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
                    
                    <div className="flex gap-2 flex-wrap"> {/* Added flex-wrap for responsiveness */}
                      {/* Common Actions */}
                      <Button size="sm" variant="outline" className="flex items-center gap-1.5">
                        <MessageCircle className="w-4 h-4" /> Message
                      </Button>
                      <Button size="sm" variant="outline" className="flex items-center gap-1.5">
                        <Phone className="w-4 h-4" /> Call
                      </Button>

                      {/* Conditional Actions based on status and userType */}
                      {match.status === 'Pending' && userType === 'worker' && (
                        <>
                          <Button size="sm" variant="outline" className="flex items-center gap-1.5 text-green-600 border-green-300 hover:bg-green-50">
                            <Check className="w-4 h-4" /> Accept
                          </Button>
                          <Button size="sm" variant="outline" className="flex items-center gap-1.5 text-red-600 border-red-300 hover:bg-red-50">
                            <XIcon className="w-4 h-4" /> Reject
                          </Button>
                        </>
                      )}
                       {match.status === 'Pending' && userType === 'customer' && ( // Example for customer cancelling a pending request
                        <>
                          <Button size="sm" variant="outline" className="flex items-center gap-1.5 text-red-600 border-red-300 hover:bg-red-50">
                            <XIcon className="w-4 h-4" /> Cancel Request
                          </Button>
                        </>
                      )}
                      {match.status === 'In Progress' && (
                        <Button size="sm" variant="default" className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600">
                          <CheckCircleIcon className="w-4 h-4" /> Mark Complete
                        </Button>
                      )}
                       {match.status === 'Accepted' && userType === 'worker' && ( // Example for worker starting a job
                        <Button size="sm" variant="default" className="flex items-center gap-1.5 bg-blue-500 hover:bg-blue-600">
                           Start Job
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Job Details Modal */}
      <Dialog open={!!selectedMatchForModal} onOpenChange={(isOpen) => { if (!isOpen) setSelectedMatchForModal(null); }}>
        <DialogContent className="sm:max-w-[525px]">
          {selectedMatchForModal && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedMatchForModal.jobTitle}</DialogTitle>
                <DialogDescription>
                  <Badge className={`${getStatusColor(selectedMatchForModal.status)} mb-2`}>{selectedMatchForModal.status}</Badge>
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="text-sm">
                  <p className="text-gray-500 mb-1">Description:</p>
                  <p className="text-gray-800">{selectedMatchForModal.jobDescription}</p>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div>
                    <p className="text-gray-500">Location:</p>
                    <p className="text-gray-800 flex items-center gap-1"><MapPin className="w-3 h-3" /> {selectedMatchForModal.location}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Scheduled:</p>
                    <p className="text-gray-800 flex items-center gap-1"><Clock className="w-3 h-3" /> {selectedMatchForModal.scheduledTime}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Price/Budget:</p>
                    <p className="text-gray-800 font-semibold">{selectedMatchForModal.price}</p>
                  </div>
                  {userType === 'worker' && (selectedMatchForModal as MatchWorkerView).duration && (
                    <div>
                      <p className="text-gray-500">Est. Duration:</p>
                      <p className="text-gray-800">{(selectedMatchForModal as MatchWorkerView).duration}</p>
                    </div>
                  )}
                   {userType === 'customer' && (selectedMatchForModal as MatchCustomerView).workerName && (
                    <div>
                      <p className="text-gray-500">Worker:</p>
                      <p className="text-gray-800">{(selectedMatchForModal as MatchCustomerView).workerName}</p>
                    </div>
                  )}
                  {userType === 'worker' && (selectedMatchForModal as MatchWorkerView).customerName && (
                     <div>
                      <p className="text-gray-500">Customer:</p>
                      <p className="text-gray-800">{(selectedMatchForModal as MatchWorkerView).customerName}</p>
                    </div>
                  )}
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline">Close</Button>
                </DialogClose>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MatchesDashboard;
