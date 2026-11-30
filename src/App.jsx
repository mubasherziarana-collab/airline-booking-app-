import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PopularDestinations from './components/PopularDestinations';
import PopularRoutesAndFAQ from './components/PopularRoutesAndFAQ';
import AIChatAssistant from './components/AIChatAssistant';
import Footer from './components/Footer';
import AboutUs from './components/AboutUs';
import AiraloSidebarBanner from './components/AiraloSidebarBanner';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const handleNavigation = (e) => {
      setCurrentPage(e.detail);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('navigate', handleNavigation);
    return () => window.removeEventListener('navigate', handleNavigation);
  }, []);

  return (
    <div className="app-container">
      <Header />
      <main>
        {currentPage === 'home' ? (
          <>
            <Hero />
            <div className="home-with-sidebar container">
              <div className="home-main-col">
                <PopularDestinations />
                <PopularRoutesAndFAQ />
              </div>
              <div className="home-right-rail">
                <AiraloSidebarBanner />
              </div>
            </div>
          </>
        ) : (
          <AboutUs />
        )}
      </main>
      <AIChatAssistant />
      <Footer />

      <style>{`
        .home-with-sidebar {
          display: flex;
          align-items: flex-start;
          gap: 2rem;
          max-width: 1360px;
          margin: 0 auto;
          padding-left: 1rem;
          padding-right: 1rem;
        }

        .home-main-col {
          flex: 1;
          min-width: 0;
        }

        .home-right-rail {
          width: 320px;
          flex-shrink: 0;
          position: sticky;
          top: 95px;
          padding-top: 3.5rem;
        }

        @media (max-width: 1120px) {
          .home-with-sidebar {
            flex-direction: column;
            gap: 1.5rem;
          }

          .home-main-col {
            width: 100%;
          }

          .home-right-rail {
            width: 100%;
            max-width: 440px;
            margin: 0 auto 1.5rem;
            position: static;
            padding-top: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
