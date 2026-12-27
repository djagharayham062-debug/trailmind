import { BadgeCheck, Pencil, TriangleAlert } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { NUMBERS_CHECKED_ON } from '../data/emergency';
import { useEmergency } from '../hooks/useEmergency';
import { useI18n } from '../i18n';
import { isValidPhone } from '../lib/phone';
import { setState, useAppState, type CountrySettings } from '../lib/store';
import { CountrySelect } from './CountrySelect';
import { Notice } from './Notice';
import { ServiceCalls } from './ServiceCalls';

const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

export function EmergencyNumbers() {
  const { country } = useAppState();
  return (
    <>
      <CountrySelect />
      {/* Keyed so an open edit form never carries over to another country. */}
      {country && <CountryNumbers key={country} />}
    </>
  );
}

function CountryNumbers() {
  const { t, pick, date } = useI18n();
  const { countrySettings } = useAppState();
  const emergency = useEmergency();
  const [draft, setDraft] = useState<string[] | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  if (!emergency) return null;
  const { country, info, services, confirmedOn, edited } = emergency;

  const save = (settings: CountrySettings) =>
    setState({ countrySettings: { ...countrySettings, [country]: settings } });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft) return;
    if (!draft.every(isValidPhone)) return setShowErrors(true);
    // Changed numbers have to be confirmed again.
    save({ services: services.map((s, i) => ({ ...s, number: draft[i]!.trim() })), confirmedOn: null });
    setDraft(null);
  };

  if (draft) {
    return (
      <form className="stack" onSubmit={submit} noValidate>
        <h3>{t.safety.editTitle}</h3>
        {services.map((service, i) => {
          const invalid = showErrors && !isValidPhone(draft[i]!);
          return (
            <label key={service.kind} className="field">
              <span>{t.safety.services[service.kind]}</span>
              <input
                type="tel" dir="ltr" value={draft[i]} aria-invalid={invalid}
                onChange={(event) => setDraft(draft.map((v, j) => (j === i ? event.target.value : v)))}
              />
              {invalid && <small className="error">{t.safety.invalid}</small>}
            </label>
          );
        })}
        <div className="row">
          <button type="submit" className="button">{t.common.save}</button>
          <button type="button" className="button quiet" onClick={() => setDraft(null)}>{t.common.cancel}</button>
        </div>
      </form>
    );
  }

  return (
    <div className="stack">
      <ServiceCalls services={services} />
      {info.tip && <p>{pick(info.tip)}</p>}
      {confirmedOn ? (
        <Notice icon={BadgeCheck}>{t.safety.confirmed} {date(confirmedOn)}</Notice>
      ) : (
        <Notice icon={TriangleAlert} tone="warn">
          <strong>{t.safety.unconfirmed}</strong>
          <p>{t.safety.unconfirmedBody}</p>
          <button type="button" className="button small" onClick={() => save({ services, confirmedOn: today() })}>{t.safety.confirm}</button>
        </Notice>
      )}
      <p className="muted small-text">
        {edited && <>{t.safety.customised} </>}
        {t.safety.source}: <a href={info.source.url} target="_blank" rel="noreferrer"><bdi>{info.source.label}</bdi></a>, {t.safety.sourceChecked} {date(NUMBERS_CHECKED_ON)}
      </p>
      <div className="row">
        <button type="button" className="button quiet" onClick={() => { setShowErrors(false); setDraft(services.map((s) => s.number)); }}>
          <Pencil aria-hidden size={18} />{t.safety.editTitle}
        </button>
        {edited && <button type="button" className="button quiet" onClick={() => save({ services: info.services, confirmedOn: null })}>{t.safety.restore}</button>}
      </div>
    </div>
  );
}
