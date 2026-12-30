type SiteLogoProps = {
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  priority?: boolean;
};

export default function SiteLogo({
  className = "",
  imgClassName = "h-[48px] w-auto object-contain",
  width = 128,
  height = 48,
  priority = false,
}: SiteLogoProps) {
  return (
    <span className={`site-logo ${className}`.trim()}>
      {/* SVG logos stay sharp and skip the Next image optimizer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/TKDN_Logo/ktn-logo-light.svg"
        alt="The Khmer Today"
        width={width}
        height={height}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        className={`site-logo-light ${imgClassName}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/TKDN_Logo/ktn-logo-dark.svg"
        alt=""
        width={width}
        height={height}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        aria-hidden="true"
        className={`site-logo-dark ${imgClassName}`}
      />
    </span>
  );
}
