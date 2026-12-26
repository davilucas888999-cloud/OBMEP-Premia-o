/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { EditionOfficialView } from './components/EditionOfficialView';
import { HomeView } from './components/HomeView';
import { EDITIONS } from './data/editions';
import { EditionSubPage } from './types/obmep';
import {
  findEditionBySlug,
  parseRouteHash,
  sortEditionsDescending,
} from './utils/editionUtils';

export default function App() {
  const sortedEditions = useMemo(() => sortEditionsDescending(EDITIONS), []);
  const [routeHash, setRouteHash] = useState<string>(() => window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRouteHash(window.location.hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const parsedRoute = useMemo(() => parseRouteHash(routeHash), [routeHash]);
  const activeEdition = useMemo(
    () =>
      parsedRoute.view === 'edition'
        ? findEditionBySlug(sortedEditions, parsedRoute.slug)
        : undefined,
    [parsedRoute, sortedEditions],
  );

  // Sync document title and scroll to top on route change
  useEffect(() => {
    if (activeEdition) {
      document.title = `Premiação ${activeEdition.displayLabel} - Abre Campo`;
      window.scrollTo({ top: 0 });
    } else {
      document.title = 'OBMEP Abre Campo — Premiados da OBMEP';
      window.scrollTo({ top: 0 });
    }
  }, [activeEdition, parsedRoute.subPage]);

  const navigateHome = useCallback(() => {
    window.location.hash = '#/';
    window.scrollTo({ top: 0 });
  }, []);

  const navigateToEdition = useCallback((slug: string) => {
    window.location.hash = `#/edicao/${slug}`;
    window.scrollTo({ top: 0 });
  }, []);

  const navigateSubPage = useCallback(
    (subPage: EditionSubPage | null) => {
      if (!activeEdition) return;
      window.location.hash = subPage
        ? `#/edicao/${activeEdition.slug}/${subPage}`
        : `#/edicao/${activeEdition.slug}`;
      window.scrollTo({ top: 0 });
    },
    [activeEdition],
  );

  if (activeEdition) {
    return (
      <div className="min-h-screen w-full bg-white text-[#1A1A1A]">
        <EditionOfficialView
          edition={activeEdition}
          subPage={parsedRoute.subPage}
          onNavigateSubPage={navigateSubPage}
          onBackHome={navigateHome}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white text-[#1A1A1A]">
      <HomeView editions={sortedEditions} onSelectEdition={navigateToEdition} />
    </div>
  );
}
