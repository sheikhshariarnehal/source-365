import { getTrackingSettings } from '@/lib/data/public';
import { resolveActiveTracking } from '@/lib/tracking/config';
import TrackingScripts from './TrackingScripts';

export default async function SiteTracking() {
  const settings = await getTrackingSettings();
  const active = resolveActiveTracking(settings, {
    isProduction: process.env.NODE_ENV === 'production',
  });

  if (!active.shouldFire || !active.hasAnyActiveTag) {
    return null;
  }

  return <TrackingScripts active={active} />;
}
