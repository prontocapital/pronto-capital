import type { ComponentProps } from "react";

type IconProps = ComponentProps<"svg"> & {
  title?: string;
};

function Svg({ title, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export type ProductIconKey =
  | "bolt"
  | "clock"
  | "shield"
  | "logbook"
  | "calendar"
  | "document"
  | "wallet"
  | "briefcase"
  | "school"
  | "car"
  | "shop"
  | "growth"
  | "hands"
  | "checklist";

export function ProductIcon({ name, title, ...props }: { name: ProductIconKey } & IconProps) {
  switch (name) {
    case "bolt":
      return (
        <Svg title={title ?? "Fast"} {...props}>
          <path
            d="M13 2L3 14h7l-1 8 12-14h-7l-1-6z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case "clock":
      return (
        <Svg title={title ?? "Quick"} {...props}>
          <path
            d="M12 21a9 9 0 1 0-9-9 9 9 0 0 0 9 9Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 7v6l4 2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case "shield":
      return (
        <Svg title={title ?? "Secure"} {...props}>
          <path
            d="M12 2l8 4v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 12.2l2.1 2.1 4.9-5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case "logbook":
      return (
        <Svg title={title ?? "Logbook"} {...props}>
          <path
            d="M7 4h10a2 2 0 0 1 2 2v13a1 1 0 0 1-1.2 1l-2.8-.6-2.8.6-2.8-.6-2.8.6A1 1 0 0 1 5 19V6a2 2 0 0 1 2-2z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8 8h8M8 11h6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </Svg>
      );
    case "calendar":
      return (
        <Svg title={title ?? "Flexible"} {...props}>
          <path
            d="M7 3v3M17 3v3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M5 7h14v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8 11h3M13 11h3M8 15h3M13 15h3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </Svg>
      );
    case "document":
      return (
        <Svg title={title ?? "Documents"} {...props}>
          <path
            d="M8 2h7l4 4v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M15 2v5h5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9 12h6M9 16h6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </Svg>
      );
    case "wallet":
      return (
        <Svg title={title ?? "Cash"} {...props}>
          <path
            d="M4 7a3 3 0 0 1 3-3h12v4H7a1 1 0 0 0 0 2h12v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M16 14h3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </Svg>
      );
    case "briefcase":
      return (
        <Svg title={title ?? "Business"} {...props}>
          <path
            d="M9 6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2H9V6z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M4 8h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M4 13h16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </Svg>
      );
    case "school":
      return (
        <Svg title={title ?? "School"} {...props}>
          <path
            d="M12 3l9 5-9 5-9-5 9-5z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M6 10v6c2 1.5 4 2.2 6 2.2s4-.7 6-2.2v-6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M21 8v6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </Svg>
      );
    case "car":
      return (
        <Svg title={title ?? "Vehicle"} {...props}>
          <path
            d="M6 15l1.2-4.2A3 3 0 0 1 10.1 9h3.8a3 3 0 0 1 2.9 1.8L18 15"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M6 15h12v4a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1H9.5v1a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 15.8h.01M15.5 15.8h.01"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </Svg>
      );
    case "shop":
      return (
        <Svg title={title ?? "Shop"} {...props}>
          <path
            d="M4 10l1-5h14l1 5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M5 10v10h14V10"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9 20v-6h6v6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case "growth":
      return (
        <Svg title={title ?? "Growth"} {...props}>
          <path
            d="M4 18V6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M4 18h16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M7 14l3-3 3 2 5-6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 7h2v2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case "hands":
      return (
        <Svg title={title ?? "Support"} {...props}>
          <path
            d="M8.5 12.5l2.2-2.2a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8l-2.7 2.7a3 3 0 0 1-2.1.9H8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M8 17H5.5A1.5 1.5 0 0 1 4 15.5v-2A1.5 1.5 0 0 1 5.5 12H8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M14 12h4.5A1.5 1.5 0 0 1 20 13.5v2A1.5 1.5 0 0 1 18.5 17H14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </Svg>
      );
    case "checklist":
      return (
        <Svg title={title ?? "Checklist"} {...props}>
          <path
            d="M9 4h6l1 2h3v15H5V6h3l1-2z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9 4h6v4H9V4z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 12.1l1.2 1.2 2-2.2M8.2 16.5l1.2 1.2 2-2.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.5 12.2H17M13.5 16.6H17"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </Svg>
      );
    default:
      return (
        <Svg title={title ?? "Icon"} {...props}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        </Svg>
      );
  }
}
