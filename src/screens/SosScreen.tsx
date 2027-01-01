import { Copy, LocateFixed, LocateOff, MapPinned, MessageSquareText, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { CountryCheck } from '../components/CountryCheck';
import { CountrySelect } from '../components/CountrySelect';
import { Notice } from '../components/Notice';
import { ServiceCalls } from '../components/ServiceCalls';
import { findTrail } from '../data/trails';
import { useEmergency } from '../hooks/useEmergency';
import { useGeolocation } from '../hooks/useGeolocation';
import { useNow } from '../hooks/useNow';
import { useI18n } from '../i18n';
import { formatCoordinates } from '../lib/geo';
import { smsLink } from '../lib/phone';
import { useAppState } from '../lib/store';

/**
 * Helps the hiker call for help. No rescue service is connected, so this
 * screen must never say or imply that an alert was sent.
 */
export function SosScreen() {
  const { t, pick, distance, ago } = useI18n();
  const { contact, hike } = useAppState();
  const emergency = useEmergency();
  const { status, fix, start } = useGeolocation();
  const now = useNow();
  const [copyResult, setCopyResult] = useState<'copied' | 'copyFailed' | null>(null);

  const trail = findTrail(hike?.trailId);
  const coordinates = fix && formatCoordinates(fix.position);
  const message = [
    coordinates ? `${t.sos.smsBody} ${coordinates} (± ${distance(fix.accuracyM)})` : t.sos.smsNoLocation,
    fix && `https://www.openstreetmap.org/?mlat=${fix.position[0].toFixed(5)}&mlon=${fix.position[1].toFixed(5)}#map=16/${fix.position[0].toFixed(5)}/${fix.position[1].toFixed(5)}`,
    trail && `${t.sos.smsTrail} ${pick(trail.name)}`,
  ].filter(Boolean).join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(coordinates!);
      setCopyResult('copied');
    } catch {
      setCopyResult('copyFailed');
    }
  };

  return (
    <div className="page sos">
      <h1>{t.sos.title}</h1>
      <Notice icon={TriangleAlert} tone="danger"><strong>{t.sos.notice}</strong><p>{t.sos.noticeBody}</p></Notice>

      <CountryCheck position={fix?.position ?? null} hasCountryList />

      <section>
        <h2>{emergency ? `${t.sos.numbersFor} ${pick(emergency.info.name)}` : t.sos.noCountry}</h2>
        {emergency ? (
          <>
            <ServiceCalls services={emergency.services} />
            {emergency.info.tip && <p>{pick(emergency.info.tip)}</p>}
            {!emergency.confirmedOn && <p className="muted small-text">{t.sos.unconfirmed}</p>}
          </>
        ) : (
          <>
            <p>{t.sos.noCountryBody}</p>
            <ServiceCalls services={[{ kind: 'all', number: '112' }]} />
          </>
        )}
        <CountrySelect />
      </section>

      <section>
        <h2>{t.sos.location}</h2>
        {fix && (
          <>
            <p>{t.sos.locationHint}</p>
            <div className="coordinates">
              <bdi dir="ltr">{coordinates}</bdi>
              <button type="button" className="button quiet small" onClick={copy}><Copy aria-hidden size={18} />{t.sos.copy}</button>
            </div>
            <p className="muted small-text">
              {t.map.accuracy} ± {distance(fix.accuracyM)} · {t.map.updated} {ago(Math.floor(Math.max(0, now - fix.timestamp) / 1000))}
            </p>
            <p role="status">{copyResult && t.sos[copyResult]}</p>
          </>
        )}
        {status !== 'active' && status !== 'idle' && (
          <Notice icon={status === 'locating' ? MapPinned : LocateOff} tone={status === 'locating' ? 'info' : 'warn'}>
            {status === 'lost' ? t.sos.lost : t.map[status]}
          </Notice>
        )}
        {['idle', 'denied', 'unavailable', 'lost'].includes(status) && (
          <button type="button" className="button" onClick={start}><LocateFixed aria-hidden size={20} />{status === 'idle' ? t.sos.getLocation : t.map.relocate}</button>
        )}
      </section>

      <section>
        <h2>{t.safety.contact}</h2>
        {contact ? (
            <a className="button quiet" href={smsLink(contact.phone, message)}><MessageSquareText aria-hidden size={20} />{t.sos.text} {contact.name}</a>
        ) : (
          <a className="button quiet" href={smsLink('', message)}><MessageSquareText aria-hidden size={20} />{t.sos.textAnyone}</a>
        )}
        <p className="muted small-text">{t.sos.textHint}</p>
      </section>

      <section>
        <h2>{t.sos.signal}</h2>
        <ol className="signals">{t.sos.signals.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>
    </div>
  );
}
