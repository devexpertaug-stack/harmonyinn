import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Car,
  Coffee,
  Dumbbell,
  Gem,
  Instagram,
  Landmark,
  MapPin,
  Music,
  Plus,
  Scissors,
  ShoppingBag,
  Users,
} from "lucide-react";
import { useBooking, today, addDays } from "@/components/site/Booking";
import { BgVideo, EmblemDivider, Emblem } from "@/components/site/SiteChrome";
import { posts, postImage } from "@/lib/journal";
import {
  img,
  rooms,
  testimonials,
  googleReviews,
  inr,
  contact,
  weekly,
  roomSlug,
  videos,
  highlights,
  spaces,
  offers,
  faqs,
  gallery,
  heroBanner,
  nearby,
} from "@/lib/hotel";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hotel Harmony Inn — 4-Star Luxury Hotel in Meerut" },
      {
        name: "description",
        content:
          "A newly renovated four-star grand luxury hotel on Garh Road, Meerut. Elegant rooms and suites, Melting Pot restaurant and grand banquets.",
      },
      { property: "og:title", content: "Hotel Harmony Inn — 4-Star Luxury in Meerut" },
      { property: "og:description", content: "Elegant suites, fine dining and Meerut's finest banquet venues." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const icons = {
  landmark: Landmark,
  gem: Gem,
  coffee: Coffee,
  car: Car,
  music: Music,
  users: Users,
  "map-pin": MapPin,
  scissors: Scissors,
  dumbbell: Dumbbell,
  "shopping-bag": ShoppingBag,
};
const readTime = (p: (typeof posts)[number]) =>
  Math.max(2, Math.round(p.body.reduce((n, [, s]) => n + s.split(/\s+/).length, 0) / 220));

function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <RateBand />
      <Pillars />
      <RoomsSection />
      <div className="mx-auto max-w-[1400px] px-5 text-gold">
        <EmblemDivider />
      </div>
      <Trio />
      <Reviews />
      <Evenings />
      <Explore />
      <Nearby />
      <Offers />
      <Journal />
      <Faq />
      <Gallery />
    </>
  );
}

/* ---------------------------------- Hero ---------------------------------- */
/* The original hero: façade photo, gold rule + eyebrow, large serif name,
   italic line, and the ivory booking bar along the bottom edge. */

function Hero() {
  return heroBanner ? <BannerHero banner={heroBanner} /> : <VideoHero />;
}

/* While a banner is on (heroBanner in lib/hotel.ts), it replaces the video and the
   hotel name: the banner is shown whole, never cropped, and the booking bar sits
   below it instead of over it, so nothing on the banner is covered. The phone
   banner has dark space at the top for the header to sit on. */
function BannerHero({ banner }: { banner: NonNullable<typeof heroBanner> }) {
  return (
    <section className="bg-ink text-ink-foreground">
      <h1 className="sr-only">Hotel Harmony Inn, Garh Road, Meerut</h1>
      <picture>
        <source media="(min-width: 640px)" srcSet={banner.wide} width={2000} height={1125} />
        {/* Computers: the banner is sized so it and the booking bar fit on one screen,
            with its side edges faded into the page. */}
        <img
          src={banner.tall}
          width={916}
          height={1717}
          alt={banner.alt}
          fetchPriority="high"
          className="block h-auto w-full sm:mx-auto sm:max-h-[calc(100svh-8.5rem)] sm:w-auto sm:max-w-full sm:[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
        />
      </picture>
      {/* Phones: the booking bar sits on the banner's empty floor, just below its last
          line of text (which ends ~79% of the way down the phone artwork). */}
      <div className="relative z-10 mx-auto -mt-[calc(35.6vw+1.25rem)] max-w-7xl px-4 py-5 sm:mt-0 sm:px-6 sm:py-6">
        <BookingBar rounded="rounded-2xl" />
      </div>
    </section>
  );
}

