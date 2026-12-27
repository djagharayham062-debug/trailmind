import { WifiOff } from 'lucide-react';
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { BottomNav, Header } from './components/Chrome';
import { EmptyState } from './components/EmptyState';
import { Notice } from './components/Notice';
import { useOnline } from './hooks/useOnline';
import { useI18n } from './i18n';
import { HomeScreen } from './screens/HomeScreen';
import { MapScreen } from './screens/MapScreen';
import { SafetyScreen } from './screens/SafetyScreen';
import { SosScreen } from './screens/SosScreen';
import { TrailScreen } from './screens/TrailScreen';
import { TrailsScreen } from './screens/TrailsScreen';

export function App() {
  const { t } = useI18n();
  const { pathname, hash, key } = useLocation();
  const online = useOnline();
  // The map screen explains connection problems itself, in more detail.
  const onMap = pathname.startsWith('/map');

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return (
    <>
      <Header />
      {!online && !onMap && (
        <Notice icon={WifiOff} className="offline-bar">{t.common.offline}</Notice>
      )}
      <main key={pathname} className="screen">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/trails" element={<TrailsScreen />} />
          <Route path="/trails/:id" element={<TrailScreen />} />
          <Route path="/map" element={<MapScreen />} />
          <Route path="/map/:id" element={<MapScreen />} />
          <Route path="/safety" element={<SafetyScreen />} />
          <Route path="/sos" element={<SosScreen />} />
          <Route path="*" element={<EmptyState title={t.common.notFound} to="/" action={t.common.goHome} />} />
        </Routes>
      </main>
      <BottomNav />
    </>
  );
}
