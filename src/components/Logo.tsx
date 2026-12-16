import Image from "next/image";

type LogoProps = {
  compact?: boolean;
  className?: string;
  priority?: boolean;
};

export function Logo({ compact = false, className, priority = false }: LogoProps) {
  const imagePath = encodeURI("/Logo GLOBAL Advanced Consulting.png");

  return (
    <span className="flex items-center justify-center">
      <Image
        src={imagePath}
        alt="GLOBAL Advanced Consulting"
        width={1278}
        height={1230}
        sizes="180px"
        priority={priority}
        className={className ?? (compact ? "h-14 w-auto object-contain sm:h-16" : "h-20 w-auto object-contain sm:h-24")}
      />
    </span>
  );
}
