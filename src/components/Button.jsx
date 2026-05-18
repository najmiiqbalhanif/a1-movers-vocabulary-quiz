export default function Button({
  children,
  variant = "primary",
  className = "",
  disabled = false,
  ...props
}) {
  const variants = {
    primary:
      "border-black bg-purple-600 text-white shadow-[5px_5px_0_#111] hover:bg-purple-700 focus:ring-purple-200",
    secondary:
      "border-black bg-white text-purple-700 shadow-[5px_5px_0_#111] hover:bg-purple-50 focus:ring-purple-200",
    success:
      "border-black bg-emerald-500 text-white shadow-[5px_5px_0_#111] hover:bg-emerald-600 focus:ring-emerald-200",
    danger:
      "border-black bg-rose-500 text-white shadow-[5px_5px_0_#111] hover:bg-rose-600 focus:ring-rose-200",
  };

  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-[3px] px-6 py-3 text-base font-black transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
