// Shared submission logic for BOTH enquiry forms (Modal + Inquiry section).
//
// Architecture: submit directly to a Google Form's public `formResponse`
// endpoint using a REAL HTML form POST (application/x-www-form-urlencoded)
// into a hidden iframe. This is the canonical Google Forms submission pattern.
//
// Google stores every response and (once linked) mirrors them into a Google
// Sheet — no Apps Script, no deployment, no server.

const FORM_ID = '1FAIpQLSfmjRGG2G_ZYLV4hyRGyMsgphgnCTNjYCQNqKFeSPKEdwAiHQ';

const ENTRY = {
  name:     'entry.1166345561',
  phone:    'entry.1492736252',
  email:    'entry.1203895536',
  category: 'entry.1524791915',
} as const;

const FORM_ACTION = `https://docs.google.com/forms/d/e/${FORM_ID}/formResponse`;

// Safety net: if the iframe never reports back, stop waiting.
const SUBMIT_TIMEOUT = 15000;

// Inline fallback copy — no i18n keys exist for these yet.
export const INQUIRY_SUBMIT_ERROR = 'Something went wrong. Please try again.';
export const INQUIRY_SUBMIT_LOADING = 'Sending…';

// Local development flag only. MUST stay false in committed/production code.
// When true, logs generic lifecycle events to the console — never the payload,
// endpoint, entry IDs, or any user-submitted values.
const DEBUG = false;

function dbg(event: string): void {
  if (DEBUG) console.debug('[inquiry]', event);
}

export interface InquiryPayload {
  name: string;
  phone: string;
  email: string;
  category: string;
}

// Resolves once the Google response has loaded into the hidden iframe;
// rejects on timeout. Builds a genuine browser form POST so Google records it.
export function submitInquiry(payload: InquiryPayload): Promise<void> {
  return new Promise((resolve, reject) => {
    const fields: Record<string, string> = {
      [ENTRY.name]:     payload.name,
      [ENTRY.phone]:    payload.phone,
      [ENTRY.email]:    payload.email,
      [ENTRY.category]: payload.category,
    };

    dbg('submit start');

    // Unique hidden iframe target so the page never navigates away.
    const iframeName = `aura-gform-${Date.now()}`;
    const iframe = document.createElement('iframe');
    iframe.name = iframeName;
    iframe.setAttribute('aria-hidden', 'true');
    iframe.setAttribute('tabindex', '-1');
    iframe.style.display = 'none';

    const form = document.createElement('form');
    form.action = FORM_ACTION;
    form.method = 'POST';
    form.target = iframeName;
    form.acceptCharset = 'utf-8';
    form.style.display = 'none';

    for (const [key, value] of Object.entries(fields)) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value ?? '';
      form.appendChild(input);
    }

    let settled = false;

    const cleanup = () => {
      window.clearTimeout(timer);
      iframe.removeEventListener('load', onLoad);
      window.setTimeout(() => { form.remove(); iframe.remove(); }, 0);
    };

    const onLoad = () => {
      if (settled) return;
      // The initial about:blank load is same-origin and readable — ignore it.
      // After the POST, the iframe navigates to docs.google.com; reading its
      // location then throws (cross-origin) → that's our real success signal.
      try {
        if (iframe.contentWindow?.location.href === 'about:blank') return;
      } catch {
        /* cross-origin access threw → navigated to Google → success */
      }
      settled = true;
      cleanup();
      dbg('submit complete');
      resolve();
    };

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      dbg('submit timeout');
      reject(new Error('Google Form submission timed out'));
    }, SUBMIT_TIMEOUT);

    iframe.addEventListener('load', onLoad);
    document.body.appendChild(iframe);
    document.body.appendChild(form);
    form.submit();
  });
}
