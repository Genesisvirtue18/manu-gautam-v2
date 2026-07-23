import logo from "../assests/logo.webp"
type BrandLogoProps = {
  className?: string;
  compact?: boolean;
};

export default function BrandLogo({ className = "", compact = false }: BrandLogoProps) {
  return (
    <img
      src={logo.src}
      alt="Dr. Manu Gautam Orthopaedic Surgeon"
      className={`${compact ? "h-10 w-auto" : "h-14 w-auto"} ${className}`.trim()}
      loading="eager"
    />
  );
}