function VideoHero() {
  return (
    <section className="grain relative h-[95svh] min-h-[640px] overflow-hidden bg-ink text-ink-foreground sm:h-[100svh] sm:min-h-[680px]">
      {/* Video plays on all screen sizes. On phones it fills only the area above the booking
          bar (which covers the bottom of the hero there), so the wide shots are enlarged less
          and more of each scene stays in view. */}
      <div className="absolute inset-x-0 top-0 bottom-48 sm:bottom-0">
        <BgVideo src={videos.hero.src} poster={videos.hero.poster} />
      </div>
      <div className="veil absolute inset-0" />
      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-40 sm:pb-60 md:pb-48">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4">
            <span className="gold-rule !w-10" />
            <span className="eyebrow">Main Garh Road · Meerut</span>
          </div>
          <h1 className="mt-6 text-5xl leading-[1] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Hotel Harmony Inn
          </h1>
          <p className="mt-6 max-w-lg font-display text-xl italic opacity-85 sm:text-2xl">
            Carved stone, warm light and unhurried service, in the heart of the city.
          </p>
        </div>
      </div>

      {/* Booking bar */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto max-w-7xl px-0 sm:px-6 sm:pb-6">
          <BookingBar rounded="rounded-t-2xl sm:rounded-2xl" />
        </div>
      </div>
    </section>
  );
}

function BookingBar({ rounded }: { rounded: string }) {
  const { openBooking } = useBooking();
  const [ci, setCi] = useState("");
  const [co, setCo] = useState("");
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    setCi(today());
    setCo(addDays(today(), 1));
  }, []);

  const cell = "block min-w-0 border-r border-border px-3 py-3.5 text-left transition hover:bg-secondary sm:px-6 sm:py-5";
  const label = "block truncate text-[0.6rem] uppercase tracking-[0.25em] text-muted-foreground";
  const input = "num mt-1 w-full min-w-0 bg-transparent text-[0.9rem] text-foreground outline-none sm:text-lg";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        openBooking("room", undefined, { checkIn: ci, checkOut: co, guests });
      }}
      className={`grid grid-cols-2 overflow-hidden ${rounded} bg-ivory text-foreground shadow-2xl md:grid-cols-[1fr_1fr_1fr_auto]`}
    >
      <label className={cell}>
        <span className={label}>Check-in</span>
        <input
          type="date" lang="en-IN"
          value={ci}
          min={today()}
          onChange={(e) => {
            setCi(e.target.value);
            if (co <= e.target.value) setCo(addDays(e.target.value, 1));
          }}
          className={input}
          aria-label="Check-in date"
        />
      </label>
      <label className={`${cell} border-r-0 md:border-r`}>
        <span className={label}>Check-out</span>
        <input
          type="date" lang="en-IN"
          value={co}
          min={ci ? addDays(ci, 1) : undefined}
          onChange={(e) => setCo(e.target.value)}
          className={input}
          aria-label="Check-out date"
        />
      </label>
      <label className={`${cell} col-span-2 border-t md:col-span-1 md:border-t-0`}>
        <span className={label}>Guests</span>
        <select value={guests} onChange={(e) => setGuests(+e.target.value)} className={input} aria-label="Guests">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "Adult" : "Adults"}
            </option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn-gold col-span-2 m-3 !py-4 md:col-span-1 md:!px-10">
        Check availability
      </button>
    </form>
  );
}

/* ---------------------------------- Intro --------------------------------- */

function Intro() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24 text-center md:py-28">
      <div>
        <div className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink/70">
          Hotel Harmony Inn, Garh Road, Meerut
        </div>
        <h2 className="mt-4 text-4xl text-ink sm:text-5xl">A royal welcome in the heart of the city</h2>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-ink/75">
          Located in the heart of the city on Garh Road, Hotel Harmony Inn is where comfort meets hospitality. 

