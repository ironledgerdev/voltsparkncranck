import { useEffect, useState } from "react";
import {
  IconBattery4,
  IconBolt,
  IconBrandWhatsapp,
  IconChecklist,
  IconClock,
  IconMapPin,
  IconPhone,
  IconMail,
  IconShieldCheck,
  IconTool,
  IconCar,
  IconStethoscope,
  IconCircleCheck,
  IconPlus,
  IconMinus,
} from "@tabler/icons-react";

export function meta() {
  return [
    { title: "Volt Spark & Crank | Batteries, Alternators & Starters" },
    {
      name: "description",
      content:
        "Car batteries, plus alternator and starter repair and replacement in Randburg. Honest diagnosis, fair pricing, fast turnaround.",
    },
  ];
}

const PHONE = "+27 66 023 9877";
const WA = "27660239877";
const WA_QUOTE_URL = `https://wa.me/${WA}?text=${encodeURIComponent("Hi Volt Spark & Crank, I need help with my car.")}`;
const NAVY = "#0F1F2B";
const LIME = "#C6F432";

function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 150 150" aria-hidden="true">
      <circle cx="75" cy="75" r="54" fill="none" stroke={LIME} strokeWidth="10" strokeDasharray="14.14 14.14" />
      <circle cx="75" cy="75" r="48" fill={LIME} />
      <rect x="69" y="50" width="12" height="6" rx="2" fill={NAVY} />
      <rect x="61" y="55" width="28" height="40" rx="5" fill={NAVY} />
      <polygon points="77,60 67,78 74,78 72,90 83,71 76,71" fill={LIME} />
      <path d="M128 12 L131 19 L138 22 L131 25 L128 32 L125 25 L118 22 L125 19 Z" fill={LIME} />
    </svg>
  );
}

const services = [
  {
    icon: IconBattery4,
    title: "Car Batteries",
    text: "Supply and fitting of reliable batteries for most makes and models. Free battery and charging-system test.",
    points: ["Most makes & models", "Fitted while you wait", "Warranty included"],
  },
  {
    icon: IconBolt,
    title: "Alternators",
    text: "Testing, repair and replacement. If your battery light is on or your battery keeps going flat, start here.",
    points: ["Output & diode testing", "Repair or replace", "Battery light diagnosis"],
  },
  {
    icon: IconTool,
    title: "Starters",
    text: "Clicking, grinding or silent when you turn the key? We repair or replace starter motors fast.",
    points: ["Starter motor repair", "Solenoid replacement", "Same-day service"],
  },
];

const steps = [
  { t: "Tell us the problem", d: "Call or send a quote request with your car make, model and year." },
  { t: "We test and diagnose", d: "We check battery, alternator and starter so you only pay for what's needed." },
  { t: "Fix or replace", d: "Clear quote first, then the repair or new part fitted." },
  { t: "Drive away", d: "Your car starts first time, backed by our workmanship guarantee." },
];

const why = [
  { icon: IconStethoscope, t: "Specialists", d: "Focused on batteries, alternators and starters." },
  { icon: IconChecklist, t: "Honest diagnosis", d: "We test first. No unnecessary parts." },
  { icon: IconShieldCheck, t: "Quality parts", d: "Reliable brands with warranty." },
  { icon: IconClock, t: "Fast turnaround", d: "Most jobs done the same day." },
];

