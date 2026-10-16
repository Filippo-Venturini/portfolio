export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-14 flex items-baseline justify-between">
      <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[.08em] text-paper">
        {children}
      </h2>
    </div>
  );
}
