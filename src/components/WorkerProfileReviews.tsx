
import { useState } from 'react'; // Import useState
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button"; // Import Button
import { Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslate } from "@/utils/translate";
import type { WorkerProfileData, Review as ReviewType } from './WorkerProfile'; // Import types

export interface WorkerProfileReviewsProps {
  worker: WorkerProfileData; // Use the specific type
}

const REVIEWS_INITIAL_COUNT = 3;

const WorkerProfileReviews = ({ worker }: WorkerProfileReviewsProps) => {
  const { language } = useLanguage();
  const t = useTranslate();
  const [reviewsToShow, setReviewsToShow] = useState(REVIEWS_INITIAL_COUNT);
  const [showAll, setShowAll] = useState(false); // New state to track if all reviews are shown

  const totalReviews = worker.reviews?.length || 0;

  const toggleShowReviews = () => {
    if (showAll) {
      setReviewsToShow(REVIEWS_INITIAL_COUNT);
      setShowAll(false);
    } else {
      setReviewsToShow(totalReviews);
      setShowAll(true);
    }
  };

  const displayedReviews = worker.reviews?.slice(0, reviewsToShow) || [];

  return (
    <div className="space-y-4">
      {displayedReviews.map((review: ReviewType) => ( // Use ReviewType here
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
              <span className="text-sm text-gray-600">
                {new Date(review.date).toLocaleDateString(language === 'fr' ? 'fr-MU' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
            {review.comment && <p className="text-gray-700">{review.comment}</p>}
          </CardContent>
        </Card>
      ))}
      {totalReviews > REVIEWS_INITIAL_COUNT && ( // Only show button if there are more reviews than initial count
        <div className="text-center mt-6">
          <Button onClick={toggleShowReviews} variant="outline">
            {showAll
              ? t('Show fewer reviews')
              : t('Show more reviews ({count} more)', { count: totalReviews - REVIEWS_INITIAL_COUNT })}
          </Button>
        </div>
      )}
      {displayedReviews.length === 0 && (
        <p className="text-gray-600 text-center py-4">{t('No reviews yet. Reviews can only be left by customers after a completed job.')}</p>
      )}
    </div>
  );
};

export default WorkerProfileReviews;
