import { createFileRoute } from "@tanstack/react-router";
const logo = { url: "/images/tazayun-logo.png" };
const bojAqua = { url: "/images/boj-relief-sun-aqua.webp" };
const bojRice = { url: "/images/boj-relief-sun-rice.webp" };
const ayurveda = { url: "/images/rituals-ayurveda.webp" };
const yozakura = { url: "/images/rituals-yozakura.webp" };
const yozakuraMini = { url: "/images/rituals-yozakura-mini.avif" };
const niacinamide = { url: "/images/ordinary-niacinamide.webp" };
const ahaBha = { url: "/images/ordinary-aha-bha.webp" };
const glycolic = { url: "/images/ordinary-glycolic.webp" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:image", content: logo.url },
      { name: "twitter:image", content: logo.url },
    ],
  }),
  component: Index,
});

const WHATSAPP = "https://wa.me/212698848282";
const INSTAGRAM = "https://www.instagram.com/tazayun1";
const TIKTOK = "https://www.tiktok.com/@tazayun1";
const FACEBOOK = "https://www.facebook.com/tazayun1";

type Product = {
  name: string;
  brand: string;
  tagline: string;
  description: string;
  price: string;
  image: string;
  category: "Skincare" | "Body Ritual" | "Sun Care";
  size?: string;
};

