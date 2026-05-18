export default function WorkbookTitle({ children, as: Tag = "h1", className = "" }) {
  return (
    <Tag className={`workbook-title font-black leading-none ${className}`}>
      {children}
    </Tag>
  );
}
