// Contact number: 595 56 99 99  →  +995 595 56 99 99
const PHONE = '995595569999';

// Simple, refinable heuristic: UA sniff OR a narrow viewport counts as mobile.
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const uaMobile =
    /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|BlackBerry|webOS|Mobile/i.test(
      navigator.userAgent,
    );
  const narrow = window.matchMedia('(max-width: 768px)').matches;
  return uaMobile || narrow;
}

// Desktop → open WhatsApp; mobile → start a phone call.
export function openContact(): void {
  if (isMobileDevice()) {
    window.location.href = `tel:+${PHONE}`;
  } else {
    window.open(`https://wa.me/${PHONE}`, '_blank', 'noopener,noreferrer');
  }
}