const products: Product[] = [
  {
    name: "Relief Sun: Rice + Probiotics",
    brand: "Beauty of Joseon",
    tagline: "SPF50+ PA++++",
    description:
      "Une protection solaire chimique coréenne culte, à base de 30% d'extrait de riz et de probiotiques. Texture légère, fini lumineux, sans effet blanc.",
    price: "240 MAD",
    image: bojRice.url,
    category: "Sun Care",
    size: "50 ml",
  },
  {
    name: "Relief Sun Aqua-Fresh: Rice + B5",
    brand: "Beauty of Joseon",
    tagline: "SPF50+ PA++++",
    description:
      "Un fluide solaire rafraîchissant à l'extrait de riz et au panthénol. Hydrate, apaise et se superpose parfaitement sous le maquillage.",
    price: "240 MAD",
    image: bojAqua.url,
    category: "Sun Care",
    size: "50 ml",
  },
  {
    name: "The Ritual of Ayurveda — Coffret",
    brand: "Rituals",
    tagline: "Rose Indienne & Huile d'Amande Douce",
    description:
      "Un coffret cadeau inspiré de l'art ancestral de vivre avec sagesse. Mousse de douche, crème corps fouettée, huile de douche nourrissante et brume cheveux & corps.",
    price: "370 MAD",
    image: ayurveda.url,
    category: "Body Ritual",
  },
  {
    name: "The Ritual of Yozakura — Coffret",
    brand: "Rituals",
    tagline: "Riz Noir & Cerisier Yoshino",
    description:
      "Célébrez la nuit. Un rituel en quatre pièces : gel douche moussant riche, crème corps fouettée, brume cheveux & corps et mousse hydratante corps.",
    price: "370 MAD",
    image: yozakura.url,
    category: "Body Ritual",
  },
  {
    name: "Yozakura Mini Duo — Bain & Corps",
    brand: "Rituals",
    tagline: "Rituel format voyage",
    description:
      "Un délicat duo miniature associant le gel douche moussant Yozakura à une crème corps fouettée — le rituel du soir, en miniature.",
    price: "190 MAD",
    image: yozakuraMini.url,
    category: "Body Ritual",
  },
  {
    name: "Niacinamide 10% + Zinc 1%",
    brand: "The Ordinary",
    tagline: "Formule Haute Concentration Anti-Imperfections",
    description:
      "Un sérum clinique aux vitamines et minéraux qui réduit visiblement l'apparence des imperfections, des congestions et des pores dilatés.",
    price: "240 MAD",
    image: niacinamide.url,
    category: "Skincare",
    size: "60 ml",
  },
  {
    name: "AHA 30% + BHA 2% Peeling Solution",
    brand: "The Ordinary",
    tagline: "Soin exfoliant express 10 minutes",
    description:
      "Un masque exfoliant en profondeur aux acides glycolique, lactique, tartrique, citrique et salicylique. Pour un teint plus lisse, éclatant et uniforme.",
    price: "190 MAD",
    image: ahaBha.url,
    category: "Skincare",
    size: "30 ml",
  },
  {
    name: "Glycolic Acid 7% Toning Solution",
    brand: "The Ordinary",
    tagline: "Tonique exfoliant, pH ~3,6",
    description:
      "Un tonique exfoliant à usage quotidien qui resurface délicatement la peau, affine le grain et révèle la clarté du teint soir après soir.",
    price: "270 MAD",
    image: glycolic.url,
    category: "Skincare",
    size: "240 ml",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Collection />
        <Rituals />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="container-narrow flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo.url} alt="Tazayun" className="h-11 w-11 rounded-full object-cover" />
          <span className="font-serif text-2xl tracking-[0.28em] text-primary">TAZAYUN</span>
        </a>
        <nav className="hidden items-center gap-10 text-sm tracking-[0.18em] uppercase text-primary md:flex">
          <a href="#story" className="transition-colors hover:text-accent">
            Maison
          </a>
          <a href="#collection" className="transition-colors hover:text-accent">
            Collection
          </a>
          <a href="#rituals" className="transition-colors hover:text-accent">
            Rituels
          </a>
          <a href="#contact" className="transition-colors hover:text-accent">
            Contact
          </a>
        </nav>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full border border-primary/70 px-5 py-2 text-xs uppercase tracking-[0.22em] text-primary transition-all hover:border-accent hover:bg-primary hover:text-primary-foreground sm:inline-block"
        >
          Commander
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, var(--gold) 0, transparent 45%), radial-gradient(circle at 80% 70%, var(--gold-soft) 0, transparent 50%)",
        }}
      />
      <div className="container-narrow relative grid gap-12 py-24 md:grid-cols-[1.15fr_1fr] md:items-center md:py-32">
        <div>
          <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-[color:var(--gold-soft)]">
            <span className="h-px w-10 bg-[color:var(--gold)]" /> Maison de Beauté
          </p>
          <h1 className="font-serif text-5xl leading-[1.05] md:text-7xl">
            L'art discret <br />
            de la <em className="text-[color:var(--gold-soft)] not-italic italic">beauté</em>{" "}
            choisie.
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-[color:var(--cream)]/85 md:text-lg">
            Tazayun rassemble une sélection confidentielle de soins et rituels corps parmi les
            maisons les plus recherchées — Beauty of Joseon, Rituals Cosmetics, The Ordinary. Chaque
            objet est choisi pour son geste, sa formule et sa promesse.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#collection"
              className="rounded-full bg-[color:var(--gold)] px-8 py-3 text-sm uppercase tracking-[0.25em] text-primary transition-transform hover:-translate-y-0.5"
            >
              Découvrir la collection
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[color:var(--gold-soft)]/60 px-8 py-3 text-sm uppercase tracking-[0.25em] text-[color:var(--cream)] transition-colors hover:border-[color:var(--gold)] hover:text-[color:var(--gold-soft)]"
            >
              Commander via WhatsApp
            </a>
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="absolute inset-0 -z-10 rounded-full bg-[color:var(--gold)]/10 blur-3xl" />
          <img
            src={logo.url}
            alt="Emblème Tazayun"
            className="w-80 max-w-full drop-shadow-2xl md:w-[420px]"
          />
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const brands = [
    "Beauty of Joseon",
    "Rituals Cosmetics",
    "The Ordinary",
    "K-Beauty",
    "Skin Rituals",
  ];
  return (
    <div className="border-y border-border bg-secondary">
      <div className="container-narrow flex flex-wrap items-center justify-center gap-x-12 gap-y-3 py-6 text-xs uppercase tracking-[0.35em] text-muted-foreground">
        {brands.map((b) => (
          <span key={b}>{b}</span>
        ))}
      </div>
    </div>
  );
}

