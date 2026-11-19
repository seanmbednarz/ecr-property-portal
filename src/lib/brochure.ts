// Brochures can be a PDF or a single flyer image (PNG / JPEG).
export const BROCHURE_ACCEPT = '.pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg';

export function brochureExt(file: File): 'pdf' | 'png' | 'jpg' {
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  if (type === 'image/png' || name.endsWith('.png')) return 'png';
  if (type === 'image/jpeg' || type === 'image/jpg' || /\.jpe?g$/.test(name)) return 'jpg';
  return 'pdf';
}

export function isImageBrochureUrl(url: string): boolean {
  return /\.(png|jpe?g)(\?|#|$)/i.test(url);
}