We are a one-stop destination for all your needs - whether it's a relaxing stay, a business trip, a family celebration, or a delicious meal with your loved ones. At Harmony Inn, we believe true hospitality is about making you feel at home. From our warm welcome to our comfortable rooms, fine dining, and attentive service, every detail is designed to give you a memorable experience. 
That is the promise of Harmony Inn. Come, experience the harmony of comfort, care and hospitality.
        </p>
        <p className="mt-5 text-sm text-ink/75">Carved stone, warm light, unhurried service.</p>
      </div>
      <ul className="mt-16 grid grid-cols-3 gap-y-10 sm:grid-cols-4 md:grid-cols-7">
        {highlights.map((h) => {
          const Icon = icons[h.icon];
          return (
            <li key={h.label} className="flex flex-col items-center gap-4 px-2">
              <Icon className="h-11 w-11 text-gold" strokeWidth={0.9} />
              <span className="max-w-[7rem] text-[0.78rem] leading-snug text-ink/80">{h.label}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function RateBand() {
  const { openBooking } = useBooking();
  return (
    <section className="bg-sand">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-10 text-center md:grid-cols-[1fr_auto_1fr] md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-display text-2xl text-ink">★★★★</span>
          <span className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-ink/60">
            Grand luxury · Meerut
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5">
          <span className="font-display text-2xl text-ink sm:text-3xl">Best Available Rate</span>
          <button onClick={() => openBooking("room")} className="btn btn-gold !py-2.5">
            Book Direct
          </button>
        </div>
        <div className="flex flex-col items-center md:items-end">
          <span className="text-[0.86rem] font-medium text-ink">Breakfast & valet parking</span>
          <span className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-ink/60">
            Included with every stay
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Stay / Dine / Celebrate / Meet ------------------ */
/* Four panels in the normal page flow: they scroll with the page, nothing slides or auto-plays. */

function Pillars() {
  const { openBooking } = useBooking();
  const small = "!px-5 !py-3 !text-[0.62rem] !tracking-[0.22em]";
  const panels: {
    word: string;
    line: string;
    text: string;
    image: string;
    href: string;
    primary: ReactNode;
    secondary: ReactNode;
  }[] = [
    {
      word: "Stay",
      line: "Where comfort feels like home",
      text: "Four elegant categories, from Deluxe to Suite - perfect for business stays and cherished family gatherings.",
      image: img.suite,
      href: "/rooms",
      primary: (
        <button onClick={(e) => { e.preventDefault(); openBooking("room"); }} className={`btn btn-gold ${small}`}>
          Book Your Stay
        </button>
      ),
      secondary: (
        <Link to="/rooms" className={`btn btn-light ${small}`}>
          Explore Rooms
        </Link>
      ),
    },
    {
      word: "Dine",
      line: "Food is how we say welcome",
      text: "Melting Pot cooks Indian, Oriental and Continental to order, with a live music night every week.",
      image: img.dining,
      href: "/dining",
      primary: (
        <a href="tel:+919368703114" onClick={(e) => e.stopPropagation()} className={`btn btn-gold ${small}`}>
          Book Your Table
        </a>
      ),
      secondary: (
        <Link to="/dining" className={`btn btn-light ${small}`}>
          Explore Dining
        </Link>
      ),
    },
    {
      word: "Celebrate",
      line: "Your Occasion, Our Celebration",
      text: "Four beautiful halls, from small gathering to grand reception — for every moment that deserves to be remembered.",
      image: img.banquet,
      href: "/banquets",
      primary: (
        <button onClick={(e) => { e.preventDefault(); openBooking("event"); }} className={`btn btn-gold ${small}`}>
          Plan Your Event
        </button>
      ),
      secondary: (
        <Link to="/banquets" className={`btn btn-light ${small}`}>
          Explore Venues
        </Link>
      ),
    },
    {
      word: "Meet",
      line: "A boardroom in the heart of Meerut",
      text: "A fully equipped conference room, catering from Melting Pot and rooms upstairs for delegates.",
      image: img.conference,
      href: "/banquets#conference",
      primary: (
        <button onClick={(e) => { e.preventDefault(); openBooking("event"); }} className={`btn btn-gold ${small}`}>
          Enquire Now
        </button>
      ),
      secondary: (
        <Link to="/banquets" hash="conference" className={`btn btn-light ${small}`}>
          Our Spaces
        </Link>
      ),
    },
  ];

  return (
    <section className="grid bg-ink text-ink-foreground sm:grid-cols-2 lg:grid-cols-4" aria-label="Stay, dine, celebrate and meet">
      {panels.map((s) => {
        const inner = (
          <div className="relative flex h-full min-h-[30rem] flex-col justify-end overflow-hidden lg:min-h-[36rem]">
            <img src={s.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/15" />
            <div className="relative p-7 sm:p-8">
              <h3 className="font-display text-5xl">{s.word}</h3>
              <p className="mt-2 font-display text-lg italic text-ink-foreground/90">{s.line}</p>
              <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-foreground/80">{s.text}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {s.primary}
                {s.secondary}
              </div>
            </div>
          </div>
        );
        return (
          <a key={s.word} href={s.href} className="group flex h-full flex-col cursor-pointer">
            {inner}
          </a>
        );
      })}
    </section>
  );
}

/* ---------------------------------- Rooms --------------------------------- */
/* The original "Rooms & Suites" list: hover or tap a room to open it,
   with a sticky photo that cross-fades on desktop. */

function RoomsSection() {
  const { openBooking } = useBooking();
  const [active, setActive] = useState(0);
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-20">
      <div className="text-center">
        <div className="eyebrow">Accommodation</div>
        <h2 className="mt-3 text-5xl md:text-6xl">Rooms &amp; Suites</h2>
        <Link
          to="/rooms"
          className="mt-5 inline-block text-[0.65rem] uppercase tracking-[0.3em] underline-offset-8 hover:text-gold hover:underline"
        >
          All rooms →
        </Link>
      </div>
      <div className="mt-10 grid items-start gap-10 md:grid-cols-[1fr_1fr]">
        <ul>
          {rooms.map((r, i) => (
            <li
              key={r.name}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`group cursor-pointer border-t py-6 transition ${active === i ? "" : "opacity-50 hover:opacity-100"}`}
            >
              <div className="flex items-baseline gap-6">
                <h3 className="flex-1 text-3xl sm:text-4xl">{r.name}</h3>
                <span className="num hidden text-xs uppercase tracking-[0.2em] text-muted-foreground sm:inline">
                  {r.size}
                </span>
              </div>
              <div
                className={`grid transition-all duration-500 ${active === i ? "mt-4 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <img src={r.image} alt={r.name} loading="lazy" className="mb-5 aspect-[4/3] w-full object-cover md:hidden" />
                  <p className="text-muted-foreground">{r.text}</p>
                  <div className="mt-3 text-sm">
                    <span className="num">{r.size}</span> · {r.bed} · <span className="num">{inr(r.price)}</span> + GST
                  </div>
                  <div className="mt-5 flex flex-wrap gap-6 text-[0.65rem] uppercase tracking-[0.3em]">
                    <Link
                      to="/rooms/$slug"
                      params={{ slug: roomSlug(r.name) }}
                      onClick={(e) => e.stopPropagation()}
                      className="border-b border-foreground pb-1 hover:text-gold"
                    >
                      View room
                    </Link>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openBooking("room", r.name);
                      }}
                      className="border-b border-gold pb-1 text-gold"
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="relative hidden aspect-[4/5] overflow-hidden md:sticky md:top-24 md:block">
          {rooms.map((r, i) => (
            <img
              key={r.name}
              src={r.image}
              alt={r.name}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                active === i ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Trio() {
  return (
    <section className="mx-auto grid max-w-[1400px] grid-cols-3 items-center gap-3 px-3 py-20 sm:gap-5 sm:px-5 md:py-24">
      <div className="img-zoom aspect-[4/3]">
        <img src={img.lounge} alt="The lobby lounge beneath the jaali ceiling" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="img-zoom aspect-[4/5]">
        <img src={img.facade} alt="Hotel Harmony Inn façade lit at dusk" loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="img-zoom aspect-[4/3]">
        <img src={img.dining2} alt="Melting Pot restaurant" loading="lazy" className="h-full w-full object-cover" />
      </div>
    </section>
  );
}

/* --------------------------------- Reviews -------------------------------- */

function Reviews() {
  // The list is shown twice in a row so the strip can scroll forever without a jump.
  // Each card carries its own right padding (not a flex gap), so half the strip is exactly one set.
  const reviews = [
    ...googleReviews.map((r) => ({ ...r, source: "Google review" })),
    ...testimonials.map((t) => ({ ...t, rating: 5, source: "Guest review" })),
  ];
  const strip = [...reviews, ...reviews];
  return (
    <section className="overflow-hidden bg-sand">
      <div className="py-20 md:py-24">
        <h2 className="px-6 text-center text-4xl text-ink sm:text-[2.6rem]">
          What Our Guests Say
        </h2>

        {/* A slow, continuous strip of reviews. Hover or touch pauses it. */}
        <div className="mt-14 [mask-image:linear-gradient(to_right,transparent,black_2%,black_98%,transparent)] motion-reduce:overflow-x-auto sm:[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div
            style={{ animationDuration: `${reviews.length * 9}s` }}
            className="flex w-max [animation:marquee_45s_linear_infinite] hover:[animation-play-state:paused] active:[animation-play-state:paused] motion-reduce:[animation:none]">
            {strip.map((t, i) => (
              <div key={i} className="w-[80vw] shrink-0 pr-5 sm:w-[23rem] sm:pr-6" aria-hidden={i >= reviews.length}>
                <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
                  <div className="text-[0.75rem] tracking-[0.2em] text-gold" aria-label={`${t.rating} out of 5 stars`}>
                    {"★".repeat(t.rating)}
                    <span className="text-gold/30">{"★".repeat(5 - t.rating)}</span>
                  </div>
                  <blockquote className="mt-4 flex-1 text-[0.92rem] leading-[1.75] text-ink/85">“{t.text}”</blockquote>
                  <figcaption className="mt-5 text-[0.8rem] font-semibold text-ink">{t.name} | {t.source}</figcaption>
                </figure>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center px-6">
          <a href={contact.googleReviews} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Read all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Evenings video ---------------------------- */

function Evenings() {
  return (
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0">
        <BgVideo src={videos.evenings.src} poster={videos.evenings.poster} />
      </div>
      <div className="absolute inset-0 bg-ink/60" />
      <div className="relative mx-auto max-w-5xl px-6 py-20 md:py-24">
        <div className="mb-10 max-w-sm">
          <h2 className="text-4xl leading-[1.15] sm:text-5xl">Evenings worth dressing up for</h2>
          <Link to="/dining" className="btn btn-gold mt-8">
            See the Programme
          </Link>
        </div>
        <dl className="grid divide-y divide-ink-foreground/15 border-t border-ink-foreground/20">
          {weekly.map((w) => (
            <div key={w.name} className="grid grid-cols-[6rem_1fr] items-baseline gap-6 py-5 sm:grid-cols-[9rem_1fr_auto]">
              <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">{w.day}</dt>
              <dd>
                <span className="font-display text-2xl">{w.name}</span>
                <p className="mt-0.5 text-[0.82rem] text-ink-foreground/65">{w.text}</p>
              </dd>
              <dd className="hidden text-[0.62rem] uppercase tracking-[0.22em] text-ink-foreground/50 sm:block">{w.where}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------------------------------- Rails --------------------------------- */

function useRail() {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const go = (d: 1 | -1) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return { ref, edge, go, update };
}

function RailArrows({ rail, className = "" }: { rail: ReturnType<typeof useRail>; className?: string }) {
  const b =
    "flex h-9 w-9 items-center justify-center rounded-full border border-ink/70 text-ink transition hover:bg-ink hover:text-ink-foreground disabled:pointer-events-none disabled:opacity-30";
  return (
    <div className={`flex gap-3 ${className}`}>
      <button aria-label="Previous" onClick={() => rail.go(-1)} disabled={rail.edge.start} className={b}>
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
      </button>
      <button aria-label="Next" onClick={() => rail.go(1)} disabled={rail.edge.end} className={b}>
        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}

function ExploreCard({ s }: { s: (typeof spaces)[number] }) {
  const cls = "group w-[calc(100vw-2.5rem)] shrink-0 snap-start sm:w-[22rem]";
  const body = (
    <>
      <div className="img-zoom aspect-[4/5]">
        <img src={s.image} alt={s.name} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <h3 className="mt-5 text-2xl text-ink">{s.name}</h3>
      <p className="mt-2 text-[0.86rem] leading-relaxed text-ink/70">{s.text}</p>
      <span className="link-line mt-4">
        Discover <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </>
  );
  return "room" in s ? (
    <Link to="/rooms/$slug" params={{ slug: roomSlug(s.room) }} className={cls}>
      {body}
    </Link>
  ) : (
    <Link to={s.to} {...(s.hash ? { hash: s.hash } : {})} className={cls}>
      {body}
    </Link>
  );
}

function Explore() {
  const rail = useRail();
  return (
    <section className="py-20 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-6">
        <h2 className="text-4xl text-ink sm:text-[2.6rem]">Explore Hotel Harmony Inn</h2>
        <RailArrows rail={rail} />
      </div>
      <div
        ref={rail.ref}
        onScroll={rail.update}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 [scroll-padding-left:1rem] md:gap-5 md:px-[max(1.5rem,calc((100vw-72rem)/2))] md:[scroll-padding-left:max(1.5rem,calc((100vw-72rem)/2))]"
      >
        {spaces.map((s, i) => (
          <ExploreCard key={`${s.name}-${i}`} s={s} />
        ))}
      </div>
    </section>
  );
}

/* --------------------------------- Nearby --------------------------------- */

function Nearby() {
  return (
    <section className="bg-sand">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="text-center">
          <div className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink/70">Around the hotel</div>
          <h2 className="mt-4 text-4xl text-ink sm:text-[2.6rem]">Everything you need, close by</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            A few favourites just around Hotel Harmony Inn. Ask at the front desk and we'll point the way.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {nearby.map((n) => {
            const Icon = icons[n.icon];
            return (
              <li key={n.name} className="flex flex-col items-center bg-ivory px-7 py-10 text-center">
                <Icon className="h-11 w-11 text-gold" strokeWidth={0.9} />
                <h3 className="mt-5 text-2xl text-ink">{n.name}</h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-ink/70">{n.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Offers() {
  const rail = useRail();
  const { openBooking } = useBooking();
  return (
    <section className="overflow-hidden border-t border-border/70 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 md:grid md:grid-cols-[minmax(0,20rem)_1fr]">
          <div>
            <h2 className="text-4xl leading-[1.15] text-ink sm:text-[2.6rem]">Special Invitations and Offers</h2>
            <p className="mt-5 text-[0.88rem] leading-relaxed text-ink/75">
              Stay for less, linger for more. Our standing invitations help you slow down and make the
              most of your time at Harmony Inn.
            </p>
            <Link to="/contact" className="btn btn-ghost mt-8 self-start !py-2.5">
              Ask About Offers
            </Link>
            <RailArrows rail={rail} className="mt-8 hidden md:flex" />
          </div>
          <div
            ref={rail.ref}
            onScroll={rail.update}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth md:-mr-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] md:pr-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
          >
            {/* On wider screens the cards run on to the edge of the screen instead of
                stopping at the edge of the centre column. */}
            {offers.map((o) => (
              <article key={o.title} className="flex w-[78vw] shrink-0 snap-start flex-col sm:w-[20rem]">
                <h3 className="text-xl text-ink">{o.title}</h3>
                <div className="img-zoom mt-4 aspect-square">
                  <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <p className="mt-5 flex-1 text-[0.86rem] leading-relaxed text-ink/75">{o.text}</p>
                {"to" in o ? (
                  <Link to={o.to} className="btn btn-gold mt-6 self-start !px-5 !py-2.5">
                    {o.cta}
                  </Link>
                ) : (
                  <button
                    onClick={() => openBooking(o.kind)}
                    className="btn btn-gold mt-6 self-start !px-5 !py-2.5"
                  >
                    {o.cta}
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Journal -------------------------------- */

function Journal() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-28">
        <div className="text-center">
          <BookOpen className="mx-auto h-12 w-12 text-gold" strokeWidth={0.8} />
          <h2 className="mt-4 text-4xl text-ink sm:text-[2.6rem]">Diaries &amp; Discoveries</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <Link key={p.slug} to="/journal/$slug" params={{ slug: p.slug }} className="group block">
              <div className="img-zoom aspect-[4/3]">
                <img src={postImage(p)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-5 text-lg leading-snug text-ink transition group-hover:text-gold">{p.title}</h3>
              <div className="mt-2 text-xs text-ink/60">
                {p.category} <span className="mx-1.5">•</span> <span className="num">{readTime(p)}</span> min read
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/journal" className="btn btn-gold">
            Read the Blog
          </Link>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 md:py-28">
      <h2 className="text-center text-4xl text-ink sm:text-[2.6rem]">
        Useful Information
      </h2>
      <div className="mt-12 border-t border-border">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-border">
            <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-display text-[1.05rem] text-ink/85 transition hover:text-ink">
              {f.q}
              <Plus className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.5} />
            </summary>
            <p className="pb-6 pr-10 text-[0.88rem] leading-relaxed text-ink/70">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const ig = contact.social.find(([n]) => n === "Instagram")?.[1] ?? "#";
  const strip = [...gallery, ...gallery];
  return (
    <section className="overflow-hidden pb-24">
      <div className="group flex w-max gap-4 [animation:marquee_80s_linear_infinite] hover:[animation-play-state:paused]">
        {strip.map((src, i) => (
          <div key={i} className="h-64 w-48 shrink-0 overflow-hidden sm:h-80 sm:w-60" aria-hidden={i >= gallery.length}>
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-center gap-6">
        <Emblem className="h-7 w-12 text-gold" />
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/gallery" className="btn btn-gold">
            View Full Gallery
          </Link>
          <a href={ig} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <Instagram className="h-4 w-4" strokeWidth={1.5} /> Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
