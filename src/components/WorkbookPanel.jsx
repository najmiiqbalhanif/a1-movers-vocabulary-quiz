export default function WorkbookPanel({ children, className = "", color = "border-purple-500" }) {
  return (
    <div
      className={`rounded-[2rem] border-[3px] ${color} bg-white p-5 shadow-[6px_6px_0_#111] ${className}`}
    >
      {children}
    </div>
  );
}
