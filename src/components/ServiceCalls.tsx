import { Phone } from 'lucide-react';
import type { EmergencyService } from '../data/emergency';
import { useI18n } from '../i18n';
import { telLink } from '../lib/phone';

/** Links that open the phone's dialler. The hiker still presses call. */
export function ServiceCalls({ services }: { services: EmergencyService[] }) {
  const { t } = useI18n();
  return (
    <ul className="calls">
      {services.map((service) => (
        <li key={service.kind}>
          <a href={telLink(service.number)} className="call">
            <Phone aria-hidden size={24} />
            <span>{t.safety.services[service.kind]}</span>
            <bdi dir="ltr">{service.number}</bdi>
          </a>
        </li>
      ))}
    </ul>
  );
}
