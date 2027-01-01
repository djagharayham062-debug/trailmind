import { TriangleAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { emergencyByCountry, type CountryCode } from '../data/emergency';
import type { LatLng } from '../data/trails';
import { useI18n } from '../i18n';
import { adviseCountry } from '../lib/country';
import { setState, useAppState } from '../lib/store';
import { Notice } from './Notice';

interface CountryCheckProps {
  position: LatLng | null;
  trailCountry?: CountryCode;
  /** Hide the link to the Safety Center where the country list is already on screen. */
  hasCountryList?: boolean;
}

/** Warns when the emergency numbers don't match where the hiker is. */
export function CountryCheck({ position, trailCountry, hasCountryList = false }: CountryCheckProps) {
  const { t, pick } = useI18n();
  const { country } = useAppState();
  const advice = adviseCountry(country, position, trailCountry);
  if (advice.kind === 'ok') return null;

  const name = (code: CountryCode) => pick(emergencyByCountry[code].name);
  const saved = country ? `${t.country.saved} ${name(country)}.` : t.country.none;
  return (
    <Notice icon={TriangleAlert} tone="warn">
      {advice.kind === 'use' ? (
        <>
          {advice.byGps && <strong>{t.country.gps} {name(advice.country)}.</strong>}
          <p>{saved}</p>
          <button type="button" className="button small" onClick={() => setState({ country: advice.country })}>
            {t.country.use} {name(advice.country)}
          </button>
        </>
      ) : (
        <>
          <strong>{t.country.unknown}</strong>
          <p>{saved} {t.country.find}</p>
          {!hasCountryList && <Link className="button small" to="/safety#numbers">{t.safety.numbers}</Link>}
        </>
      )}
    </Notice>
  );
}
