import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock3 } from "lucide-react";

import { getReservationSettings } from "@/features/reservations/api/apiReservations";
import { ContactForm } from "@/features/contact";
import { PageHero } from "@/features/reservations";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Tasty Treat. Send us your questions, feedback or enquiries through our contact form. We'd love to hear from you.",
};

function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return `${formattedHours}:${String(minutes).padStart(2, "0")} ${period}`;
}

export default async function ContactPage() {
  const { openingTime, closingTime } = await getReservationSettings();

  return (
    <>
      <PageHero
        eyebrow="WE'D LOVE TO HEAR FROM YOU"
        title="Say hello."
        description="Questions, feedback or just want to talk food? Our team is all ears."
      />

      <section className="mx-auto grid w-[min(1160px,calc(100%-48px))] grid-cols-[0.8fr_1.2fr] items-start gap-17.5 py-25 max-[950px]:gap-7.5 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:grid-cols-1 max-[700px]:gap-7.5 max-[700px]:py-17">
        <div className="grid gap-6">
          <div className="flex gap-3.75">
            <span className="grid h-10.5 w-10.5 shrink-0 place-items-center rounded-[10px] bg-accent/10 text-accent">
              <MapPin />
            </span>
            <div>
              <h3 className="mt-0.5 mb-1.5 text-[13px]">Come find us</h3>
              <p className="m-0 text-[11px] leading-[1.8] text-muted">
                128 Orchard Boulevard
                <br />
                Grandview, Westbridge 48210 Norland
              </p>
            </div>
          </div>

          <div className="flex gap-3.75">
            <span className="grid h-10.5 w-10.5 shrink-0 place-items-center rounded-[10px] bg-accent/10 text-accent">
              <Phone />
            </span>
            <div>
              <h3 className="mt-0.5 mb-1.5 text-[13px]">Give us a call</h3>
              <p className="m-0 text-[11px] leading-[1.8] text-muted">
                +1 (202) 555-0147
              </p>
            </div>
          </div>

          <div className="flex gap-3.75">
            <span className="grid h-10.5 w-10.5 shrink-0 place-items-center rounded-[10px] bg-accent/10 text-accent">
              <Mail />
            </span>
            <div>
              <h3 className="mt-0.5 mb-1.5 text-[13px]">Drop us a line</h3>
              <p className="m-0 text-[11px] leading-[1.8] text-muted">
                contact@tastytreat.example
              </p>
            </div>
          </div>

          <div className="flex gap-3.75">
            <span className="grid h-10.5 w-10.5 shrink-0 place-items-center rounded-[10px] bg-accent/10 text-accent">
              <Clock3 />
            </span>
            <div>
              <h3 className="mt-0.5 mb-1.5 text-[13px]">We&apos;re open</h3>
              <p className="m-0 text-[11px] leading-[1.8] text-muted">
                Every day · {formatTime(openingTime)} –{" "}
                {formatTime(closingTime)}
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </section>
    </>
  );
}