const faqs = [
  { q: "How do I know if it's my battery, alternator or starter?", a: "A slow crank or flat battery in the morning usually points to the battery. A battery warning light or dimming lights while driving suggests the alternator. A single click or silence when turning the key often means the starter. We test all three free of charge so you know for sure." },
  { q: "Do you fit the battery for me?", a: "Yes. Every battery we supply is fitted by us and we test your charging system at the same time." },
  { q: "How long does an alternator or starter job take?", a: "Most jobs are completed the same day, depending on the vehicle and parts availability." },
  { q: "Do you offer a guarantee?", a: "Parts come with manufacturer warranty and our repairs are backed by a workmanship guarantee." },
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove("opacity-0", "translate-y-6");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const reveal = "opacity-0 translate-y-6 transition duration-700 ease-out";

export default function HomeRoute() {
  useReveal();
  const [open, setOpen] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const t =
      "Hi Volt Spark & Crank, I would like a quote.\n" +
      `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\nCar: ${d.get("car") || "-"}\n` +
      `Service: ${d.get("service")}\nDetails: ${d.get("msg") || "-"}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, "_blank");
    setSent(true);
    e.currentTarget.reset();
  }

  const btn =
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 font-bold transition hover:-translate-y-0.5";
  const field =
    "w-full rounded-lg border border-border bg-card px-3 py-3 text-foreground outline-none focus:ring-2 focus:ring-[#C6F432]";

  return (
    <div className="min-h-screen scroll-smooth bg-background text-foreground">
      <header className="sticky top-0 z-20 bg-[#0F1F2B] text-[#F4F6F2]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-bold tracking-wider">
            <Logo />
            <span>VOLT SPARK &amp; CRANK</span>
          </a>
          <nav className="flex items-center gap-6 text-sm">
            {[["Services", "#services"], ["How it works", "#how"], ["Why us", "#why"], ["FAQ", "#faq"]].map(([l, h]) => (
              <a key={h} href={h} className="hidden opacity-80 hover:text-[#C6F432] hover:opacity-100 sm:block">
                {l}
              </a>
            ))}
            <a href={WA_QUOTE_URL} target="_blank" rel="noopener" className="rounded-md bg-[#C6F432] px-4 py-2 font-bold text-[#0F1F2B] hover:brightness-95">
              Get a quote
            </a>
          </nav>
        </div>
      </header>

      <section id="top" className="relative overflow-hidden bg-[#0F1F2B] text-[#F4F6F2]">
        <div className="pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 opacity-20 [animation:spin_40s_linear_infinite]">
          <Logo size={448} />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs text-[#C6F432]">
            <IconBolt size={14} /> Auto electrical specialists · Randburg
          </span>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] md:text-6xl">
            Car won't start? We'll get it <span className="text-[#C6F432]">charged, cranking and moving.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg opacity-85">
            Quality car batteries, plus expert repair and replacement of alternators and starters. Honest diagnosis, fair pricing, fast turnaround.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WA_QUOTE_URL} target="_blank" rel="noopener" className={`${btn} bg-[#C6F432] text-[#0F1F2B]`}>Get a free quote</a>
            <a href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi Volt Spark & Crank, I need help with my car.")}`} target="_blank" rel="noopener" className={`${btn} bg-[#25d366] text-[#08240f]`}>
              <IconBrandWhatsapp size={20} /> WhatsApp us
            </a>
            <a href="tel:+27660239877" className={`${btn} border-2 border-white/60`}>
              <IconPhone size={20} /> Call {PHONE}
            </a>
          </div>
          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-8 text-sm">
            {[["Free", "battery & charging test"], ["Same day", "on most jobs"], ["Warranty", "on parts & workmanship"]].map(([a, b]) => (
              <div key={a}>
                <div className="text-2xl font-bold text-[#C6F432]">{a}</div>
                <div className="opacity-75">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold md:text-4xl">What we do</h2>
          <p className="mb-10 mt-2 max-w-lg text-muted-foreground">Three things, done properly. Everything your car needs to start and keep running.</p>
          <div className="grid gap-5 md:grid-cols-3">
            {services.map((s, i) => (
              <div key={s.title} data-reveal style={{ transitionDelay: `${i * 100}ms` }} className={`${reveal} group rounded-2xl border border-border bg-card p-7 hover:-translate-y-1 hover:border-[#C6F432] hover:shadow-xl`}>
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-[#0F1F2B] text-[#C6F432] transition group-hover:rotate-6 group-hover:scale-110">
                  <s.icon size={30} />
                </div>
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2"><IconCircleCheck size={18} className="text-[#7a9a00]" />{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="border-y border-border bg-card py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold md:text-4xl">How it works</h2>
          <p className="mb-10 mt-2 text-muted-foreground">Simple from first call to driving away.</p>
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.t} data-reveal style={{ transitionDelay: `${i * 100}ms` }} className={reveal}>
                <div className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-[#C6F432] text-lg font-extrabold text-[#0F1F2B]">{i + 1}</div>
                <h3 className="font-bold">{s.t}</h3>
                <p className="text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why" className="py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold md:text-4xl">Why choose Volt Spark &amp; Crank</h2>
          <p className="mb-10 mt-2 text-muted-foreground">Auto electrical is all we do, so we do it well.</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((w, i) => (
              <div key={w.t} data-reveal style={{ transitionDelay: `${i * 80}ms` }} className={`${reveal} rounded-r-xl border-l-4 border-[#C6F432] bg-card p-5 shadow-sm`}>
                <w.icon className="mb-2" size={26} />
                <b>{w.t}</b>
                <p className="text-sm text-muted-foreground">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-border bg-card py-20">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">Common questions</h2>
          <div className="divide-y divide-border rounded-xl border border-border">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
                  {f.q}
                  {open === i ? <IconMinus size={20} /> : <IconPlus size={20} />}
                </button>
                {open === i && <p className="px-5 pb-5 text-muted-foreground">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#C6F432] py-14 text-center text-[#0F1F2B]">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="mb-2 text-3xl font-bold">Flat battery right now?</h2>
          <p className="mb-6">Call us and we'll get you sorted.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:+27660239877" className={`${btn} bg-[#0F1F2B] text-[#F4F6F2]`}><IconPhone size={20} /> Call {PHONE}</a>
            <a href={`https://wa.me/${WA}?text=${encodeURIComponent("Hi Volt Spark & Crank, I have a flat battery.")}`} target="_blank" rel="noopener" className={`${btn} bg-[#25d366] text-[#08240f]`}><IconBrandWhatsapp size={20} /> WhatsApp us</a>
          </div>
        </div>
      </section>

      <section id="quote" className="py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">Request a quote</h2>
            <p className="mb-8 mt-2 text-muted-foreground">Tell us about your car and what's happening. We'll come back to you quickly.</p>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3"><IconMapPin className="shrink-0" /><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=33+Adderley+Street+Kensington+B+Randburg+2194">33 Adderley St, Kensington B, Randburg, 2194</a></li>
              <li className="flex gap-3"><IconClock className="shrink-0" />Mon–Fri 08:00–17:00 · Sat 08:00–13:00</li>
              <li className="flex gap-3"><IconPhone className="shrink-0" /><a href="tel:+27660239877">{PHONE}</a></li>
              <li className="flex gap-3"><IconMail className="shrink-0" /><a href="mailto:info@voltsparkncrank.co.za">info@voltsparkncrank.co.za</a></li>
            </ul>
          </div>
          <form onSubmit={submit} className="grid gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
            <input name="name" placeholder="Your name" required className={field} />
            <input name="phone" type="tel" placeholder="Phone number" required className={field} />
            <div className="relative">
              <IconCar size={18} className="pointer-events-none absolute right-3 top-3.5 opacity-40" />
              <input name="car" placeholder="Car make, model and year" className={field} />
            </div>
            <select name="service" aria-label="Service needed" className={field}>
              <option>New battery</option>
              <option>Alternator repair / replacement</option>
              <option>Starter repair / replacement</option>
              <option>Not sure, need diagnosis</option>
            </select>
            <textarea name="msg" rows={3} placeholder="Describe the problem" className={field} />
            <button type="submit" className={`${btn} bg-[#C6F432] text-[#0F1F2B]`}>Send request</button>
            <p className="text-xs text-muted-foreground">Submitting opens WhatsApp with your details ready to send. Prefer to talk? Call {PHONE}.</p>
            {sent && <div role="status" className="rounded-lg border border-[#C6F432] p-3 text-sm">Opening WhatsApp… tap send to complete your request.</div>}
          </form>
        </div>
      </section>

      <footer className="bg-[#0F1F2B] py-8 text-sm text-[#F4F6F2]">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-5">
          <div>
            <div className="mb-2 flex items-center gap-3 font-bold tracking-wider"><Logo size={44} /> VOLT SPARK &amp; CRANK</div>
            Batteries · Alternators · Starters
          </div>
          <div className="opacity-80">© {new Date().getFullYear()} Volt Spark &amp; Crank<br />33 Adderley St, Kensington B, Randburg</div>
        </div>
      </footer>
    </div>
  );
}
