export default function Deco({ className = "", ...props }) {
  return (
    <div
      aria-hidden
      {...props}
      className={`absolute pointer-events-none select-none ${className}`}
    />
  );
}