function Story() {
  return (
    <section id="story" className="container-narrow py-24 md:py-32">
      <div className="grid gap-14 md:grid-cols-2 md:items-center md:gap-24">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">La Maison</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-primary md:text-5xl">
            Une sélection, pas un catalogue.
          </h2>
          <div className="mt-6 h-px w-16 bg-accent" />
          <p className="mt-8 text-base leading-relaxed text-muted-foreground md:text-lg">
            Tazayun est née d'une conviction simple&nbsp;: la beauté ne se consomme pas, elle se
            cultive. Nous parcourons les maisons les plus exigeantes — de Séoul à Amsterdam — pour
            ne retenir que les gestes qui comptent vraiment.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            Chaque produit est authentifié, conservé dans nos conditions et expédié à travers le
            Maroc avec le même soin qu'on offre à un présent.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <StatCard title="8+" label="Références confidentielles" />
          <StatCard title="100%" label="Produits authentiques" />
          <StatCard title="24h" label="Réponse WhatsApp" />
          <StatCard title="MA" label="Livraison nationale" />
        </div>
      </div>
    </section>
  );
}

function StatCard({ title, label }: { title: string; label: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent">
      <div className="font-serif text-4xl text-primary">{title}</div>
      <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
    </div>
  );
}

function Collection() {
  return (
    <section id="collection" className="bg-secondary py-24 md:py-32">
      <div className="container-narrow">
        <div className="flex flex-col items-end justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-accent">La Collection</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-primary md:text-5xl">
              Huit objets, une même exigence.
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Chaque référence est disponible sur commande. Écrivez-nous sur WhatsApp ou Instagram
            pour connaître les tarifs et la disponibilité.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.name} product={p} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, featured }: { product: Product; featured?: boolean }) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:-translate-y-1 hover:border-accent hover:shadow-xl ${
        featured ? "lg:col-span-1" : ""
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[color:var(--cream)]">
        <img
          src={product.image}
          alt={`${product.brand} — ${product.name}`}
          loading="lazy"
          className="h-full w-full object-contain p-8 transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full border border-primary/20 bg-background/85 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-primary backdrop-blur">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] uppercase tracking-[0.28em] text-accent">{product.brand}</p>
        <h3 className="mt-2 font-serif text-2xl leading-tight text-primary">{product.name}</h3>
        <p className="mt-1 text-sm italic text-muted-foreground">{product.tagline}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-6 flex items-end justify-between border-t border-border pt-4">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
              {product.size ?? "Coffret"}
            </span>
            <span className="mt-1 font-serif text-xl text-primary">{product.price}</span>
          </div>
          <a
            href={`${WHATSAPP}?text=${encodeURIComponent(
              `Bonjour Tazayun, je souhaite commander : ${product.brand} — ${product.name} (${product.price}).`,
            )}`}
            target="_blank"
            rel="noreferrer"
            className="text-xs uppercase tracking-[0.24em] text-primary transition-colors hover:text-accent"
          >
            Commander →
          </a>
        </div>
      </div>
    </article>
  );
}

