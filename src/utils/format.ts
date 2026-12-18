import { CheckoutFormData, DeliveryMethod } from '../types';

export const WHATSAPP_NUMBER_DISPLAY = '+27 76 473 1677';
export const WHATSAPP_NUMBER_RAW = '27764731677';
export const ALT_PHONE_DISPLAY = '069 146 3376';
export const COMPANY_EMAIL = 'info.tichandalgrad@gmail.com';
export const COMPANY_REG = '2025/532071/07';

export const SOCIAL_FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61557236372710';
export const SOCIAL_INSTAGRAM_URL = 'https://www.instagram.com/tichalprojects';
export const SOCIAL_TIKTOK_URL = 'https://www.tiktok.com/@tich..al.projects';

export const SADC_COUNTRIES = ['Zimbabwe', 'Namibia', 'Botswana'] as const;

export const FREE_DELIVERY_THRESHOLD = 3500;
export const COURIER_FEE = 120;
export const PAXI_STANDARD_FEE = 60;
export const PAXI_EXPRESS_FEE = 110;

export function formatZAR(amount: number): string {
  return `R ${amount.toLocaleString('en-ZA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export function getShippingFee(method: DeliveryMethod, subtotal: number): number {
  if (method === 'collection' || method === 'sadc_export' || subtotal >= FREE_DELIVERY_THRESHOLD) {
    return 0;
  }
  if (method === 'paxi_standard') return PAXI_STANDARD_FEE;
  if (method === 'paxi_express') return PAXI_EXPRESS_FEE;
  return COURIER_FEE;
}

export function formatDeliverySummary(customer: CheckoutFormData): string {
  if (customer.deliveryMethod === 'collection') {
    return 'JHB CBD Workshop Collection (President Street)';
  }
  if (customer.deliveryMethod === 'sadc_export') {
    const dest = [customer.exportCountry ?? 'Zimbabwe / Namibia / Botswana', customer.city?.trim()]
      .filter(Boolean)
      .join(' — ');
    return `SADC Cross-Border Supply (${dest}) · Freight at Client's Cost`;
  }
  if (
    customer.deliveryMethod === 'paxi_standard' ||
    customer.deliveryMethod === 'paxi_express'
  ) {
    const tier =
      customer.deliveryMethod === 'paxi_express'
        ? 'PAXI Express (3–5 Business Days · PEP Store)'
        : 'PAXI Standard (7–9 Business Days · PEP Store)';
    const pointParts = [
      customer.paxiStoreName?.trim(),
      customer.paxiPointCode?.trim() ? `Code: ${customer.paxiPointCode.trim().toUpperCase()}` : '',
      customer.city?.trim(),
      customer.province?.trim(),
    ].filter(Boolean);
    return pointParts.length > 0 ? `${tier} — ${pointParts.join(', ')}` : tier;
  }
  return `Nationwide Courier — ${customer.address}, ${customer.city}, ${customer.province} ${customer.postalCode}`.trim();
}
