export default function PDFPrintButton() {
  return (
    <button
      type="button"
      className="action-link"
      onClick={() => window.print()}
      aria-label="このページを印刷する"
    >
      印刷する
    </button>
  );
}
