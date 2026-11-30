type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  const imagePath = encodeURI("/Logo GLOBAL Advanced Consulting.png");

  return (
    <div className="flex items-center justify-center">
      <img
        src={imagePath}
        alt="GLOBAL Advanced Consulting"
        className={compact ? "h-14 w-auto object-contain sm:h-16" : "h-20 w-auto object-contain sm:h-24"}
      />
    </div>
  );
}
