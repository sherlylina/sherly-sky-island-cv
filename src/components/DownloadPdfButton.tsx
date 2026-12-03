'use client';

export function DownloadPdfButton() {
  return (
    <button
      type="button"
      className="download-pdf-btn"
      onClick={() => window.print()}
    >
      Download PDF
    </button>
  );
}
