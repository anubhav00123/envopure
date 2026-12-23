type ConversionType = "phone_call_click" | "whatsapp_click" | "form_submit";

export function sendEventToAnalytics(
  type: ConversionType,
  label?: string
): void {
  if (typeof window === "undefined") return;

  const gtag = (window as typeof window & {
    gtag?: (...args: unknown[]) => void;
  }).gtag;

  const fbq = (window as typeof window & {
    fbq?: (action: string, event: string, params?: Record<string, string>) => void;
  }).fbq;

  if (gtag) {
    gtag("event", type, {
      event_category: "lead",
      event_label: label || type,
    });
  }

  if (fbq) {
    if (type === "form_submit") {
      fbq("track", "Lead", { content_name: label || "Website enquiry" });
    } else if (type === "whatsapp_click") {
      fbq("track", "Contact", { content_name: label || "WhatsApp" });
    } else if (type === "phone_call_click") {
      fbq("track", "Contact", { content_name: label || "Phone call" });
    }
  }
}

export const trackConversion = sendEventToAnalytics;
