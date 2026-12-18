import Image from "next/image";
import { LockKeyhole } from "lucide-react";

type LoginBrandProps = {
  isDark: boolean;
};

export function LoginBrand({ isDark }: LoginBrandProps) {
  return (
    <>
      <div className="mb-8 flex flex-col items-center gap-2">
        <Image
          src={isDark ? "/logo-dark.png" : "/logo-light.png"}
          alt="Tasty Treat logo"
          width={180}
          height={44}
          className="h-auto w-38.75 object-contain sm:w-45"
          priority
        />

        <span
          className="text-[9px] font-bold tracking-[.2em]"
          style={{ color: "var(--text-muted)" }}
        >
          ADMIN PORTAL
        </span>
      </div>

      <div className="mb-7 flex flex-col items-center text-center">
        <div
          className="mb-3 grid h-11 w-11 place-items-center rounded-xl"
          style={{
            background: "var(--accent-soft)",
            color: "var(--accent)",
          }}
        >
          <LockKeyhole size={21} />
        </div>

        <h1
          className="m-0 text-2xl font-extrabold tracking-tight"
          style={{ fontFamily: "Manrope, sans-serif" }}
        >
          Welcome back
        </h1>

        <p
          className="mb-0 mt-2 text-xs"
          style={{ color: "var(--text-secondary)" }}
        >
          Sign in to manage your restaurant.
        </p>
      </div>
    </>
  );
}
