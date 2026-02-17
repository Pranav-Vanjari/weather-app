import "./LoadingSkeleton.css";

export default function LoadingSkeleton() {
  return (
    <div className="skeleton">
      <div className="line large"></div>
      <div className="line medium"></div>
      <div className="line small"></div>
    </div>
  );
}
