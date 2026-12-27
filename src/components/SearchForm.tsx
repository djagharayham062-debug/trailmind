import { Search, X } from 'lucide-react';
import { useI18n } from '../i18n';

interface SearchFormProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
}

export function SearchForm({ value, onChange, onSubmit }: SearchFormProps) {
  const { t } = useI18n();
  return (
    <form
      className="search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.();
      }}
    >
      <Search aria-hidden size={20} />
      <input
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        aria-label={t.search.label}
        placeholder={t.search.placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button type="button" className="icon-button" aria-label={t.search.clear} onClick={() => onChange('')}>
          <X aria-hidden size={18} />
        </button>
      )}
      {onSubmit && <button type="submit" className="button">{t.search.submit}</button>}
    </form>
  );
}
