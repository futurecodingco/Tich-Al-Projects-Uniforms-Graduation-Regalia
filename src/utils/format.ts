export const WHATSAPP_NUMBER_DISPLAY = '+27 76 473 1677';
export const WHATSAPP_NUMBER_RAW = '27764731677';
export const ALT_PHONE_DISPLAY = '069 146 3376';
export const COMPANY_EMAIL = 'info.tichandalgrad@gmail.com';
export const COMPANY_REG = '2025/532071/07';

export function formatZAR(amount: number): string {
  return `R ${amount.toLocaleString('en-ZA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}
