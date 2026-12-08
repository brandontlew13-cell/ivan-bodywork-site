import { site } from "@/content/site";

/**
 * Turns the phone number as written in content/site.ts, like (312) 555-0100,
 * into the form a link needs, like +13125550100.
 * A ten-digit number is taken as a US number.
 */
export function dialable(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `+1${digits}` : `+${digits}`;
}

/**
 * The text-message link, or null while there is no phone number.
 * There is no call link: Ivan takes texts only.
 */
export const phoneLinks = site.phone
  ? { text: `sms:${dialable(site.phone)}` }
  : null;
