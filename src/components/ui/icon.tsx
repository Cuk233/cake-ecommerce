import { cn } from "@/lib/utils";

interface IconProps {
  name: "close" | "calendar" | "chevron" | "eye-hide";
  size?: number;
  className?: string;
}

export function Icon({ name, size = 16, className }: IconProps) {
  const shared = cn("shrink-0", className);

  switch (name) {
    case "close":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={shared}
        >
          <path
            d="M1 1L15 15M15 1L1 15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "calendar":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={shared}
        >
          <path
            d="M3 2.5H13C13.2761 2.5 13.5 2.72386 13.5 3V13C13.5 13.2761 13.2761 13.5 13 13.5H3C2.72386 13.5 2.5 13.2761 2.5 13V3C2.5 2.72386 2.72386 2.5 3 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11 1.5V3.5M5 1.5V3.5M2.5 5.5H13.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevron":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className={shared}
        >
          <path
            d="M13 6L8 11L3 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "eye-hide":
      return (
        <svg
          width={size}
          height={Math.round((size / 14) * 7)}
          viewBox="0 0 14 7"
          fill="none"
          aria-hidden="true"
          className={shared}
        >
          <path
            d="M11.32 1.984L12.75 4.16M8.39 3.196L8.834 5.416M5.11 3.191L4.667 5.417M2.181 1.984L0.75 4.171M0.756 0.75C1.806 1.896 3.73 3.345 6.753 3.345C9.777 3.345 11.701 1.896 12.75 0.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
