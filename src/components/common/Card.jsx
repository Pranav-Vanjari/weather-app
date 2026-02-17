export default function Card({ children }) {
  return (
    <div
      style={{
        background: "var(--bg-glass)",
        backdropFilter: "var(--blur)",
        WebkitBackdropFilter: "var(--blur)",
        borderRadius: "var(--radius-lg)",
        padding: "20px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
        transition: "transform 0.2s ease",
      }}
    >
      {children}
    </div>
  );
}
