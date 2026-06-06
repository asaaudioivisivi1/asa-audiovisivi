interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export function Logo({ size = "md", className = "" }: LogoProps) {
  const sizes = {
    sm: "text-lg",
    md: "text-xl md:text-2xl",
    lg: "text-3xl md:text-5xl",
    xl: "text-5xl md:text-7xl",
  };
  return (
    <span className={`wordmark ${sizes[size]} flex items-baseline gap-2 ${className}`}>
      <span className="asa chrome-text">ASA</span>
      <span className="av chrome-text-soft">audiovisivi</span>
    </span>
  );
}
