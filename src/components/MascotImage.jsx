const mascotPaths = {
  peeking: "/assets/characters/monkey-peeking.png",
  hanging: "/assets/characters/monkey-hanging.png",
};

export default function MascotImage({ type = "peeking", alt = "Monkey mascot", className = "" }) {
  return (
    <img
      src={mascotPaths[type]}
      alt={alt}
      className={`pointer-events-none select-none object-contain ${className}`}
    />
  );
}
