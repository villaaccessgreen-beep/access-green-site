export function waLink(whatsappNumber: string, message?: string): string {
  const base = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function telLink(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
