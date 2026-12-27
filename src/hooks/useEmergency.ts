import { emergencyByCountry } from '../data/emergency';
import { useAppState } from '../lib/store';

/** Numbers for the chosen country, with the hiker's edits applied. */
export function useEmergency() {
  const { country, countrySettings } = useAppState();
  if (!country) return null;
  const info = emergencyByCountry[country];
  const saved = countrySettings[country];
  const services = saved?.services ?? info.services;
  return {
    country,
    info,
    services,
    confirmedOn: saved?.confirmedOn ?? null,
    edited: services.some((service, i) => service.number !== info.services[i]?.number),
  };
}
