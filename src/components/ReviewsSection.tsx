import { STUDIO_CONFIG, type StudioReview } from '../config/studio';
import type { TranslationBundle } from '../data/translations';
import { shouldRenderReviews } from '../utils/studioLogic';

interface ReviewsSectionProps {
  t: TranslationBundle;
  reviews?: readonly StudioReview[];
}

export function ReviewsSection({ t, reviews = STUDIO_CONFIG.reviews }: ReviewsSectionProps) {
  // Per spec: show only real reviews entered by the owner; stay hidden while empty
  if (!shouldRenderReviews(reviews)) {
    return null;
  }

  return (
    <section id="reviews" className="bg-[#0B0B0D] py-20 sm:py-24 border-b border-[rgba(245,242,235,0.08)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-medium text-[#FF6A1A]">{t.reviewsSection.kicker}</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F2EB]">
          {t.reviewsSection.heading}
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-sm border border-[rgba(245,242,235,0.1)] bg-[#141417] p-6"
            >
              <p className="text-sm leading-relaxed text-[#D6D1C7]">"{review.text}"</p>
              <div className="mt-6 pt-4 border-t border-[rgba(245,242,235,0.08)] text-xs text-[#A9A49A]">
                <p className="font-semibold text-[#F5F2EB]">{review.author}</p>
                <p className="mt-1">
                  {review.vehicle}
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{t.services[review.serviceId].shortTitle}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
