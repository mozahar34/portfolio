export function getResumePdfHref(resumePdfUrl: string): string {
  return `${import.meta.env.BASE_URL}${resumePdfUrl.replace(/^\.\//, '')}`;
}

export async function downloadResumePdf(
  pdfHref: string,
  filename: string
): Promise<void> {
  try {
    const response = await fetch(pdfHref, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const buffer = await response.arrayBuffer();
    const header = new TextDecoder('latin1').decode(
      new Uint8Array(buffer.slice(0, 5))
    );
    if (header !== '%PDF-') {
      throw new Error('Invalid PDF header');
    }
    const blob = new Blob([buffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  } catch {
    const a = document.createElement('a');
    a.href = pdfHref;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
}
