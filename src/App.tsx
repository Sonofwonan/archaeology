/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HERO_SPOTLIGHTS, UPCOMING_EVENTS } from './data/instituteData';
import { Header } from './components/Header';
import { HeroSpotlight } from './components/HeroSpotlight';
import { ActionTrio } from './components/ActionTrio';
import { NewsAndFieldSchool } from './components/NewsAndFieldSchool';
import { EventsSection } from './components/EventsSection';
import { PublicationsSection } from './components/PublicationsSection';
import { TrustAndFooter } from './components/TrustAndFooter';
import { InteractiveModals, ActiveModalState } from './components/InteractiveModals';

export default function App() {
  const [activeSpotlightId, setActiveSpotlightId] = useState<string>(HERO_SPOTLIGHTS[0].id);
  const [modalState, setModalState] = useState<ActiveModalState>({ type: 'none' });

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F1F1F]">
      <Header onOpenDonate={() => setModalState({ type: 'donate' })} />

      <main className="flex-1">
        <HeroSpotlight
          activeId={activeSpotlightId}
          onSelectSpotlight={setActiveSpotlightId}
          onOpenArticle={(articleId) => setModalState({ type: 'article', articleId })}
          onOpenArchive={(publicationFilter, initialQuery) =>
            setModalState({ type: 'archive', publicationFilter, initialQuery })
          }
          onOpenMemberPortal={() => setModalState({ type: 'memberPortal' })}
        />

        <ActionTrio
          onOpenNewsletter={() => setModalState({ type: 'newsletter' })}
          onOpenMembership={() => setModalState({ type: 'membership' })}
          onOpenDonate={() => setModalState({ type: 'donate' })}
        />

        <NewsAndFieldSchool
          onOpenArticle={(articleId) => setModalState({ type: 'article', articleId })}
          onOpenFieldSchool={() => setModalState({ type: 'fieldSchool' })}
        />

        <EventsSection
          onSelectEvent={(event) => setModalState({ type: 'event', event })}
          onOpenAllEvents={() => setModalState({ type: 'allEvents' })}
        />

        <PublicationsSection
          onOpenArticle={(articleId) => setModalState({ type: 'article', articleId })}
          onOpenArchive={(publicationFilter) =>
            setModalState({ type: 'archive', publicationFilter })
          }
          onOpenDonate={() => setModalState({ type: 'donate' })}
        />
      </main>

      <TrustAndFooter
        onOpenFinancials={() => setModalState({ type: 'financials' })}
        onOpenEthics={() => setModalState({ type: 'ethics' })}
        onOpenArchive={() => setModalState({ type: 'archive' })}
        onOpenMembership={() => setModalState({ type: 'membership' })}
        onOpenDonate={() => setModalState({ type: 'donate' })}
      />

      <InteractiveModals
        modalState={modalState}
        onClose={() => setModalState({ type: 'none' })}
        onSelectEvent={(event) => setModalState({ type: 'event', event })}
        events={UPCOMING_EVENTS}
      />
    </div>
  );
}
