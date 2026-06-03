export default function SkeletonLoader() {
  return (
    <div className="skeleton-container animate-fade-in" aria-hidden="true">
      {/* Word and Audio header */}
      <div className="skeleton-header">
        <div className="skeleton-header-left">
          <div className="pulse-skeleton skeleton-title"></div>
          <div className="pulse-skeleton skeleton-phonetic"></div>
        </div>
        <div className="pulse-skeleton skeleton-audio-btn"></div>
      </div>

      {/* Part of Speech Section 1 */}
      <div className="skeleton-pos-section">
        <div className="skeleton-pos-header">
          <div className="pulse-skeleton skeleton-pos-tag"></div>
          <div className="pulse-skeleton skeleton-divider"></div>
        </div>
        
        <div className="skeleton-definitions">
          <div className="pulse-skeleton skeleton-def-item"></div>
          <div className="pulse-skeleton skeleton-def-item-short"></div>
          <div className="pulse-skeleton skeleton-example"></div>
        </div>
      </div>

      {/* Part of Speech Section 2 */}
      <div className="skeleton-pos-section">
        <div className="skeleton-pos-header">
          <div className="pulse-skeleton skeleton-pos-tag"></div>
          <div className="pulse-skeleton skeleton-divider"></div>
        </div>
        
        <div className="skeleton-definitions">
          <div className="pulse-skeleton skeleton-def-item"></div>
          <div className="pulse-skeleton skeleton-def-item-short"></div>
        </div>
      </div>
    </div>
  );
}
