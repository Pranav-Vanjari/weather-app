export default function ErrorCard({ message }) {
  return (
    <div
      style={{
        background: "#2a1020",
        color: "#ffb3b3",
        padding: "20px",
        borderRadius: "16px",
      }}
    >
      <strong>Error</strong>
      <p>{message}</p>
    </div>
  );
}
