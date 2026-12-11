import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

type SidebarBrandProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export function SidebarBrand({ collapsed, onToggle }: SidebarBrandProps) {
  const logoClassName = `h-auto object-contain ${
    collapsed ? "lg:w-12 lg:max-h-11" : "w-32 max-h-20 sm:w-36"
  }`;

  return (
    <>
      <div
        className={`relative mb-5 flex items-center justify-center ${
          collapsed ? "h-11 lg:mb-6" : "h-20"
        }`}
      >
        <Image
          src="/logo-light.png"
          alt="Tasty Treat"
          width={178}
          height={106}
          className={`${logoClassName} dark:hidden`}
          priority
        />

        <Image
          src="/logo-dark.png"
          alt="Tasty Treat"
          width={178}
          height={106}
          className={`${logoClassName} hidden dark:block`}
          priority
        />

        <button
          type="button"
          className="absolute -right-3.5 top-1 hidden h-8.75 w-8.75 place-items-center rounded-full border lg:grid"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
          }}
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
        >
          {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
        </button>
      </div>

      <div
        className={`mb-6 flex h-14.5 items-center gap-3 overflow-hidden rounded-xl border px-2 ${
          collapsed ? "lg:justify-center lg:px-0" : ""
        }`}
        style={{ borderColor: "var(--border)" }}
      >
        <span
          className="grid h-8.5 w-8.5 flex-none place-items-center rounded-[9px] font-extrabold"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
          aria-hidden="true"
        >
          TT
        </span>

        <span
          className={`whitespace-nowrap font-bold ${
            collapsed ? "lg:hidden" : ""
          }`}
        >
          Tasty Treat
          <span
            className="mt-1 block text-[11px] font-normal"
            style={{ color: "var(--text-muted)" }}
          >
            Restaurant workspace
          </span>
        </span>
      </div>
    </>
  );
}
