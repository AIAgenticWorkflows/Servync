
import { useState } from 'react'; // Import useState
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button"; // Import Button
import { Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface WorkerProfileReviewsProps {
  worker: any;
}

const REVIEWS_INITIAL_COUNT = 3;

const WorkerProfileReviews = ({ worker }: WorkerProfileReviewsProps) => {
  const { language } = useLanguage();
  const [reviewsToShow, setReviewsToShow] = useState(REVIEWS_INITIAL_COUNT);

  const handleShowMore = () => {
    setReviewsToShow(worker.reviews?.length || 0);
  };

  const displayedReviews = worker.reviews?.slice(0, reviewsToShow) || [];

  return (
    <div className="space-y-4">
      {displayedReviews.map((review: any) => (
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
              <span className="text-sm text-gray-600">{review.date[language]}</span>
            </div>
            <p className="text-gray-700">{review.comment[language]}</p>
          </CardContent>
        </Card>
      ))}
      {worker.reviews && worker.reviews.length > reviewsToShow && (
        <div className="text-center mt-6">
          <Button onClick={handleShowMore} variant="outline">
            Show More Reviews ({worker.reviews.length - reviewsToShow} more)
          </Button>
        </div>
      )}
      {displayedReviews.length === 0 && (
        <p className="text-gray-600 text-center py-4">No reviews yet.</p>
      )}
    </div>
  );
};

export default WorkerProfileReviews;
