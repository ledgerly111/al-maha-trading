import { useScrollReveal } from '../hooks/useScrollReveal';
import LocationMap from './LocationMap';
import PageImages from './PageImages';
import PageText from './PageText';

export default function PortfolioSection({ page }) {
  const sectionRef = useScrollReveal(0.1);
  const hasImages = page.images && page.images.length > 0;
  const isCover = page.page === 1;

  return (
    <section
      className={`portfolio-section ${isCover ? 'is-cover' : ''} ${hasImages ? 'has-images' : 'text-only'}`}
      id={`page-${page.page}`}
      ref={sectionRef}
    >
      <div className="section-bg-number" aria-hidden="true">
        {String(page.page).padStart(2, '0')}
      </div>

      <div className="section-inner">
        {isCover && page.hasLogoPlaceholder && (
          <div className="cover-header reveal">
            <img className="cover-logo" src="/logo.svg" alt="Al Maha Trading LLC logo" />
          </div>
        )}

        {hasImages && <PageImages images={page.images} />}
        {page.page === 17 && <LocationMap />}

        <div className="text-wrapper">
          {isCover && (
            <div className="cover-meta reveal">
              <span className="cover-label">AL MAHA TRADING LLC</span>
            </div>
          )}
          <PageText text={page.text} pageNum={page.page} />
        </div>
      </div>
    </section>
  );
}
