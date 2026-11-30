import { LoaderCircle } from "lucide-react";

export default function CheckoutRedirectOverlay() {
  return (
    <div className="fixed inset-0 z-100 flex flex-col items-center justify-center gap-5 bg-background/95 backdrop-blur-sm">
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-line" />

        <LoaderCircle
          size={36}
          className="animate-spin text-accent motion-reduce:animate-none"
        />
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <p className="text-xs font-extrabold tracking-[0.2em] text-foreground">
          ORDER CONFIRMED
        </p>

        <p className="animate-pulse text-sm text-muted-foreground motion-reduce:animate-none">
          Taking you to your confirmation...
        </p>
      </div>
    </div>
  );
}
