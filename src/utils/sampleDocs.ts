import { DocumentId } from '../types/jansahay';

/**
 * Generates crisp, offline-safe SVG data URLs simulating scanned/photographed
 * civic documents so camera simulation & sample demo uploads always render cleanly.
 */
export function generateSampleDocumentPreview(docId: DocumentId, label: string): string {
  const paletteMap: Record<DocumentId, { bg: string; accent: string; code: string }> = {
    aadhaar: { bg: '#FFFBEB', accent: '#C2410C', code: 'XXXX-XXXX-4829' },
    bank_passbook: { bg: '#EFF6FF', accent: '#0B2545', code: 'A/C •••• 9104' },
    income_cert: { bg: '#ECFDF5', accent: '#0F5132', code: 'CERT-2026-8841' },
    land_record: { bg: '#F8FAFC', accent: '#0B2545', code: 'KHATA-104/B' },
    ration_card: { bg: '#FFF7ED', accent: '#C2410C', code: 'RC-IND-55210' },
    age_proof: { bg: '#F1F5F9', accent: '#0B2545', code: 'DOB-1958-04' },
  };

  const theme = paletteMap[docId] || { bg: '#F8FAFC', accent: '#0B2545', code: 'DOC-VERIFIED' };
  const safeLabel = label.replace(/[<>&'"]/g, '').slice(0, 28);

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220">
      <rect width="360" height="220" rx="14" fill="${theme.bg}" stroke="#CBD5E1" stroke-width="2"/>
      <rect x="0" y="0" width="360" height="42" rx="14" fill="${theme.accent}"/>
      <rect x="0" y="28" width="360" height="14" fill="${theme.accent}"/>
      <text x="20" y="27" font-family="sans-serif" font-size="14" font-weight="700" fill="#FFFFFF">${safeLabel}</text>
      <rect x="20" y="62" width="72" height="84" rx="8" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/>
      <circle cx="56" cy="92" r="16" fill="#94A3B8"/>
      <path d="M32 138 C32 120 80 120 80 138" fill="#94A3B8"/>
      <rect x="110" y="66" width="190" height="12" rx="4" fill="#334155"/>
      <rect x="110" y="90" width="145" height="10" rx="4" fill="#64748B"/>
      <rect x="110" y="112" width="170" height="10" rx="4" fill="#64748B"/>
      <text x="110" y="148" font-family="monospace" font-size="15" font-weight="700" fill="${theme.accent}">${theme.code}</text>
      <rect x="20" y="170" width="320" height="28" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="32" y="189" font-family="sans-serif" font-size="12" font-weight="600" fill="#0F5132">Clear scan captured · Ready to attach</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
