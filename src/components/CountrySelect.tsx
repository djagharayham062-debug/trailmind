import { countryCodes, emergencyByCountry, type CountryCode } from '../data/emergency';
import { useI18n } from '../i18n';
import { setState, useAppState } from '../lib/store';

export function CountrySelect() {
  const { t, pick } = useI18n();
  const { country } = useAppState();
  return (
    <label className="field">
      <span>{t.safety.country}</span>
      <select value={country ?? ''} onChange={(event) => setState({ country: (event.target.value || null) as CountryCode | null })}>
        <option value="">{t.safety.choose}</option>
        {countryCodes.map((code) => <option key={code} value={code}>{pick(emergencyByCountry[code].name)}</option>)}
      </select>
    </label>
  );
}
