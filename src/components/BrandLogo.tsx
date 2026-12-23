import Image from "next/image";

/**
 * Cyber City brand lockup matching the official blue/red CC emblem.
 * Use variant="light" on white/light headers and variant="dark" on dark headers/footers.
 */
export default function BrandLogo({
  businessName = "Cyber City",
  tagline = "Internet Cafe & Online Services",
  variant = "light",
  size = "md",
}: {
  businessName?: string;
  tagline?: string;
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}) {
  const parts = businessName.trim().split(/\s+/);
  const firstWord = parts[0] || "Cyber";
  const restWords = parts.slice(1).join(" ");

  const imgDims =
    size === "lg"
      ? { w: 72, h: 40, box: "h-12 w-20 px-1.5 py-1" }
      : size === "sm"
        ? { w: 46, h: 25, box: "h-9 w-14 px-1 py-0.5" }
        : { w: 58, h: 32, box: "h-11 w-[68px] px-1.5 py-1" };

  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex shrink-0 items-center justify-center rounded-xl ${imgDims.box} ${
          variant === "dark"
            ? "bg-white shadow-sm ring-1 ring-white/25"
            : "bg-white ring-1 ring-slate-200/80 shadow-xs"
        }`}
      >
        <Image
          src="/images/cyber-city-logo.svg"
          alt={`${businessName} logo`}
          width={imgDims.w}
          height={imgDims.h}
          className="h-full w-full object-contain"
          priority={size !== "sm"}
        />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display font-extrabold tracking-tight italic ${
            size === "lg"
              ? "text-2xl"
              : size === "sm"
                ? "text-base"
                : "text-xl"
          }`}
        >
          <span className={variant === "dark" ? "text-white" : "text-[#062e91]"}>
            {firstWord}
          </span>
          {restWords && (
            <>
              {" "}
              <span
                className={
                  variant === "dark" ? "text-red-400" : "text-[#dc0b0b]"
                }
              >
                {restWords}
              </span>
            </>
          )}
        </span>
        {tagline && (
          <span
            className={`block text-[10.5px] font-bold tracking-wider uppercase ${
              variant === "dark" ? "text-teal-200" : "text-[#062e91]/80"
            }`}
          >
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
