"use client";

import { useState } from "react";

import { bookingForm } from "@/lib/content/reservation";

const control =
  "mt-2 block h-12 w-full rounded-xl border-0 bg-paper px-4 text-base text-ink ring-1 ring-ink/10 transition-shadow outline-none placeholder:text-stone/70 focus:ring-2 focus:ring-leaf";

const labelClass = "block text-[0.9375rem] font-medium";

/** Booking form. There is no backend yet, so it confirms inline. */
export function BookingForm() {
  const [sent, setSent] = useState(false);
  const { fields, locations, guests } = bookingForm;

  if (sent) {
    return (
      <div role="status" className="rounded-[28px] bg-mist p-8 sm:p-10">
        <h2 className="t-h2 uppercase">{bookingForm.successHeading}</h2>
        <p className="t-lede mt-4 text-stone">{bookingForm.successMessage}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-[28px] bg-mist p-6 sm:p-10"
    >
      <h2 className="t-h3">{bookingForm.heading}</h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="name">{fields.name}</label>
          <input id="name" name="name" autoComplete="name" required className={control} />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">{fields.email}</label>
          <input id="email" name="email" type="email" autoComplete="email" required className={control} />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">{fields.phone}</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={control} />
        </div>
        <div>
          <label className={labelClass} htmlFor="location">{fields.location}</label>
          <select id="location" name="location" required defaultValue="" className={control}>
            <option value="" disabled>{fields.locationPlaceholder}</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="guests">{fields.guests}</label>
          <select id="guests" name="guests" defaultValue="2" className={control}>
            {guests.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="date">{fields.date}</label>
          <input id="date" name="date" type="date" required className={control} />
        </div>
        <div>
          <label className={labelClass} htmlFor="time">{fields.time}</label>
          <input id="time" name="time" type="time" required className={control} />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="message">{fields.message}</label>
          <textarea id="message" name="message" placeholder={fields.messagePlaceholder} className={`${control} h-32 resize-none py-3`} />
        </div>
      </div>

      <button
        type="submit"
        className="mt-8 h-13 w-full rounded-full bg-ink text-base font-medium text-paper transition-colors hover:bg-shade active:scale-[0.99]"
      >
        {bookingForm.submitLabel}
      </button>
    </form>
  );
}
