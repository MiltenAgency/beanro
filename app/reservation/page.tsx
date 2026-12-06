import type { Metadata } from "next";

import { reservationHero } from "@/lib/content/reservation";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Reserve a table",
  description: "Book a tatami table at Komorebi Teahouse in Kyoto, Venice or SoHo.",
};

export default function ReservationPage() {
  return (
    <>
      <PageHero label={reservationHero.label} heading={reservationHero.heading} body={reservationHero.body} />

      <section className="shell grid gap-12 pb-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:pb-36">
        <ul className="order-2 flex flex-col lg:order-1">
          {reservationHero.notes.map((note) => (
            <li key={note.title} className="border-t border-ink/10 py-6">
              <h2 className="t-h3">{note.title}</h2>
              <p className="t-body mt-2 max-w-sm text-stone">{note.body}</p>
            </li>
          ))}
        </ul>
        <div className="order-1 lg:order-2">
          <BookingForm />
        </div>
      </section>
    </>
  );
}
