// PROTOTYPE ONLY — when `src` is given, renders a real (freely-licensed
// stock) photo standing in for the client's own field photography. Falls
// back to a labeled desert-toned gradient block when no `src` is provided.
export function PlaceholderImage({
  label,
  className = "",
  tone = "green",
  src,
  eager = false,
  showLabel = true,
}: {
  label: string;
  className?: string;
  tone?: "green" | "earth" | "gold";
  src?: string;
  eager?: boolean;
  showLabel?: boolean;
}) {
  const gradients: Record<string, string> = {
    green: "from-arida-green-dark via-arida-green to-arida-gold",
    earth: "from-arida-earth via-arida-gold to-arida-cream",
    gold: "from-arida-gold via-arida-earth to-arida-green-dark",
  };

  return (
    <div
      className={`relative flex items-end overflow-hidden bg-gradient-to-br ${gradients[tone]} ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={label}
          loading={eager ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_60%)]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      {showLabel && (
        <span className="relative z-10 m-4 rounded-full bg-black/35 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}
