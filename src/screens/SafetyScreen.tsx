import { CloudOff, Siren } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmergencyNumbers } from '../components/EmergencyNumbers';
import { PersonalContact } from '../components/PersonalContact';
import { checklist } from '../data/checklist';
import { useI18n } from '../i18n';
import { setState, useAppState } from '../lib/store';

export function SafetyScreen() {
  const { t, pick } = useI18n();
  const { checked } = useAppState();
  const toggle = (id: string) =>
    setState({ checked: checked.includes(id) ? checked.filter((item) => item !== id) : [...checked, id] });

  return (
    <div className="page">
      <h1>{t.safety.title}</h1>
      <section className="sos-banner">
        <Siren aria-hidden size={32} />
        <div><h2>{t.safety.sos}</h2><p>{t.safety.sosLead}</p></div>
        <Link to="/sos" className="button danger">{t.safety.openSos}</Link>
      </section>

      <div className="safety-grid">
        <section id="checklist">
          <div className="heading-row">
            <h2>{t.safety.checklist}</h2>
            <span className="muted">{checked.length}/{checklist.length} {t.safety.progress}</span>
          </div>
          <progress max={checklist.length} value={checked.length} aria-label={t.safety.checklist} />
          <ul className="checklist">
            {checklist.map((item) => (
              <li key={item.id}>
                <label><input type="checkbox" checked={checked.includes(item.id)} onChange={() => toggle(item.id)} /><span>{pick(item.label)}</span></label>
              </li>
            ))}
          </ul>
          {checked.length > 0 && <button type="button" className="button quiet" onClick={() => setState({ checked: [] })}>{t.safety.resetList}</button>}
        </section>

        <div>
          <section id="numbers">
            <h2>{t.safety.numbers}</h2>
            <EmergencyNumbers />
          </section>
          <section>
            <h2>{t.safety.contact}</h2>
            <p>{t.safety.contactLead}</p>
            <PersonalContact />
          </section>
          <section id="weather">
            <h2>{t.safety.weather}</h2>
            <div className="weather">
              <CloudOff aria-hidden size={32} />
              <div>
                <strong>{t.safety.weatherNone}</strong>
                <p>{t.safety.weatherBody}</p>
                <a href="https://severeweather.wmo.int/" target="_blank" rel="noreferrer">{t.safety.weatherLink}</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
