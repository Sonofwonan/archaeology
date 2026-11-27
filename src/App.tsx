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
import { AdminPanel } from './components/AdminPanel';

export default function App() {
  const [siteData, setSiteData] = useState<SiteCMSData>(DEFAULT_SITE_DATA);
  const [activeSpotlightId, setActiveSpotlightId] = useState<string>(
    DEFAULT_SITE_DATA.spotlights[0].id
  );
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
        onOpenPage={(pageId) => setModalState({ type: 'page', pageId })}
      />

      <main className="flex-1 w-full">
        <HeroSpotlight
          spotlights={siteData.spotlights}
          contact={siteData.contact}
          activeId={activeSpotlightId}
          onSelectSpotlight={setActiveSpotlightId}
          onOpenArticle={(articleId) => setModalState({ type: 'article', articleId })}
          onOpenArchive={(publicationFilter, initialQuery) =>
            setModalState({ type: 'archive', publicationFilter, initialQuery })
          }
          onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
        />

        <ActionTrio
          cards={siteData.actionCards}
          onOpenDispatchesBrief={() => setModalState({ type: 'dispatches' })}
          onOpenGrantsPage={() => setModalState({ type: 'page', pageId: 'grants' })}
          onOpenPreservationPage={() => setModalState({ type: 'page', pageId: 'preservation' })}
        />

        <NewsAndFieldSchool
          dispatches={siteData.dispatches}
          fieldSchool={siteData.fieldSchool}
          contact={siteData.contact}
          instituteSummary={siteData.instituteSummary}
          onOpenArticle={(articleId) => setModalState({ type: 'article', articleId })}
          onOpenFieldSchool={() => setModalState({ type: 'fieldSchool' })}
          onOpenPage={(pageId) => setModalState({ type: 'page', pageId })}
          onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
        />

        <ArchaeologistsSection
          archaeologists={siteData.archaeologists}
          historyTimeline={siteData.historyTimeline}
          onSelectArchaeologist={(profile) =>
            setModalState({ type: 'archaeologist', profile })
          }
        />

        <EventsSection
          events={siteData.events}
          onSelectEvent={(event) => setModalState({ type: 'event', event })}
          onOpenAllEvents={() => setModalState({ type: 'allEvents' })}
        />

        <PublicationsSection
          magazineIssue={siteData.magazineIssue}
          journalCard={siteData.journalCard}
          onOpenMagazine={() => setModalState({ type: 'magazine' })}
          onOpenArchive={(publicationFilter) =>
            setModalState({ type: 'archive', publicationFilter })
          }
          onOpenPreservation={() => setModalState({ type: 'page', pageId: 'preservation' })}
        />
      </main>

      <TrustAndFooter
        contact={siteData.contact}
        onOpenPage={(pageId) => setModalState({ type: 'page', pageId })}
        onOpenArchive={(publicationFilter) =>
          setModalState({ type: 'archive', publicationFilter })
        }
        onOpenMagazine={() => setModalState({ type: 'magazine' })}
        onOpenDispatches={() => setModalState({ type: 'dispatches' })}
        onOpenAllEvents={() => setModalState({ type: 'allEvents' })}
        onOpenFieldSchool={() => setModalState({ type: 'fieldSchool' })}
        onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
      />

      <InteractiveModals
        siteData={siteData}
        modalState={modalState}
        onClose={() => setModalState({ type: 'none' })}
        onSelectEvent={(event) => setModalState({ type: 'event', event })}
        onSelectArticle={(articleId) => setModalState({ type: 'article', articleId })}
        onOpenContact={(topic) => setModalState({ type: 'contact', topic })}
      />
    </div>
  );
}
