export default function Button({
  children,
  variant = "primary",
  className = "",
  disabled = false,
  ...props
}) {
  const variants = {
    primary:
      "bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 focus:ring-indigo-300",
    secondary:
      "bg-white text-indigo-700 shadow-md shadow-indigo-100 ring-1 ring-indigo-100 hover:bg-indigo-50 focus:ring-indigo-200",
    success:
      "bg-emerald-500 text-white shadow-lg shadow-emerald-200 hover:bg-emerald-600 focus:ring-emerald-300",
    danger:
      "bg-rose-500 text-white shadow-lg shadow-rose-200 hover:bg-rose-600 focus:ring-rose-300",
  };

  return (
    <button
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-6 py-3 text-base font-extrabold transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none ${variants[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
