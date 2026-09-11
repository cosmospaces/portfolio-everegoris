import React, { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ProjectData } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'clinic' | 'maintenance' | 'studentservice'>('home');

  // Handle URL hash routing on initial load and browser back/forward
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (hash === 'clinic' || hash === 'maintenance' || hash === 'studentservice') {
        setCurrentView(hash as any);
      } else if (hash === 'about' || hash === 'works' || hash === 'contact') {
        setCurrentView('home');
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        setCurrentView('home');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const navigateTo = (view: 'home' | 'clinic' | 'maintenance' | 'studentservice', sectionId?: string) => {
    if (view === 'home') {
      window.location.hash = sectionId ? `#${sectionId}` : '';
      setCurrentView('home');
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.location.hash = `#${view}`;
      setCurrentView(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenCaseStudy = (projectId: ProjectData['id']) => {
    navigateTo(projectId);
  };

  const handleBackToWorks = () => {
    navigateTo('home', 'works');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a] text-[#ededed] font-sans selection:bg-[#333] selection:text-white">
      <Header currentView={currentView} onNavigate={navigateTo} />

      <main className="grow">
        {currentView === 'home' ? (
          <HomePage onOpenCaseStudy={handleOpenCaseStudy} />
        ) : (
          <CaseStudyPage
            projectId={currentView}
            onNavigateProject={navigateTo}
            onBackToWorks={handleBackToWorks}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
