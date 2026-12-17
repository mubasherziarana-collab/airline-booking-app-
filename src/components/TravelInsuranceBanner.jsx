import React, { useEffect, useRef } from 'react';
import { ShieldCheck } from 'lucide-react';

const TravelInsuranceBanner = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && containerRef.current.children.length === 0) {
      const script = document.createElement('script');
      script.src =
        'https://trpwdg.com/content?trs=559367&shmarker=690809&locale=en&width=100&powered_by=true&campaign_id=86&promo_id=2110';
      script.async = true;
      script.charset = 'utf-8';
      containerRef.current.appendChild(script);
    }
  }, []);

  return (
    <section
      id="travel-insurance"
      className="travel-insurance-section container"
      aria-label="Travel Insurance Partner Banner"
    >
      <div className="travel-insurance-card">
        <div className="ti-header">
          <div className="ti-title-group">
            <span className="ti-pill">
              <ShieldCheck size={14} />
              Travel Protection Partner
            </span>
            <h2 className="ti-heading">Protect Your Trip With Instant Travel Insurance</h2>
          </div>
          <span className="ti-sub">Medical, flight delay &amp; baggage coverage in minutes</span>
        </div>

        <div ref={containerRef} id="ekta-travel-insurance-widget" className="ti-widget-mount" />
      </div>

      <style>{`
        .travel-insurance-section {
          max-width: 1200px;
          margin: 1.75rem auto 0.5rem;
          padding-left: 1rem;
          padding-right: 1rem;
        }

        .travel-insurance-card {
          background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          border: 1px solid #dbeafe;
          border-radius: 16px;
          padding: 1.15rem 1.25rem;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05);
        }

        .ti-header {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem 1rem;
          margin-bottom: 0.85rem;
        }

        .ti-title-group {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.65rem;
        }

        .ti-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          color: #047857;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
          white-space: nowrap;
        }

        .ti-heading {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          line-height: 1.25;
        }

        .ti-sub {
          font-size: 0.84rem;
          color: #475569;
          font-weight: 500;
        }

        .ti-widget-mount {
          width: 100%;
          min-height: 90px;
          overflow: hidden;
          border-radius: 10px;
        }

        @media (max-width: 640px) {
          .travel-insurance-card {
            padding: 1rem;
          }
          .ti-heading {
            font-size: 0.98rem;
          }
        }
      `}</style>
    </section>
  );
};

export default TravelInsuranceBanner;
