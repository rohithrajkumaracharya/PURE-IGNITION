export type AnalyticsEventName =
  | 'language_toggle'
  | 'service_view'
  | 'whatsapp_click'
  | 'call_click'
  | 'directions_click'
  | 'enquiry_step'
  | 'enquiry_submit'
  | 'faq_open';

export interface AnalyticsEvent {
  event: AnalyticsEventName;
  payload?: Record<string, string | number | boolean>;
  timestamp: string;
}

const sessionEvents: AnalyticsEvent[] = [];

export function trackEvent(
  event: AnalyticsEventName,
  payload?: Record<string, string | number | boolean>
): void {
  const entry: AnalyticsEvent = {
    event,
    payload,
    timestamp: new Date().toISOString(),
  };
  sessionEvents.push(entry);

  // Push to dataLayer if an analytics tag is wired in production
  if (typeof window !== 'undefined') {
    const win = window as unknown as { dataLayer?: AnalyticsEvent[] };
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(entry);
    }
  }
}

export function getRecordedEvents(): readonly AnalyticsEvent[] {
  return sessionEvents;
}
