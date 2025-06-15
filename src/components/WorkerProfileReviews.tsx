
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export interface WorkerProfileReviewsProps {
  worker: any;
}

const WorkerProfileReviews = ({ worker }: WorkerProfileReviewsProps) => {
  const { language } = useLanguage();

  return (
    <div className="space-y-4">
      {worker.reviews?.map((review: any) => (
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
    </div>
  );
};

export default WorkerProfileReviews;
