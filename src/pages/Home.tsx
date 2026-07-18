import { useEffect, useState } from "react";
import {
  Phone,
  EnvelopeSimple,
  List,
  X,
  Quotes,
  CaretLeft,
  CaretRight,
  Plus,
  Minus,
  Check,
} from "@phosphor-icons/react";
import { useReveal } from "../hooks/useReveal";
import { PlaceholderImage } from "../components/PlaceholderImage";
import { iconMap } from "../lib/icons";
import { company, services, testimonials, whyUs, faqs, galleryLabels } from "../data/content";
import { photos, galleryPhotos, servicePhotos } from "../data/images";

const NAV_LINKS = [
  { label: "Inicio", href: "#top" },
  { label: "Servicios", href: "#servicios" },
  { label: "Acerca de", href: "#acerca-de" },
  { label: "Blog", href: "#" },
  { label: "Contacto", href: "#contacto" },
];

export function Home() {
  const ref = useReveal<HTMLDivElement>();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  const quote = testimonials[quoteIndex];

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > window.innerHeight * 0.75);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function copyWithFallback(text: string) {
    const el = document.createElement("textarea");
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(el);
    return ok;
  }

  async function copyToClipboard(text: string, which: "phone" | "email") {
    let ok = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      ok = copyWithFallback(text);
    }
    if (ok) {
      setCopied(which);
      setTimeout(() => setCopied((c) => (c === which ? null : c)), 2000);
    }
  }

  return (
    <div ref={ref} className="min-h-screen bg-arida-neutral text-arida-text">
      {/* Overlay nav — fixed so it, and the logo, stay reachable past the hero */}
      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 transition-colors lg:px-12 ${
          scrolled ? "bg-arida-green-dark/95 shadow-md backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-3">
          <img src="/logo.png" alt={company.name} className="h-11 w-11 rounded-full" />
          <span className="font-heading text-lg font-semibold text-white">{company.name}</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white/90 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button className="text-white md:hidden" onClick={() => setMenuOpen((v) => !v)}>
          {menuOpen ? <X size={24} /> : <List size={24} />}
        </button>
        {menuOpen && (
          <nav className="absolute left-0 right-0 top-full flex flex-col gap-1 bg-arida-green-dark px-6 py-3 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-sm font-medium text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Full-bleed hero */}
      <section id="top" className="relative flex h-[92vh] min-h-[560px] scroll-mt-24 items-end">
        <PlaceholderImage
          label="Restauración de flora nativa — zona árida"
          tone="green"
          src={photos.hero}
          eager
          showLabel={false}
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
        <div className="relative z-10 max-w-3xl px-6 pb-20 text-white lg:px-12" data-reveal>
          <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.2em] text-arida-gold">
            Restauración de ecosistemas áridos
          </span>
          <h1 className="mb-6 text-4xl font-semibold leading-tight lg:text-6xl">
            Restauración ambiental técnica para ecosistemas áridos
          </h1>
          <p className="mb-8 max-w-xl text-white/85">
            Rescate de flora y fauna, reforestación y compensación ambiental para
            instituciones y empresas con proyectos en zonas áridas de México.
          </p>
          <a
            href="#contacto"
            className="inline-block rounded-full bg-arida-gold px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-arida-text transition hover:scale-103"
          >
            Contáctanos
          </a>
        </div>
      </section>

      {/* Quote spotlight */}
      <section className="bg-arida-cream px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <Quotes size={40} weight="fill" className="mx-auto mb-6 text-arida-gold" />
          <p className="mb-6 font-heading text-xl italic leading-relaxed text-arida-green-dark lg:text-2xl">
            “{quote.quote}”
          </p>
          <div className="mb-6 text-sm font-semibold text-arida-text">
            {quote.name} <span className="font-normal text-arida-text/60">— {quote.org}</span>
          </div>
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setQuoteIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
              className="grid h-9 w-9 place-items-center rounded-full border border-arida-earth/25 transition hover:bg-white"
            >
              <CaretLeft size={16} />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setQuoteIndex(i)}
                  className={`h-1.5 w-1.5 rounded-full transition ${
                    i === quoteIndex ? "w-4 bg-arida-green" : "bg-arida-earth/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setQuoteIndex((i) => (i + 1) % testimonials.length)}
              className="grid h-9 w-9 place-items-center rounded-full border border-arida-earth/25 transition hover:bg-white"
            >
              <CaretRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Services — interactive tabs */}
      <section id="servicios" className="scroll-mt-24 px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-center text-3xl font-semibold text-arida-green-dark" data-reveal>
            Nuestros servicios
          </h2>
          <p className="mb-12 text-center text-arida-text/70" data-reveal>
            Explora cada servicio de restauración ambiental
          </p>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]" data-reveal>
            <div className="space-y-1">
              {services.map((s, i) => {
                const Icon = iconMap[s.icon];
                const active = i === activeService;
                return (
                  <button
                    key={s.title}
                    onClick={() => setActiveService(i)}
                    className={`flex w-full items-center gap-4 rounded-xl px-5 py-4 text-left transition ${
                      active ? "bg-arida-green-dark text-white" : "hover:bg-arida-cream"
                    }`}
                  >
                    {Icon && (
                      <Icon
                        size={22}
                        weight="duotone"
                        className={active ? "text-arida-gold" : "text-arida-green-dark"}
                      />
                    )}
                    <span className="text-sm font-semibold">{s.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="overflow-hidden rounded-2xl border border-arida-earth/15">
              <PlaceholderImage
                label={services[activeService].title}
                tone={activeService % 2 === 0 ? "earth" : "gold"}
                src={servicePhotos[activeService]}
                className="h-56 w-full"
              />
              <div className="bg-white p-6">
                <h3 className="mb-2 font-heading text-lg font-semibold text-arida-green-dark">
                  {services[activeService].title}
                </h3>
                <p className="mb-4 text-sm text-arida-text/75">
                  {services[activeService].description}
                </p>
                <a href="#" className="text-sm font-semibold text-arida-green-dark">
                  Más información →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About — full width photo band */}
      <section
        id="acerca-de"
        className="relative flex h-[70vh] min-h-[420px] scroll-mt-24 items-center"
      >
        <PlaceholderImage
          label="Equipo en campo — 20 años de experiencia"
          tone="gold"
          src={photos.team}
          showLabel={false}
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center text-white" data-reveal>
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[0.2em] text-arida-gold">
            Acerca de nosotros
          </span>
          <h2 className="mb-4 text-3xl font-semibold lg:text-4xl">
            20 años restaurando ecosistemas áridos en México
          </h2>
          <p className="text-white/85">
            Cobertura nacional y experiencia institucional, incluyendo trabajos en Sonora
            y atención a CONAFOR, desarrolladoras y clientes particulares.
          </p>
        </div>
      </section>

      {/* Why us — number band */}
      <section className="bg-arida-cream px-6 py-20 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-4">
          {whyUs.map((w, i) => (
            <div key={w.title} data-reveal className="border-t-2 border-arida-gold pt-4">
              <div className="mb-2 font-heading text-3xl font-bold text-arida-green-dark/20">
                0{i + 1}
              </div>
              <h3 className="mb-1 font-heading text-base font-semibold text-arida-green-dark">
                {w.title}
              </h3>
              <p className="text-sm text-arida-text/70">{w.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery — filmstrip */}
      <section className="py-20">
        <h2 className="mb-8 px-6 text-center text-3xl font-semibold text-arida-green-dark lg:px-12" data-reveal>
          Proyectos recientes
        </h2>
        <div className="flex gap-4 overflow-x-auto px-6 pb-4 lg:px-12" data-reveal>
          {galleryLabels.map((label, i) => (
            <PlaceholderImage
              key={label}
              label={label}
              tone={i % 3 === 0 ? "green" : i % 3 === 1 ? "earth" : "gold"}
              src={galleryPhotos[i]}
              className="h-64 w-80 shrink-0 rounded-lg"
            />
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section id="contacto" className="scroll-mt-24 bg-arida-earth px-6 py-16 text-center text-white lg:px-12">
        <div data-reveal>
          <h2 className="mb-4 text-3xl font-semibold">
            Solicita una evaluación técnica para tu proyecto
          </h2>
          <p className="mb-8 text-white/85">
            Toca para copiar el teléfono o el correo y escríbenos por tu medio preferido.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => copyToClipboard(company.phone, "phone")}
              className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-arida-earth transition hover:scale-103"
            >
              {copied === "phone" ? <Check size={18} weight="bold" /> : <Phone size={18} weight="fill" />}
              {copied === "phone" ? "¡Copiado!" : company.phone}
            </button>
            <button
              onClick={() => copyToClipboard(company.email, "email")}
              className="flex items-center gap-2 rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:scale-103 hover:bg-white/10"
            >
              {copied === "email" ? <Check size={18} weight="bold" /> : <EnvelopeSimple size={18} />}
              {copied === "email" ? "¡Copiado!" : company.email}
            </button>
          </div>
        </div>
      </section>

      {/* FAQ — minimal stacked */}
      <section className="px-6 py-20 lg:px-12">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-10 text-center text-3xl font-semibold text-arida-green-dark" data-reveal>
            Preguntas frecuentes
          </h2>
          <div data-reveal>
            {faqs.map((f, i) => (
              <div key={f.question} className="border-b border-arida-earth/15 py-5">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="font-heading text-base font-semibold text-arida-text">
                    {f.question}
                  </span>
                  {openFaq === i ? (
                    <Minus size={16} className="shrink-0 text-arida-gold" />
                  ) : (
                    <Plus size={16} className="shrink-0 text-arida-gold" />
                  )}
                </button>
                {openFaq === i && (
                  <p className="mt-3 text-sm text-arida-text/75">{f.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="flex flex-col items-center gap-3 border-t border-arida-earth/15 px-6 py-8 text-center text-xs text-arida-text/60">
        <img src="/logo.png" alt={company.name} className="h-10 w-10 rounded-full" />
        © {new Date().getFullYear()} {company.name}
      </footer>
    </div>
  );
}
