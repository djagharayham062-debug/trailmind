import { useState, type FormEvent } from 'react';
import { useI18n } from '../i18n';
import { isValidPhone } from '../lib/phone';
import { setState, useAppState } from '../lib/store';

export function PersonalContact() {
  const { t } = useI18n();
  const { contact } = useAppState();
  const [draft, setDraft] = useState<{ name: string; phone: string } | null>(null);
  const [showErrors, setShowErrors] = useState(false);

  const open = () => {
    setShowErrors(false);
    setDraft(contact ?? { name: '', phone: '' });
  };

  if (!draft) {
    return contact ? (
      <div className="stack">
        <p className="contact"><strong>{contact.name}</strong><bdi dir="ltr">{contact.phone}</bdi></p>
        <div className="row">
          <button type="button" className="button quiet" onClick={open}>{t.common.edit}</button>
          <button type="button" className="button quiet" onClick={() => setState({ contact: null })}>{t.safety.removeContact}</button>
        </div>
      </div>
    ) : (
      <button type="button" className="button quiet" onClick={open}>{t.safety.addContact}</button>
    );
  }

  const nameMissing = !draft.name.trim();
  const phoneInvalid = !isValidPhone(draft.phone);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (nameMissing || phoneInvalid) return setShowErrors(true);
    setState({ contact: { name: draft.name.trim(), phone: draft.phone.trim() } });
    setDraft(null);
  };

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <label className="field">
        <span>{t.safety.contactName}</span>
        <input value={draft.name} autoComplete="off" aria-invalid={showErrors && nameMissing} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
        {showErrors && nameMissing && <small className="error">{t.safety.nameRequired}</small>}
      </label>
      <label className="field">
        <span>{t.safety.contactPhone}</span>
        <input type="tel" dir="ltr" value={draft.phone} autoComplete="off" aria-invalid={showErrors && phoneInvalid} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
        {showErrors && phoneInvalid && <small className="error">{t.safety.invalid}</small>}
      </label>
      <div className="row">
        <button type="submit" className="button">{t.common.save}</button>
        <button type="button" className="button quiet" onClick={() => setDraft(null)}>{t.common.cancel}</button>
      </div>
    </form>
  );
}
