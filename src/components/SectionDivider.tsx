export function SectionDivider() {
  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className="relative h-px w-full bg-[var(--border-hairline)]"
    >
      <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-[var(--border-strong)] to-transparent" />
    </div>
  );
}
