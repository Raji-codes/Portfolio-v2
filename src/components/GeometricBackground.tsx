export default function GeometricBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div
        className="absolute -top-40 left-1/4 w-[480px] h-[480px] rounded-full blur-[160px] opacity-[0.08]"
        style={{ backgroundColor: 'var(--syntax-cyan)' }}
      />
      <div
        className="absolute bottom-[-10%] right-1/4 w-[420px] h-[420px] rounded-full blur-[160px] opacity-[0.07]"
        style={{ backgroundColor: 'var(--syntax-purple)' }}
      />
    </div>
  );
}
