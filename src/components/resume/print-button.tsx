"use client"

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex cursor-pointer items-center justify-center rounded-full border border-line-strong px-4 py-2 text-[0.8125rem] font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
    >
      Print / Save as PDF
    </button>
  )
}
