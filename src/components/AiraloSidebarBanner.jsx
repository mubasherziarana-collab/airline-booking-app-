import React, { useEffect, useRef } from 'react';
import { Wifi } from 'lucide-react';

const AiraloSidebarBanner = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && containerRef.current.children.length === 0) {
      const script = document.createElement('script');
      script.src =
        'https://trpwdg.com/content?trs=559367&shmarker=690809&locale=en&powered_by=true&color_button=%23f2685f&color_focused=%23f2685f&secondary=%23FFFFFF&dark=%2311100f&light=%23FFFFFF&special=%23C4C4C4&border_radius=5&plain=false&no_labels=true&promo_id=8588&campaign_id=541';
      script.async = true;
      script.charset = 'utf-8';
      containerRef.current.appendChild(script);
    }
  }, []);

  return (
    <aside className="airalo-sidebar-card" aria-label="Sponsored Airalo Travel eSIM">
      <div className="airalo-badge-row">
        <span className="airalo-sponsored-tag">FEATURED PARTNER</span>
        <span className="airalo-esim-pill">
          <Wifi size={13} />
          Travel eSIM
        </span>
      </div>

      <h3 className="airalo-title">Stay Connected Abroad</h3>
      <p className="airalo-desc">
        Instant eSIM mobile data in 200+ countries — skip expensive airport roaming fees.
      </p>

      <div ref={containerRef} id="airalo-esim-widget" className="airalo-widget-mount" />

      <style>{`
        .airalo-sidebar-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 1.15rem;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
          width: 100%;
        }

        .airalo-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          margin-bottom: 0.65rem;
        }

        .airalo-sponsored-tag {
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: #64748b;
          background: #f1f5f9;
          padding: 0.2rem 0.55rem;
          border-radius: 6px;
        }

        .airalo-esim-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.72rem;
          font-weight: 700;
          color: #e11d48;
          background: #fff1f2;
          padding: 0.2rem 0.6rem;
          border-radius: 9999px;
        }

        .airalo-title {
          font-size: 1.08rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.3rem;
          line-height: 1.25;
        }

        .airalo-desc {
          font-size: 0.84rem;
          color: #475569;
          line-height: 1.45;
          margin-bottom: 0.9rem;
        }

        .airalo-widget-mount {
          width: 100%;
          min-height: 220px;
          overflow: hidden;
          border-radius: 8px;
        }
      `}</style>
    </aside>
  );
};

export default AiraloSidebarBanner;
