type ConversionType = "phone_call_click" | "whatsapp_click" | "form_submit";

export function trackConversion(type: ConversionType, label?: string) {
  if (typeof window === "undefined") return;

  const gtag = (window as typeof window & {
    gtag?: (...args: unknown[]) => void;
  }).gtag;

  if (!gtag) return;

  gtag("event", type, {
    event_category: "lead",
    event_label: label || type,
  });
}
