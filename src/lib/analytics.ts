declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

// Record a successful form submission. Never pass personal details here.
export function trackLead(formId: string) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'generate_lead', form_id: formId });
}
