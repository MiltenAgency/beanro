import Image from "next/image";

import { cafes, directionsLabel, mapsUrl } from "@/lib/content/locations";

/** The three teahouses as large rows: photo, name, hours, address. */
export function Locations({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="flex flex-col gap-3">
      {cafes.map((cafe) => (
        <li key={cafe.name} className="grid gap-6 rounded-[24px] bg-mist p-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] md:aspect-auto md:min-h-[300px]">
            <Image src={cafe.image} alt={cafe.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>

          <div className="flex flex-col px-3 pb-4 md:px-0 md:py-5 md:pr-6">
            <p className="t-label text-stone">{cafe.city}</p>
            <h3 className="t-h2 mt-2 uppercase">{cafe.name}</h3>
            <p className="t-body mt-4 max-w-[34rem] text-stone">{cafe.blurb}</p>

            <div className="mt-auto grid gap-6 pt-8 sm:grid-cols-2">
              <dl className="t-small grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                {cafe.hours.map((h) => (
                  <div key={h.label} className="contents">
                    <dt className="text-stone">{h.label}</dt>
                    <dd className="tabular-nums">{h.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="t-small">
                <p className="max-w-[16rem]">{cafe.address}</p>
                {detailed && (
                  <a
                    href={mapsUrl(cafe.address)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                  >
                    {directionsLabel}
                  </a>
                )}
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
