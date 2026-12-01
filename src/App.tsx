/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { DEFAULT_SITE_DATA, SiteCMSData } from './data/instituteData';
import { loadSiteContent } from './lib/supabaseClient';
import { Header } from './components/Header';
import { HeroSpotlight } from './components/HeroSpotlight';
import { ActionTrio } from './components/ActionTrio';
import { NewsAndFieldSchool } from './components/NewsAndFieldSchool';
import { ArchaeologistsSection } from './components/ArchaeologistsSection';
import { EventsSection } from './components/EventsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { TrustAndFooter } from './components/TrustAndFooter';
import { InteractiveModals, ActiveModalState } from './components/InteractiveModals';
import { DedicatedPageView, DedicatedViewState } from './components/DedicatedPageView';
import { AdminPanel } from './components/AdminPanel';

export default function App() {
  const [siteData, setSiteData] = useState<SiteCMSData>(DEFAULT_SITE_DATA);
  const [activeSpotlightId, setActiveSpotlightId] = useState<string>(
    DEFAULT_SITE_DATA.spotlights[0].id
  );
  const [activeView, setActiveView] = useState<DedicatedViewState>({ type: 'home' });
  const [modalState, setModalState] = useState<ActiveModalState>({ type: 'none' });
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(
    () => window.location.hash === '#/admin'
  );

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminRoute(window.location.hash === '#/admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    let active = true;
    loadSiteContent().then((loaded) => {
      if (active) {
        setSiteData(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (
      siteData.spotlights.length > 0 &&
      !siteData.spotlights.some((s) => s.id === activeSpotlightId)
    ) {
      setActiveSpotlightId(siteData.spotlights[0].id);
    }
  }, [siteData.spotlights, activeSpotlightId]);

  const navigateHomeSection = (anchorId?: string) => {
    setActiveView({ type: 'home' });
    if (!anchorId || anchorId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const target = document.getElementById(anchorId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  if (isAdminRoute) {
    return (
      <AdminPanel
        siteData={siteData}
        onUpdateData={setSiteData}
        onExitAdmin={() => {
          window.location.hash = '';
          setIsAdminRoute(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden flex flex-col bg-white text-[#1F1F1F]">
      <Header
        onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
        onOpenMagazine={() => setActiveView({ type: 'magazine' })}
        onNavigateHomeSection={navigateHomeSection}
      />

      <main className="flex-1 w-full">
        {activeView.type === 'home' ? (
          <>
            <HeroSpotlight
              spotlights={siteData.spotlights}
              contact={siteData.contact}
              activeId={activeSpotlightId}
              onSelectSpotlight={setActiveSpotlightId}
              onOpenArticle={(articleId) => setActiveView({ type: 'article', articleId })}
              onOpenArchive={(publicationFilter, initialQuery) =>
                setActiveView({ type: 'archive', publicationFilter, initialQuery })
              }
              onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
            />

            <ActionTrio
              cards={siteData.actionCards}
              onOpenDispatchesBrief={() => setActiveView({ type: 'dispatches' })}
              onOpenGrantsPage={() => setActiveView({ type: 'page', pageId: 'grants' })}
              onOpenPreservationPage={() =>
                setActiveView({ type: 'page', pageId: 'preservation' })
              }
            />

            <NewsAndFieldSchool
              dispatches={siteData.dispatches}
              fieldSchool={siteData.fieldSchool}
              pages={siteData.pages}
              contact={siteData.contact}
              instituteSummary={siteData.instituteSummary}
              onOpenArticle={(articleId) => setActiveView({ type: 'article', articleId })}
              onOpenAllDispatches={() => setActiveView({ type: 'dispatches' })}
              onOpenFieldSchool={() => setModalState({ type: 'fieldSchool' })}
              onOpenPage={(pageId) => setActiveView({ type: 'page', pageId })}
              onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
            />

            <ArchaeologistsSection
              archaeologists={siteData.archaeologists}
              historyTimeline={siteData.historyTimeline}
              onSelectArchaeologist={(profile) =>
                setActiveView({ type: 'archaeologist', profileId: profile.id })
              }
              onOpenHistoryPage={() => setActiveView({ type: 'history' })}
            />

            <EventsSection
              events={siteData.events}
              onSelectEvent={(event) =>
                setActiveView({ type: 'event', eventId: event.id })
              }
            />

            <PublicationsSection
              magazineIssue={siteData.magazineIssue}
              journalCard={siteData.journalCard}
              preservationUrl={siteData.pages.preservation?.externalUrl}
              onOpenMagazine={() => setActiveView({ type: 'magazine' })}
              onOpenPreservation={() =>
                setActiveView({ type: 'page', pageId: 'preservation' })
              }
            />
          </>
        ) : (
          <DedicatedPageView
            siteData={siteData}
            viewState={activeView}
            onNavigateHome={() => navigateHomeSection('top')}
            onNavigateView={setActiveView}
            onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
          />
        )}
      </main>

      <TrustAndFooter
        siteData={siteData}
        onOpenPage={(pageId) => setActiveView({ type: 'page', pageId })}
        onOpenArticle={(articleId) => setActiveView({ type: 'article', articleId })}
        onOpenMagazine={() => setActiveView({ type: 'magazine' })}
        onOpenDispatches={() => setActiveView({ type: 'dispatches' })}
        onOpenHistoryPage={() => setActiveView({ type: 'history' })}
        onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
      />

      <InteractiveModals
        siteData={siteData}
        modalState={modalState}
        onClose={() => setModalState({ type: 'none' })}
        onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
      />
    </div>
  );
}
