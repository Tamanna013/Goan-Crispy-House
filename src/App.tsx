import {
  useEffect,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";

type SignatureDish = {
  title: string;
  accent: string;
  description: string;
  price: string;
  heat: string;
  image: string;
};

type MenuBoard = {
  label: string;
  intro: string;
  items: {
    name: string;
    detail: string;
    price: string;
  }[];
};

const navItems = [
  { href: "#specials", label: "Specials" },
  { href: "#story", label: "Story" },
  { href: "#menu", label: "Menu" },
  { href: "#visit", label: "Visit" },
];

const tickerItems = [
  "Crispy Chicken Burger",
  "Cafreal Chicken Wrap",
  "Veg Loaded Fries",
  "Crispy Combo",
  "GCH Special Chicken Burger",
  "Veg Wrap",
];

const signatureDishes: SignatureDish[] = [
  {
    title: "GCH Special Chicken Burger",
    accent: "Signature indulgence",
    description:
      "Golden-fried chicken layered with smoky house sauce, sharp cheddar, crisp lettuce, and a buttery toasted bun built for unapologetic cravings.",
    price: "₹220",
    heat: "Bold",
    image:
      "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  },
  {
    title: "Peri Peri Fries",
    accent: "Crowd obsession",
    description:
      "Thin-cut fries dusted in fiery peri seasoning with a slow chilli finish that keeps your hand reaching back for one more bite.",
    price: "₹150",
    heat: "Hot",
    image:
      "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  },
  {
    title: "Chicken Popcorn",
    accent: "Crisp comfort",
    description:
      "Juicy bite-sized chicken in a delicately seasoned crust, fried until impossibly crisp and dangerously addictive.",
    price: "₹200",
    heat: "Medium",
    image:
      "https://images.pexels.com/photos/6941026/pexels-photo-6941026.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  },
  {
    title: "Cafreal Chicken Wrap",
    accent: "Goan classic",
    description:
      "Herb-heavy cafreal chicken wrapped with fresh greens and creamy garlic dressing for a rich coastal punch in every fold.",
    price: "₹140",
    heat: "Warm",
    image:
      "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  },
];

const menuBoards: MenuBoard[] = [
  {
    label: "Burgers",
    intro: "Golden crunch, messy bites, zero regrets.",
    items: [
      {
        name: "Crispy Chicken Burger",
        detail: "Crisp fried chicken, creamy house sauce",
        price: "₹120",
      },
      {
        name: "Classic Chicken Burger",
        detail: "Juicy chicken fillet, lettuce, soft bun",
        price: "₹179",
      },
      {
        name: "GCH Special Chicken Burger",
        detail: "Loaded signature burger with bold sauces",
        price: "₹220",
      },
      {
        name: "Veg Burger",
        detail: "Seasoned veg patty, fresh crunch",
        price: "₹99",
      },
      {
        name: "GCH Special Veg Burger",
        detail: "Double-layer veg indulgence, smoky mayo",
        price: "₹180",
      },
    ],
  },
  {
    label: "Fries",
    intro: "Crisp edges, addictive seasoning, impossible to share.",
    items: [
      {
        name: "Regular Fries",
        detail: "Classic salted fries · Medium/Large",
        price: "₹90 / ₹140",
      },
      {
        name: "Peri Peri Fries",
        detail: "Fiery peri dust, slow chilli heat · Medium/Large",
        price: "₹110 / ₹150",
      },
      {
        name: "Veg Loaded Fries",
        detail: "Cheese drizzle, loaded veg toppings",
        price: "₹170",
      },
      {
        name: "Non-veg Loaded Fries",
        detail: "Chicken-loaded fries with creamy sauce",
        price: "₹199",
      },
    ],
  },
  {
    label: "Wraps",
    intro: "Rolled tight with flavour in every fold.",
    items: [
      {
        name: "Crispy Chicken Wrap",
        detail: "Crunchy chicken, garlic dressing",
        price: "₹140",
      },
      {
        name: "Cafreal Chicken Wrap",
        detail: "Goan cafreal spice, fresh greens",
        price: "₹140",
      },
      {
        name: "Veg Wrap",
        detail: "Herbed veg filling, creamy sauce",
        price: "₹140",
      },
    ],
  },
  {
    label: "Crispy Bites",
    intro: "Snackable, shareable, dangerously addictive.",
    items: [
      {
        name: "Chicken Strips",
        detail: "Golden fried tenders · 4pc/6pc",
        price: "₹160 / ₹220",
      },
      {
        name: "Chicken Popcorn",
        detail: "Bite-sized crispy chicken · Medium/Large",
        price: "₹150 / ₹200",
      },
      {
        name: "Prawns Popcorn",
        detail: "Crispy prawns with coastal spice · Medium/Large",
        price: "₹200 / ₹270",
      },
      {
        name: "Chicken Drumsticks",
        detail: "Juicy fried drumsticks · 2pc/4pc",
        price: "₹180 / ₹340",
      },
    ],
  },
  {
    label: "Combos",
    intro: "Built for cravings that deserve the full spread.",
    items: [
      {
        name: "Saver Combo",
        detail: "Burger, fries, and drink pairing",
        price: "₹349",
      },
      {
        name: "Crispy Combo",
        detail: "Signature crispy meal experience",
        price: "₹399",
      },
      {
        name: "Wrap Combo",
        detail: "Wrap, fries, and chilled drink",
        price: "₹279",
      },
    ],
  },
];

const testimonials = [
  {
    quote:
      "That first bite of the crispy chicken burger is unreal — ridiculously crunchy, juicy inside, and gone way too fast.",
    name: "Ariana M.",
    tag: "Late-night regular",
  },
  {
    quote:
      "The peri peri fries should honestly come with a warning. Smoky, fiery, addictive — nobody at the table stopped reaching for them.",
    name: "Rohan K.",
    tag: "Weekend crowd",
  },
  {
    quote:
      "From the cafreal wraps to the loaded fries, everything tastes indulgent without trying too hard. The whole place has main-character energy.",
    name: "Zara D.",
    tag: "Post-beach dinner",
  },
];

const visitNotes = [
  "Lunch / 12:00 – 15:30",
  "Dinner / 18:00 – 23:45",
  "Best for / sunset tables + late bites",
];

const ambientSeeds = [
  {
    top: "8%",
    left: "-2%",
    size: "12rem",
    delay: "0s",
    duration: "14s",
    opacity: 0.34,
  },
  {
    top: "22%",
    left: "86%",
    size: "9rem",
    delay: "1.1s",
    duration: "11s",
    opacity: 0.24,
  },
  {
    top: "58%",
    left: "74%",
    size: "18rem",
    delay: "0.4s",
    duration: "17s",
    opacity: 0.18,
  },
  {
    top: "76%",
    left: "6%",
    size: "14rem",
    delay: "1.7s",
    duration: "15s",
    opacity: 0.2,
  },
  {
    top: "84%",
    left: "86%",
    size: "10rem",
    delay: "0.8s",
    duration: "12s",
    opacity: 0.22,
  },
];

const heroImage =
  "https://images.pexels.com/photos/32262431/pexels-photo-32262431.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&https://foodserviceindia.com/burger-trends/=2200";
const heroPlateImage =
  "https://images.pexels.com/photos/33502810/pexels-photo-33502810.jpeg?auto=compress&cs=tinysrgb&w=1600";
const chefImage =
  "https://images.pexels.com/photos/17205222/pexels-photo-17205222.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=1000";
const interiorImage =
  "https://images.pexels.com/photos/37307273/pexels-photo-37307273.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600";
const marketImage =
  "https://www.tourmyindia.com/states/goa/image/fontainhas-latin-quarter-goa.webp";

export default function App() {
  const [activeDishIndex, setActiveDishIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 58, y: 36 });

  useEffect(() => {
    const updateScroll = () => {
      const totalScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = totalScroll > 0 ? window.scrollY / totalScroll : 0;
      setScrollProgress(Math.min(1, Math.max(0, nextProgress)));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveDishIndex((current) => (current + 1) % signatureDishes.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  function handleHeroPointerMove(event: PointerEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((event.clientX - bounds.left) / bounds.width) * 100,
      y: ((event.clientY - bounds.top) / bounds.height) * 100,
    });
  }

  const activeDish = signatureDishes[activeDishIndex];
  const shellStyle = {
    "--scroll-progress": `${scrollProgress}`,
    "--spot-x": `${spotlight.x}%`,
    "--spot-y": `${spotlight.y}%`,
  } as CSSProperties;

  return (
    <main
      className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--cream)] selection:bg-[var(--accent)] selection:text-[#170c07]"
      style={shellStyle}
    >
      <div
        className="fixed left-0 top-0 z-[90] h-[3px] bg-[var(--accent)] shadow-[0_0_18px_rgba(255,153,74,0.8)]"
        style={{ width: `${scrollProgress * 100}%` }}
      />

      <AmbientBackdrop />

      <a
        href="#specials"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:bg-[var(--cream)] focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:uppercase focus:tracking-[0.18em] focus:text-[var(--bg)]"
      >
        Skip to specials
      </a>

      <SiteHeader />

      <section
        id="top"
        className="relative isolate min-h-screen overflow-hidden px-5 pb-10 pt-24 sm:px-8 lg:px-12"
        onPointerMove={handleHeroPointerMove}
      >
        <div className="absolute inset-0 -z-20">
          <img
            src={heroImage}
            alt=""
            className="hero-background h-full w-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1800px] gap-12 lg:grid-cols-[minmax(0,0.6fr)_minmax(340px,0.4fr)] lg:items-end">
          <div className="flex flex-col justify-end pt-14 lg:pt-24">
            <p
              data-reveal
              className="section-kicker w-fit rounded-full border border-white/12 px-4 py-2"
            >
              Goa / Coastal spice / Late-night crunch
            </p>
            <h1
              data-reveal
              className="hero-title reveal-delay-1 mt-7 max-w-[12ch]"
            >
              <span className="block">Goan</span>
              <span className="hero-offset block">Crispy House.</span>
            </h1>

            <div className="mt-8 grid gap-6 border-t border-white/12 pt-7 md:grid-cols-[minmax(0,0.58fr)_minmax(280px,0.42fr)] md:items-end">
              <p
                data-reveal
                className="reveal-delay-2 max-w-4xl text-4xl font-semibold leading-[0.94] tracking-[-0.055em] text-[var(--cream)] sm:text-6xl lg:text-7xl"
              >
                Basically, we make Goa crackle.
              </p>
              <div
                data-reveal
                className="reveal-delay-3 max-w-xl space-y-6 text-base leading-7 text-[var(--muted)] lg:text-lg"
              >
                <p>
                  A motion-led restaurant experience built around crispy
                  burgers, bold Goan masalas, warm light, cold pours, and the
                  kind of evenings that stretch longer than planned.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="#specials"
                    className="action-link action-link-primary"
                  >
                    Explore signatures
                  </a>
                  <a
                    href="#visit"
                    className="action-link action-link-secondary"
                  >
                    Book the table
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex items-end justify-end pb-4 lg:pb-14">
            <div className="hero-card" data-reveal>
              <div className="orbit-ring orbit-ring-one" aria-hidden="true" />
              <div className="orbit-ring orbit-ring-two" aria-hidden="true" />
              <div className="overflow-hidden rounded-[2rem] border border-white/12 bg-white/6 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                <img
                  src={heroPlateImage}
                  alt="Crispy plate from Goan Crispy House"
                  className="hero-card-image aspect-[4/5] w-full max-w-[520px] rounded-[1.5rem] object-cover"
                />
              </div>
              <div className="hero-floating-card hero-floating-left">
                <span className="block text-[0.65rem] uppercase tracking-[0.26em] text-[var(--muted)]">
                  Most loved
                </span>
                <span className="mt-2 block text-lg font-semibold tracking-[-0.04em] text-[var(--cream)]">
                  Crispy Chicken Burger
                </span>
              </div>
              <div className="hero-floating-card hero-floating-right">
                <span className="block text-[0.65rem] uppercase tracking-[0.26em] text-[var(--muted)]">
                  Tonight's mood
                </span>
                <span className="mt-2 block text-lg font-semibold tracking-[-0.04em] text-[var(--cream)]">
                  Sunset, spice, and crisp edges
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 py-5">
        <div className="ticker-shell">
          <div className="ticker-track text-2xl font-semibold uppercase tracking-[-0.05em] text-[var(--cream)]/88 sm:text-4xl lg:text-5xl">
            {[...tickerItems, ...tickerItems, ...tickerItems].map(
              (item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="inline-flex items-center gap-5 px-5"
                >
                  {item}
                  <span aria-hidden="true" className="text-[var(--accent)]">
                    /
                  </span>
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      <section id="specials" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1800px] border-t border-white/10 pt-10">
          <div className="grid gap-10 lg:grid-cols-[0.28fr_1fr] lg:gap-16">
            <div data-reveal>
              <p className="section-kicker">Signature plates</p>
            </div>
            <div className="space-y-10">
              <div className="grid gap-6 md:grid-cols-[minmax(0,0.65fr)_minmax(280px,0.35fr)] md:items-end">
                <h2 data-reveal className="section-title max-w-5xl">
                  Crisp first. Then heat, smoke, coconut, vinegar, and all the
                  good Goa things.
                </h2>
                <p
                  data-reveal
                  className="text-lg leading-8 text-[var(--muted)]"
                >
                  Hover, tap, or wait a second—our featured plates rotate on
                  their own like a tasting reel.
                </p>
              </div>

              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.44fr)] lg:gap-16">
                <div>
                  {signatureDishes.map((dish, index) => {
                    const isActive = activeDishIndex === index;

                    return (
                      <button
                        key={dish.title}
                        type="button"
                        className={`dish-row ${isActive ? "is-active" : ""}`}
                        onClick={() => setActiveDishIndex(index)}
                        onFocus={() => setActiveDishIndex(index)}
                        onMouseEnter={() => setActiveDishIndex(index)}
                      >
                        <span className="grid gap-3 md:grid-cols-[72px_minmax(0,1fr)_120px] md:items-baseline">
                          <span className="text-xs uppercase tracking-[0.22em] text-current/40">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-4xl font-semibold leading-none tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                            {dish.title}
                          </span>
                          <span className="text-sm uppercase tracking-[0.2em] text-current/50 md:text-right">
                            {dish.price}
                          </span>
                        </span>
                        <span className="mt-5 block max-w-2xl text-base leading-7 text-[var(--muted)] transition-colors duration-300">
                          {dish.description}
                        </span>
                        <span className="mt-5 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-current/45">
                          <span>{dish.accent}</span>
                          <span aria-hidden="true">/</span>
                          <span>Heat {dish.heat}</span>
                        </span>
                        {isActive ? (
                          <img
                            src={dish.image}
                            alt={`${dish.title} plated at Goan Crispy House`}
                            className="dish-mobile-image mt-6 aspect-video w-full object-cover lg:hidden"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>

                <aside className="hidden lg:block" aria-live="polite">
                  <div className="sticky top-24">
                    <div
                      data-reveal
                      className="preview-frame border-y border-white/10 py-4"
                    >
                      <div className="overflow-hidden rounded-[2rem]">
                        <img
                          key={activeDish.title}
                          src={activeDish.image}
                          alt={`${activeDish.title} plated at Goan Crispy House`}
                          className="signature-preview-image aspect-[4/5] w-full object-cover"
                        />
                      </div>
                      <div className="mt-5 flex items-end justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                            Now serving
                          </p>
                          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.05em] text-[var(--cream)]">
                            {activeDish.title}
                          </h3>
                        </div>
                        <p className="text-sm uppercase tracking-[0.2em] text-[var(--accent)]">
                          {activeDish.price}
                        </p>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1800px] border-t border-white/10 pt-10">
          <div className="grid gap-12 lg:grid-cols-[0.32fr_1fr] lg:gap-16">
            <div data-reveal>
              <p className="section-kicker">The house mood</p>
            </div>
            <div className="space-y-12">
              <div className="grid gap-10 lg:grid-cols-[minmax(0,0.58fr)_minmax(320px,0.42fr)] lg:items-end">
                <h2 data-reveal className="section-title max-w-5xl">
                  Goa on the plate. Goa in the lighting. Goa in that slow, warm,
                  post-sunset tempo.
                </h2>
                <p
                  data-reveal
                  className="text-lg leading-8 text-[var(--muted)]"
                >
                  The room moves between coastal ease and late-evening
                  drama—flickering amber tones, glossy sauces, chilled glasses,
                  and food that lands with real presence.
                </p>
              </div>

              <div className="grid gap-8 xl:grid-cols-[minmax(320px,0.38fr)_minmax(0,0.62fr)] xl:items-start">
                <figure data-reveal className="story-photo-shell">
                  <img
                    src={chefImage}
                    alt="Chef preparing a seafood dish"
                    className="story-photo aspect-[4/5] w-full object-cover"
                  />
                  <figcaption className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
                    <span>Fresh prep</span>
                    <span>Open kitchen energy</span>
                  </figcaption>
                </figure>
              </div>

              <div className="grid gap-6 md:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)]">
                <figure
                  data-reveal
                  className="mini-gallery-card overflow-hidden rounded-[2rem] border border-white/10"
                >
                  <img
                    src={interiorImage}
                    alt="Warm restaurant lighting and intimate dining atmosphere"
                    className="gallery-photo aspect-[16/10] w-full object-cover"
                  />
                </figure>
                <figure
                  data-reveal
                  className="mini-gallery-card overflow-hidden rounded-[2rem] border border-white/10"
                >
                  <img
                    src={marketImage}
                    alt="Goan street scene at sunset"
                    className="gallery-photo aspect-[16/10] h-full object-center w-full object-cover"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1800px] border-t border-white/10 pt-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div data-reveal>
              <p className="section-kicker">Menu highlights</p>
              <h2 className="menu-title mt-6">Taste.</h2>
            </div>
            <p
              data-reveal
              className="max-w-2xl text-lg leading-8 text-[var(--muted)]"
            >
              Built like a tight menu, not a crowded one—crispy starts,
              heavy-hitting mains, and cooling finishes.
            </p>
          </div>

          <div className="mt-12 grid gap-6 xl:grid-cols-3">
            {menuBoards.map((board, index) => (
              <article
                key={board.label}
                data-reveal
                className={`menu-board reveal-delay-${index + 1}`}
              >
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--accent)]">
                  {board.label}
                </p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-[var(--cream)]">
                  {board.intro}
                </h3>
                <div className="mt-8 space-y-4">
                  {board.items.map((item) => (
                    <div key={item.name} className="menu-line">
                      <div>
                        <p className="text-xl font-medium tracking-[-0.03em] text-[var(--cream)]">
                          {item.name}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                          {item.detail}
                        </p>
                      </div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--cream)]/72">
                        {item.price}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1800px] border-t border-white/10 pt-10">
          <div className="grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
            <div data-reveal>
              <p className="section-kicker">Guest notes</p>
            </div>
            <div className="space-y-12">
              <h2 data-reveal className="section-title max-w-6xl">
                After the beach. Before midnight. The table that turns one round
                into three.
              </h2>
              <div className="grid gap-6 lg:grid-cols-3">
                {testimonials.map((item, index) => (
                  <article
                    key={item.name}
                    data-reveal
                    className={`quote-card reveal-delay-${index + 1}`}
                  >
                    <p className="text-lg leading-8 text-[var(--cream)]/88">
                      “{item.quote}”
                    </p>
                    <div className="mt-8 border-t border-white/10 pt-5 text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
                      <span>{item.name}</span>
                      <span className="mx-3 text-[var(--accent)]">/</span>
                      <span>{item.tag}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="visit"
        className="px-5 pb-24 pt-20 sm:px-8 lg:px-12 lg:pb-32 lg:pt-28"
      >
        <div className="mx-auto max-w-[1800px] overflow-hidden rounded-[2.4rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,153,74,0.12),rgba(255,94,61,0.08),rgba(255,255,255,0.02))] px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.62fr)_minmax(320px,0.38fr)] lg:items-end">
            <div>
              <p data-reveal className="section-kicker text-[var(--cream)]/60">
                Visit Goan Crispy House
              </p>
              <h2 data-reveal className="visit-title mt-6 max-w-[11ch]">
                Book the table. Catch the glow.
              </h2>
              <p
                data-reveal
                className="mt-8 max-w-3xl text-lg leading-8 text-[var(--cream)]/76"
              >
                Built for long lunches, sunset arrivals, and dinner plans that
                end with another cocktail because dessert somehow became a
                second order.
              </p>
              <div data-reveal className="mt-8 flex flex-wrap gap-3">
                <a
                  href="mailto:bookings@goancrispyhouse.com"
                  className="action-link action-link-primary"
                >
                  bookings@goancrispyhouse.com
                </a>
                <a href="#menu" className="action-link action-link-secondary">
                  View highlights
                </a>
              </div>
            </div>

            <div className="visit-panel" data-reveal>
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--accent)]">
                Goa, India
              </p>
              <ul className="mt-6 space-y-4">
                {visitNotes.map((note) => (
                  <li key={note} className="visit-line">
                    <span>{note}</span>
                    <span aria-hidden="true">↗</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-white/10 pt-6 text-sm uppercase tracking-[0.2em] text-[var(--cream)]/56">
                Walk-ins welcome / Reservations preferred
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-6 text-xs uppercase tracking-[0.2em] text-[var(--cream)]/38 sm:px-8 lg:px-12">
        <span>Goan Crispy House</span>
        <span>Coastal restaurant concept</span>
        <span>2026</span>
      </footer>
    </main>
  );
}

function AmbientBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,146,74,0.08),transparent_34%),linear-gradient(180deg,rgba(255,255,255,0.015),transparent_30%)]" />
      {ambientSeeds.map((seed) => (
        <div
          key={`${seed.top}-${seed.left}`}
          className="ambient-seed"
          style={{
            top: seed.top,
            left: seed.left,
            width: seed.size,
            height: seed.size,
            animationDelay: seed.delay,
            animationDuration: seed.duration,
            opacity: seed.opacity,
          }}
        />
      ))}
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-[80] px-5 py-5 sm:px-8 lg:px-12">
      <nav
        className="mx-auto flex max-w-[1800px] items-center justify-between gap-6 rounded-full border border-white/10 bg-[rgba(11,6,4,0.52)] px-4 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:px-5"
        aria-label="Main navigation"
      >
        <a
          href="#top"
          className="text-lg font-semibold tracking-[-0.05em] text-[var(--cream)] sm:text-xl"
        >
          Goan Crispy House.
        </a>
        <div className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--cream)]/60 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-300 hover:text-[var(--cream)]"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a href="#visit" className="header-pill">
          Reserve
        </a>
      </nav>
    </header>
  );
}