function Rituals() {
  const items = [
    {
      title: "Le Rituel Solaire",
      body: "Un SPF quotidien, sans compromis, pour préserver l'éclat.",
      tag: "01",
    },
    {
      title: "Le Rituel Corps",
      body: "Textures fouettées, huiles, brumes. Le geste avant le parfum.",
      tag: "02",
    },
    {
      title: "Le Rituel Soin",
      body: "Sérums cliniques et actifs ciblés, pour une peau plus nette.",
      tag: "03",
    },
  ];
  return (
    <section
      id="rituals"
      className="relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-32"
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 90% 10%, var(--gold) 0, transparent 40%)",
        }}
      />
      <div className="container-narrow relative">
        <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--gold-soft)]">
          Nos Rituels
        </p>
        <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight md:text-5xl">
          Trois gestes pour une beauté qui dure.
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.tag}
              className="border-t border-[color:var(--gold-soft)]/40 pt-6 transition-colors hover:border-[color:var(--gold)]"
            >
              <span className="font-serif text-6xl text-[color:var(--gold)]/70">{it.tag}</span>
              <h3 className="mt-4 font-serif text-2xl">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[color:var(--cream)]/80">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container-narrow py-24 md:py-32">
      <div className="grid gap-14 md:grid-cols-2 md:items-center md:gap-20">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">Nous écrire</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-primary md:text-5xl">
            Une commande, une question, un cadeau à composer&nbsp;?
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Nous répondons personnellement à chaque message. Le plus simple reste WhatsApp — rapide,
            direct, avec toutes les recommandations que vous voudrez.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-8 py-3 text-sm uppercase tracking-[0.24em] text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            <WhatsappIcon /> +212 698 848 282
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <SocialCard href={INSTAGRAM} label="Instagram" handle="@tazayun1" icon={<InstaIcon />} />
          <SocialCard href={TIKTOK} label="TikTok" handle="@tazayun1" icon={<TikTokIcon />} />
          <SocialCard href={FACEBOOK} label="Facebook" handle="/tazayun1" icon={<FacebookIcon />} />
          <SocialCard href={WHATSAPP} label="WhatsApp" handle="Business" icon={<WhatsappIcon />} />
        </div>
      </div>
    </section>
  );
}

function SocialCard({
  href,
  label,
  handle,
  icon,
}: {
  href: string;
  label: string;
  handle: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col justify-between rounded-lg border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-md"
    >
      <span className="text-accent transition-transform group-hover:scale-110">{icon}</span>
      <div className="mt-8">
        <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">{label}</p>
        <p className="mt-1 font-serif text-xl text-primary">{handle}</p>
      </div>
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="container-narrow flex flex-col items-center gap-6 py-10 md:flex-row md:justify-between">
        <div className="flex items-center gap-3">
          <img src={logo.url} alt="Tazayun" className="h-10 w-10 rounded-full" />
          <span className="font-serif tracking-[0.28em] text-[color:var(--gold-soft)]">
            TAZAYUN
          </span>
        </div>
        <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--cream)]/60">
          © {new Date().getFullYear()} Tazayun · Maison de Beauté · Maroc
        </p>
        <div className="flex gap-5 text-[color:var(--gold-soft)]">
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="hover:text-[color:var(--gold)]"
          >
            <InstaIcon />
          </a>
          <a
            href={TIKTOK}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="hover:text-[color:var(--gold)]"
          >
            <TikTokIcon />
          </a>
          <a
            href={FACEBOOK}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="hover:text-[color:var(--gold)]"
          >
            <FacebookIcon />
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="hover:text-[color:var(--gold)]"
          >
            <WhatsappIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Icons ---------- */
function InstaIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 3v10.2a2.8 2.8 0 1 1-2.8-2.8h.8V7.6h-.8A6 6 0 1 0 17.2 13.6V8.9a7.4 7.4 0 0 0 4.3 1.4V7.1a4.5 4.5 0 0 1-4.3-4.1H14z" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.6 1.6-1.6h1.7V4.2c-.3 0-1.3-.2-2.4-.2-2.4 0-4 1.5-4 4.2v2.6H7.6V14h2.8v8h3.1z" />
    </svg>
  );
}
function WhatsappIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20 3.9A11 11 0 0 0 3.6 18.5L2 22l3.6-1.5A11 11 0 1 0 20 3.9zM12 20a8 8 0 0 1-4-1.1l-.3-.2-2.1.9.9-2.1-.2-.3A8 8 0 1 1 12 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1c-.2.2-.6.8-.7.9-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.2 0-.3 0-.5s-.5-1.3-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.9 3 4.6 4.2 1.6.7 2.3.8 3.1.6.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.2z" />
    </svg>
  );
}
