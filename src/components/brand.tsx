import Image from "next/image";

export function BrandLogo({
  href = "/",
  priority = false,
  compact = false,
}: {
  href?: string;
  priority?: boolean;
  compact?: boolean;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200"
      aria-label="PT DigitalTech Solusi Nusantara"
    >
      <Image
        src="/logo-dtn.png"
        alt="PT DigitalTech Solusi Nusantara"
        width={240}
        height={80}
        priority={priority}
        sizes={compact ? "(min-width: 768px) 220px, 160px" : "(min-width: 1024px) 280px, (min-width: 768px) 245px, 175px"}
        className={
          compact
            ? "h-auto w-[160px] object-contain md:w-[220px]"
            : "h-auto w-[175px] object-contain md:w-[245px] lg:w-[280px]"
        }
      />
    </a>
  );
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="#25D366"
        d="M16 3.2c-7.05 0-12.8 5.64-12.8 12.58 0 2.38.68 4.69 1.96 6.68L3.2 28.8l6.54-1.9A12.96 12.96 0 0 0 16 28.36c7.05 0 12.8-5.64 12.8-12.58S23.05 3.2 16 3.2Z"
      />
      <path
        fill="#fff"
        d="M22.91 18.89c-.37-.18-2.2-1.08-2.54-1.2-.34-.12-.59-.18-.84.19-.25.37-.96 1.2-1.18 1.44-.22.25-.43.28-.8.1-.37-.19-1.57-.58-2.99-1.84a11.13 11.13 0 0 1-2.07-2.57c-.22-.37-.02-.57.16-.75.17-.17.37-.43.56-.65.18-.22.25-.37.37-.62.12-.25.06-.46-.03-.65-.09-.18-.84-2.02-1.15-2.76-.3-.72-.61-.62-.84-.63h-.72c-.25 0-.65.09-.99.46-.34.37-1.3 1.27-1.3 3.09 0 1.82 1.33 3.58 1.52 3.83.19.25 2.62 4 6.35 5.6.89.38 1.58.61 2.12.78.89.28 1.71.24 2.35.15.72-.11 2.2-.9 2.51-1.77.31-.87.31-1.61.22-1.77-.09-.15-.34-.24-.71-.43Z"
      />
    </svg>
  );
}
