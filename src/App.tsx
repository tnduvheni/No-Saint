import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import campaignReference from "./assets/render/NO-SAINT-Approved-Hero-Optimized/assets/campaign-reference.webp";
import { HERO_ARTWORK } from "./heroArtwork";
import { GarmentLoupe, PageThreadSpine } from "./components/Scrollytelling";
import heroGraphic from "./assets/hero-graphic.jpeg";
import look1 from "./assets/nosaint_look1_tee.webp";
import look2 from "./assets/nosaint_look2_hoodie.webp";
import cargoLook from "./wide_leggeed/NO_SAINT Wide-Leg Sweatpants Lookbook.png";
import look4 from "./assets/nosaint_look4_crewneck.webp";
import look5 from "./assets/nosaint_look5_jacket.webp";

import detail1 from "./assets/nosaint_detail1.webp";
import detail2 from "./assets/nosaint_detail2.webp";
import detail3 from "./assets/nosaint_detail3.webp";
import detail4 from "./assets/nosaint_detail4.webp";
import detail5 from "./assets/nosaint_detail5.webp";
import stillImg from "./assets/nosaint_still.webp";

type IconName = "arrow-right" | "arrow-up-right" | "minus" | "plus" | "x";
function Icon({ name, size = 18, className = "" }: { name: IconName; size?: number; className?: string }) {
  const marks: Record<IconName, React.ReactNode> = {
    "arrow-right": <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    "arrow-up-right": <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
    minus: <path d="M5 12h14" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    x: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>,
  };
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{marks[name]}</svg>;
}

/* ---------- data ---------- */
type Product = {
  id: string; num: string; name: string; colour: string; fit: string; price: number;
  lead: string; detail: string; story: string; look: string; detailImg: string; trousers?: boolean;
};
const PRODUCTS: Product[] = [
  { id: "tee",      num: "01", name: "Essential Tee",       colour: "Bone",     fit: "Oversized", price: 650,  lead: "The beginning is form.",     detail: "Neckline and rib construction",       story: "A generous shoulder and a clean, heavy drape. The tee is the foundation everything else is built on — nothing printed, nothing added, just form doing the work.",                                            look: look1, detailImg: detail1 },
  { id: "hoodie",   num: "02", name: "The Zip Hoodie",      colour: "Onyx",     fit: "Relaxed",   price: 1250, lead: "A quieter kind of weight.",   detail: "Zipper and surface texture",          story: "Worn open, it falls like a layer. Worn closed, it becomes the whole silhouette. One zip decides how much of you the day gets to see.",                                                                        look: look2, detailImg: detail2 },
  { id: "cargo",    num: "03", name: "Wide Leg Sweatpants", colour: "Obsidian", fit: "Wide leg",  price: 1450, lead: "Space for movement.",         detail: "Pocket and seam construction",        story: "A wider leg that moves before you do. The pockets are not decoration — each one is placed where a hand actually falls, and sized for what it has to carry.",                                                    look: cargoLook,      detailImg: detail3, trousers: true },
  { id: "crewneck", num: "04", name: "Studio Crewneck",     colour: "Sand",     fit: "Boxy",      price: 1100, lead: "Softness with structure.",    detail: "Ribbed cuff and fabric fold",         story: "The warmer tone in the collection, cut on an architectural line. Soft at the cuff, straight at the shoulder — comfort that still holds its shape in a room.",                                                  look: look4, detailImg: detail4 },
  { id: "jacket",   num: "05", name: "Structure Jacket",    colour: "Black",    fit: "Boxy",      price: 1950, lead: "The final line.",             detail: "Collar, fastening and twill texture", story: "The outermost layer, and the last decision. A clean front with the fastening hidden in the line of the collar — the collection, closed.",                                                                        look: look5, detailImg: detail5 },
];
const SIZES = ["XS", "S", "M", "L", "XL"];
const rand = (n: number) => "R " + (n >= 1000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, "0")}` : `${n}`);

type BagItem = { key: string; recordId?: string; productId: string; size: string; qty: number };

async function api(action: string, args: Record<string, unknown>) {
  const r = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.error) throw new Error(j?.error || "records unavailable");
  return j.data;
}

/* ---------- motion helpers ---------- */
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroArtworkMarkup = HERO_ARTWORK.replaceAll("assets/campaign-reference.webp", campaignReference);
gsap.registerPlugin(ScrollTrigger);

function useReveals(deps: unknown[]) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in), .reveal-up:not(.in)");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.18 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

function Chars({ text, delay = 0, className = "" }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} className="char-mask" aria-hidden>
          <span className="char-in" style={{ animationDelay: `${delay + i * 0.055}s` }}>{c === " " ? "\u00A0" : c}</span>
        </span>
      ))}
    </span>
  );
}

const Sticker = ({ children, className = "", rotate = -4 }: { children: React.ReactNode; className?: string; rotate?: number }) => (
  <span className={`inline-block rounded-full bg-[var(--blue)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-[3px_3px_0_var(--ink)] ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}>{children}</span>
);

const Hand = ({ children, className = "", rotate = -4 }: { children: React.ReactNode; className?: string; rotate?: number }) => (
  <span className={`font-hand text-[var(--blue)] ${className}`} style={{ display: "inline-block", transform: `rotate(${rotate}deg)` }}>{children}</span>
);

const MOTION_MAP: [string, string, string, string, string][] = [
  ["01 · Preloader",        "load",             "0 → 0.9s",               "—",           "Counter 001, thread line draws, curtain lifts"],
  ["02 · Pinned hero",      "#hero",            "top top → bottom 82%",   "pin · scrub", "NO/ left, SAINT right, subtle scale exit into manifesto"],
  ["03 · Manifesto words",  "#manifesto",       "top 85% → bottom 20%",   "scrub",       "Words fade in one by one; scribble circle draws around 'unnecessary'"],
  ["04 · Still life",       "#manifesto",       "top 85% → bottom 20%",   "scrub",       "Clip reveal + inner parallax (single editorial appearance)"],
  ["05 · The five spread",  "#anatomy",         "top top → bottom bottom","pin · scrub", "One dark stage pairing each look + macro detail + loupe reticle"],
  ["06 · One thread",       "#one-thread",      "top 80% → bottom 35%",   "scrub",       "Thread path draws; blue needle dot travels along it"],
  ["07 · One Thread spine", "main",             "top top → bottom bottom","scrub",       "Subtle cobalt stitch + needle dot connect all 6 beats"],
  ["08 · Shop Flip",        "#collection",      "control click",          "flip",        "Sort / hide trousers / grid-list re-layout"],
  ["09 · Chapter palettes", "all sections",     "top 50% → bottom 50%",   "toggle",      "Canvas shifts Paper → Onyx → Obsidian → Sand → Bone; nav adapts"],
  ["10 · Footer type",      "#footer",          "top 85% + hover",        "toggle",      "NO/SAINT chars stagger up; hover stretches elastically"],
  ["11 · Menu overlay",     "MENU click",       "0 → 0.55s",              "—",           "Blue curtain drops, links stagger, handwritten note lands last"],
];

const CHAPTER_PALETTES: { id: string; bg: string; fg: string; dark: boolean }[] = [
  { id: "hero",       bg: "#f1ede3", fg: "#181610", dark: false },
  { id: "manifesto",  bg: "#f1ede3", fg: "#181610", dark: false },
  { id: "anatomy",    bg: "#191713", fg: "#f1ede3", dark: true  },
  { id: "one-thread", bg: "#12110e", fg: "#f1ede3", dark: true  },
  { id: "principles", bg: "#d9cfbd", fg: "#181610", dark: false },
  { id: "collection", bg: "#f3efe5", fg: "#181610", dark: false },
  { id: "footer",     bg: "#e4ddcd", fg: "#181610", dark: false },
];

export default function App() {
  const [loading, setLoading] = useState(true);
  const [curtain, setCurtain] = useState(false);
  const [menu, setMenu] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [sortAsc, setSortAsc] = useState<boolean | null>(null);
  const [hideTrousers, setHideTrousers] = useState(false);
  const [listMode, setListMode] = useState(false);
  const [flipKey, setFlipKey] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [chapterTheme, setChapterTheme] = useState(CHAPTER_PALETTES[0]);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);

  // Direct DOM refs for zero-rerender scroll choreography
  const manifestoRef = useRef<HTMLElement | null>(null);
  const manifestoWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const manifestoCircleRef = useRef<SVGPathElement | null>(null);
  const manifestoClipRef = useRef<HTMLDivElement | null>(null);
  const manifestoImgRef = useRef<HTMLImageElement | null>(null);

  const threadSectionRef = useRef<HTMLElement | null>(null);
  const threadPathRef = useRef<SVGPathElement | null>(null);
  const threadDotRef = useRef<SVGCircleElement | null>(null);

  useReveals([loading, sortAsc, hideTrousers, listMode]);

  /* hero type reveal + quiet scroll parallax */
  useEffect(() => {
    if (loading || !heroRef.current) return;
    const section = heroRef.current;
    const wordLines = section.querySelectorAll<SVGElement>(".headline-top, .headline-bottom");
    const labels = section.querySelectorAll<HTMLElement>(".hero-caption, .explore, .hero-signature");
    if (reduced()) {
      gsap.set(labels, { clearProps: "all" });
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(wordLines,
        { x: (index: number) => index === 0 ? -150 : 150, opacity: 0.72 },
        { x: 0, opacity: 1, duration: 1.25, stagger: .14, ease: "power3.out" }
      );
      wordLines.forEach((line, index) => gsap.to(line, {
        xPercent: index === 0 ? -22 : 24,
        scale: 0.96,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom 82%", scrub: true },
      }));
      gsap.fromTo(labels, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .08, delay: .25 });
    }, section);
    return () => context.revert();
  }, [loading]);

  /* zero-rerender ScrollTrigger drivers: Manifesto & One Thread */
  useEffect(() => {
    if (loading) return;
    const triggers: ScrollTrigger[] = [];
    const wordCount = 7;

    // Manifesto words + scribble circle + still-life clip/parallax
    if (manifestoRef.current) {
      const applyManifesto = (pRaw: number) => {
        const p = Math.max(0, Math.min(1, pRaw));
        manifestoWordRefs.current.forEach((span, i) => {
          if (!span) return;
          const on = p * 1.6 > i / wordCount;
          span.style.opacity = on ? "1" : "0.14";
        });
        if (manifestoCircleRef.current) {
          const draw = Math.max(0, Math.min(1, p * 2.2 - 0.55));
          manifestoCircleRef.current.style.strokeDashoffset = String(900 * (1 - draw));
        }
        if (manifestoClipRef.current) {
          manifestoClipRef.current.style.clipPath = `inset(${Math.max(0, 18 - p * 30)}% 0 0 0)`;
        }
        if (manifestoImgRef.current) {
          manifestoImgRef.current.style.transform = `translate3d(0, ${(p - 0.5) * -32}px, 0) scale(1.1)`;
        }
      };

      if (reduced()) {
        applyManifesto(1);
      } else {
        applyManifesto(0);
        triggers.push(
          ScrollTrigger.create({
            trigger: manifestoRef.current,
            start: "top 85%",
            end: "bottom 20%",
            scrub: true,
            onUpdate: (self) => applyManifesto(self.progress),
          })
        );
      }
    }

    // One Thread SVG path + dot
    if (threadSectionRef.current && threadPathRef.current) {
      const path = threadPathRef.current;
      const dot = threadDotRef.current;
      const len = path.getTotalLength();

      const applyThread = (pRaw: number) => {
        const p = Math.max(0, Math.min(1, pRaw));
        path.style.strokeDashoffset = String(1000 * (1 - p));
        if (dot) {
          const pt = path.getPointAtLength(len * p);
          dot.setAttribute("cx", String(pt.x));
          dot.setAttribute("cy", String(pt.y));
        }
      };

      if (reduced()) {
        applyThread(1);
      } else {
        applyThread(0);
        triggers.push(
          ScrollTrigger.create({
            trigger: threadSectionRef.current,
            start: "top 80%",
            end: "bottom 35%",
            scrub: true,
            onUpdate: (self) => applyThread(self.progress),
          })
        );
      }
    }

    return () => triggers.forEach((t) => t.kill());
  }, [loading]);

  useEffect(() => {
    const a = setTimeout(() => setCurtain(true), 850);
    const b = setTimeout(() => setLoading(false), 1400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  /* discrete header state */
  useEffect(() => {
    let wasScrolled = window.scrollY > 12;
    setScrolled(wasScrolled);
    const onScroll = () => {
      const isNow = window.scrollY > 12;
      if (isNow !== wasScrolled) {
        wasScrolled = isNow;
        setScrolled(isNow);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* palette-shifting chapters + adaptive frosted glass nav */
  useEffect(() => {
    if (loading) return;
    const triggers: ScrollTrigger[] = [];
    CHAPTER_PALETTES.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 50%",
          end: "bottom 50%",
          onEnter: () => setChapterTheme(chapter),
          onEnterBack: () => setChapterTheme(chapter),
        })
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, [loading]);

  /* load saved bag */
  useEffect(() => {
    api("records.list", { collection: "bag_items" })
      .then((data) => {
        const recs = (data?.records ?? []) as { id: string; value: { productId: string; size: string; qty: number } }[];
        setBag(recs.filter((r) => PRODUCTS.some((p) => p.id === r.value?.productId) && SIZES.includes(r.value?.size))
          .map((r) => ({ key: r.id, recordId: r.id, productId: r.value.productId, size: r.value.size, qty: Math.max(1, r.value.qty || 1) })));
      })
      .catch(() => {});
  }, []);

  /* overlays: escape key + body scroll lock */
  const anyOverlay = menu || product || bagOpen || mapOpen;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setMenu(false); setProduct(null); setBagOpen(false); setMapOpen(false); }
      if ((e.key === "g" || e.key === "G") && !/INPUT|TEXTAREA/.test((e.target as HTMLElement)?.tagName || "")) setMapOpen((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = anyOverlay ? "hidden" : "";
    if (anyOverlay) closeRef.current?.focus();
    else lastFocus.current?.focus?.();
  }, [anyOverlay, product, bagOpen, menu, mapOpen]);

  const openProduct = (p: Product) => {
    if (p.id === "tee")      { window.location.href = "/tee/index.html";      return; }
    if (p.id === "cargo")    { window.location.href = "/cargo/index.html";    return; }
    if (p.id === "jacket")   { window.location.href = "/jacket/index.html";   return; }
    if (p.id === "hoodie")   { window.location.href = "/hoodie/index.html";   return; }
    if (p.id === "crewneck") { window.location.href = "/crewneck/index.html"; return; }
    lastFocus.current = document.activeElement as HTMLElement; setSize(null); setProduct(p);
  };
  const openBag = () => { lastFocus.current = document.activeElement as HTMLElement; setCheckout(false); setBagOpen(true); };

  const bagCount = bag.reduce((s, i) => s + i.qty, 0);
  const subtotal = bag.reduce((s, i) => s + (PRODUCTS.find((p) => p.id === i.productId)?.price ?? 0) * i.qty, 0);

  async function addToBag() {
    if (!product || !size) return;
    // One of each — if this product+size is already in the bag, do nothing
    const existing = bag.find((i) => i.productId === product.id && i.size === size);
    if (existing) {
      setProduct(null);
      setTimeout(openBag, 60);
      return;
    }
    const item: BagItem = { key: `local-${Date.now()}`, productId: product.id, size, qty: 1 };
    setBag((b) => [...b, item]);
    try {
      const rec = await api("records.create", { collection: "bag_items", value: { productId: item.productId, size: item.size, qty: 1 }, idempotency_key: item.key });
      if (rec?.id) setBag((b) => b.map((i) => (i.key === item.key ? { ...i, key: rec.id, recordId: rec.id } : i)));
    } catch {}
    setProduct(null);
    setTimeout(openBag, 60);
  }

  // qty controls removed — one of each, so only remove is needed
  function changeQty(_item: BagItem, _delta: number) { /* no-op: one unit per piece */ }
  function removeItem(item: BagItem) {
    setBag((b) => b.filter((i) => i.key !== item.key));
    if (item.recordId) api("records.delete", { collection: "bag_items", id: item.recordId }).catch(() => {});
  }

  // true if this product (any size) is already spoken for in the bag
  const inBag = (productId: string) => bag.some((i) => i.productId === productId);

  const shopProducts = PRODUCTS.filter((p) => !(hideTrousers && p.trousers))
    .slice()
    .sort((a, b) => (sortAsc === null ? 0 : sortAsc ? a.price - b.price : b.price - a.price));
  const flip = (fn: () => void) => { fn(); setFlipKey((k) => k + 1); };

  const manifestoWords = "What remains when everything unnecessary is removed?".split(" ");

  return (
    <div data-safe-area-inset-root="true"
      data-tone={chapterTheme.dark ? "dark" : "light"}
      className="grain chapter-canvas min-h-screen"
      style={{
        boxSizing: "border-box",
        paddingTop: "var(--safe-area-inset-top)",
        ["--chapter-fg" as string]: chapterTheme.fg,
      }}>
      <div
        aria-hidden="true"
        className="chapter-backdrop"
        style={{ ["--chapter-bg" as string]: chapterTheme.bg }}
      />

      {/* preloader */}
      {loading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--ink)] text-[var(--paper)] transition-transform duration-500 ease-in"
          style={{ transform: curtain ? "translateY(-100%)" : "none" }} aria-hidden>
<div className="font-display text-[30vw] font-bold leading-none tracking-tighter sm:text-[14rem]">001</div>
    <svg width="360" height="36" viewBox="0 0 360 36" fill="none">
      <path className="preloader-thread" d="M4 18 C 90 2, 180 34, 270 14 S 356 12, 356 18" stroke="var(--blue)" strokeWidth="5" strokeLinecap="round" />
    </svg>
    <Hand className="mt-4 text-4xl !text-[var(--paper)]" rotate={-3}>threading…</Hand>
        </div>
      )}

      {/* ── NAV ── frosted glass bar, fixed through the page */}
      <header className={`nav-bar${scrolled ? " is-scrolled" : ""}${chapterTheme.dark ? " is-dark" : ""}`}>
        <div className="nav-inner">
          <button type="button" onClick={() => { lastFocus.current = document.activeElement as HTMLElement; setMenu(true); }}
            className="nav-menu" aria-label="Open menu">
            <span className="nav-menu-icon" aria-hidden="true"><i /><i /><i /></span>
            <span>Menu</span>
          </button>
          <a href="#top" className="nav-wordmark" aria-label="NO/SAINT home">NO/SAINT</a>
          <div className="nav-actions">
            <a href="#collection" className="nav-pill nav-collection">Collection 001</a>
            <button type="button" onClick={openBag} className="nav-pill nav-pill-bag">
              Bag ({bagCount})
            </button>
          </div>
        </div>
      </header>
      <main id="top" className="relative">
        <PageThreadSpine ready={!loading} />

        {/* ── HERO ── approved campaign artboard integrated into the existing page */}
        <section id="hero" ref={heroRef} className="hero-scroll relative z-[6]" aria-label="NO/SAINT Collection 001">
          <div className="hero-sticky"><div className="artboard">
            <div className="campaign-art-host" dangerouslySetInnerHTML={{ __html: heroArtworkMarkup }} />
            <h1 className="sr-only">NO/SAINT</h1>
            <div className="hero-caption"><p>Collection 001</p><p>A study in restraint</p><span /></div>
            <a className="explore" href="#anatomy"><span>Explore the five</span><span className="arrow" aria-hidden="true">→</span></a>
            <div className="hero-signature"><p>Est. 2024</p><p>London, UK</p><span aria-hidden="true">✳</span></div>
          </div></div>
        </section>

        {/* ── MANIFESTO ── */}
        <section id="manifesto" ref={manifestoRef} className="relative mx-auto max-w-[1600px] px-4 py-16 sm:px-8 sm:py-24">
          <Hand className="mb-4 text-3xl" rotate={-3}>start here ↓</Hand>
          <h2 className="font-display max-w-5xl text-[11vw] font-semibold sm:text-7xl lg:text-8xl">
            {manifestoWords.map((w, i) => {
              if (w === "unnecessary") {
                return (
                  <span key={i} ref={(el) => { manifestoWordRefs.current[i] = el; }}
                    className="relative inline-block px-2 transition-opacity duration-200" style={{ opacity: 0.14 }}>
                    {w}
                    <svg className="pointer-events-none absolute -inset-x-2 -inset-y-3 h-[calc(100%+24px)] w-[calc(100%+16px)]" viewBox="0 0 300 110" preserveAspectRatio="none" fill="none" aria-hidden>
                      <path ref={manifestoCircleRef} d="M150 8 C 240 2, 296 22, 292 52 C 288 86, 210 106, 128 104 C 52 102, 6 84, 10 50 C 14 18, 90 6, 190 10"
                        stroke="var(--blue)" strokeWidth="4" strokeLinecap="round"
                        strokeDasharray="900" strokeDashoffset="900" />
                    </svg>
                  </span>
                );
              }
              return <span key={i} ref={(el) => { manifestoWordRefs.current[i] = el; }}
                className="transition-opacity duration-200" style={{ opacity: 0.14 }}>{w} </span>;
            })}
          </h2>
          <div className="mt-14 grid items-start gap-10 md:grid-cols-12">
            <div ref={manifestoClipRef} className="relative overflow-hidden md:col-span-7" style={{ clipPath: "inset(18% 0 0 0)" }}>
              <img ref={manifestoImgRef} src={stillImg} alt="Collection 001 still life — folded pieces in bone, sand and black"
                className="aspect-[4/3] w-full object-cover shadow-[10px_10px_0_var(--sand)]"
                style={{ transform: "translate3d(0, 16px, 0) scale(1.1)", willChange: "transform" }}
                loading="lazy" decoding="async" />
              <Sticker className="absolute left-4 top-4" rotate={-6}>The still life</Sticker>
            </div>
            <div className="md:col-span-5 md:pt-10">
              <p className="max-w-md text-lg leading-relaxed text-[var(--muted)]">
                Five pieces, each one asked the same question until only the necessary answer was left.
                A shoulder. A zip. A pocket where the hand falls. If it did not earn its place, it was removed.
              </p>
              <Hand className="mt-6 block text-3xl" rotate={-4}>removed: logos, noise, the sixth piece</Hand>
              <svg width="120" height="50" viewBox="0 0 120 50" fill="none" className="mt-2" aria-hidden>
                <path d="M6 6 C 40 34, 80 40, 108 34 M108 34 l-14 -3 M108 34 l-6 12" stroke="var(--blue)" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </section>

        {/* ── THE FIVE — showcase grid ── */}
        <section id="showcase" className="showcase-section">
          <div className="mx-auto max-w-[1600px] px-6 py-10 sm:px-10">
            {/* header */}
            <div className="showcase-header mb-8">
              <div className="showcase-title-block">
                <span className="showcase-collection-label">COLLECTION 001</span>
                <div className="showcase-title-row">
                  <span className="font-display showcase-title font-semibold">The five.</span>
                  <Hand className="showcase-annotation" rotate={-4}>five pieces, that's<br/>the whole shop</Hand>
                </div>
              </div>
            </div>
            {/* grid */}
            <div className="grid grid-cols-2 gap-px border border-[var(--line)] bg-[var(--line)] sm:grid-cols-3 lg:grid-cols-5">
              {PRODUCTS.map((p, i) => (
                <article key={p.id} className="flex flex-col bg-[var(--paper)]">
                  <div className={`showcase-img-wrap ${inBag(p.id) ? "is-spoken" : ""}`}>
                    <img src={p.look} alt={`${p.name} in ${p.colour}`} className="showcase-img" loading="lazy" decoding="async" />
                    {inBag(p.id) && <span className="font-hand showcase-spoken">spoken for</span>}
                    <div className="showcase-edition"><span>{i + 1} of 5</span></div>
                  </div>
                  <div className="flex flex-col gap-0 p-3 flex-1">
                    <div className="showcase-details">
                      <div className="showcase-num">{p.num}</div>
                      <div className="showcase-meta">
                        <h3 className="font-display">{p.name}</h3>
                        <p className="showcase-sub">{p.colour} · {p.fit}</p>
                      </div>
                      <div className="showcase-price font-display">{rand(p.price)}</div>
                    </div>
                    {inBag(p.id) ? (
                      <button onClick={openBag} className="showcase-cta showcase-cta--taken mt-auto">In bag</button>
                    ) : (
                      <button onClick={() => openProduct(p)} className="showcase-cta mt-auto">View</button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── THE FIVE — single dark spread combining Look + Detail + Anatomy ── */}
        <GarmentLoupe
          products={PRODUCTS}
          ready={!loading}
          inBagIds={new Set(bag.map((i) => i.productId))}
          onOpenProduct={(p) => openProduct(p)}
          onOpenBag={openBag}
        />

        {/* ── ONE THREAD ── */}
        <section id="one-thread" ref={threadSectionRef} className="relative overflow-hidden bg-[#12110e] text-[var(--paper)]">
          <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-8 sm:py-20">
            <h2 className="font-display text-[13vw] font-semibold sm:text-7xl lg:text-8xl">One thread.</h2>
            <div className="mt-5 grid gap-8 md:grid-cols-2">
              <p className="max-w-lg text-base leading-relaxed text-[var(--sand)] sm:text-lg">
                The same thread runs through all five pieces — bone into onyx, sand into black.
                It is not a logo and it does not announce itself. Follow it from the first neckline
                to the final collar and the collection reads as one sentence.
              </p>
              <div>
                <Hand className="text-3xl !text-[var(--sand)]" rotate={-3}>follow the blue dot</Hand>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--sand)] sm:text-base">
                  Restraint is not emptiness. It is the discipline of stopping one stitch before decoration begins.
                </p>
              </div>
            </div>
            <svg viewBox="0 0 1000 220" className="mt-8 w-full" fill="none" aria-hidden>
              <path d="M20 110 C 160 15, 300 205, 460 110 S 760 15, 980 110" stroke="#3a372e" strokeWidth="2" strokeDasharray="4 8" />
              <path ref={threadPathRef} d="M20 110 C 160 15, 300 205, 460 110 S 760 15, 980 110"
                stroke="var(--blue)" strokeWidth="4" strokeLinecap="round"
                pathLength={1000} strokeDasharray="1000" strokeDashoffset="1000" />
              <circle ref={threadDotRef} cx="20" cy="110" r="10" fill="var(--blue)" stroke="var(--paper)" strokeWidth="3" />
              {PRODUCTS.map((p, i) => (
                <text key={p.id} x={70 + i * 215} y={i % 2 ? 210 : 24} fill="var(--sand)" fontSize="19" fontWeight="600">{p.num}</text>
              ))}
            </svg>
          </div>
        </section>

        {/* ── PRINCIPLES — compact 3-column architectural row (no repeated photos, no 300vh stack) ── */}
        <section id="principles" className="mx-auto max-w-[1600px] px-4 py-14 sm:px-8 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-semibold sm:text-6xl">Three principles.</h2>
            <Hand className="text-2xl sm:text-3xl" rotate={-3}>nothing matches, everything belongs</Hand>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { n: "01", t: "Restraint",  bg: "var(--paper)", fg: "var(--ink)", copy: "Remove until it breaks, then put one thing back. The tee keeps its shoulder; the jacket keeps its clean front.", note: "less, but exact" },
              { n: "02", t: "Proportion", bg: "var(--sand)",  fg: "var(--ink)", copy: "A wider leg, a boxier body, a generous shoulder. The collection speaks in silhouette first — detail only whispers.", note: "silhouette first" },
              { n: "03", t: "One thread", bg: "var(--blue)",  fg: "#fff",       copy: "Buy one and it stands alone; wear two and the sentence continues. Five pieces, one line running through them.", note: "one collection" },
            ].map((c, i) => (
              <article key={c.n}
                className="reveal-up flex flex-col justify-between border border-[var(--ink)] p-6 shadow-[6px_6px_0_var(--ink)] sm:p-8"
                style={{ background: c.bg, color: c.fg, transitionDelay: `${i * 0.06}s` }}>
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-lg font-semibold">{c.n}</span>
                    <Hand className={`text-xl ${i === 2 ? "!text-white" : ""}`} rotate={-3}>{c.note}</Hand>
                  </div>
                  <h3 className="font-display mt-5 text-4xl font-semibold uppercase leading-none sm:text-5xl">{c.t}</h3>
                  <p className="mt-4 text-sm leading-relaxed sm:text-base">{c.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── COLLECTION / SHOP ── */}
        <section id="collection" className="mx-auto max-w-[1600px] px-4 pb-16 sm:px-8 sm:pb-24">
          <div className="flex flex-wrap items-end gap-4">
            <h2 className="reveal-up font-display text-4xl font-semibold sm:text-6xl" style={{ transitionDelay: "0ms" }}>The collection.</h2>
            <Hand className="reveal-up pb-1 text-2xl sm:text-3xl" rotate={-3}>five pieces, that&apos;s the whole shop</Hand>
          </div>
          <div className="mt-8 flex flex-wrap gap-3" role="group" aria-label="Shop controls">
            <button style={{ transitionDelay: "120ms" }} aria-pressed={sortAsc !== null} onClick={() => flip(() => setSortAsc((v) => (v === null ? true : v ? false : null)))}
              className={`reveal-up rounded-full border border-[var(--ink)] px-4 py-2 text-sm font-semibold ${sortAsc !== null ? "bg-[var(--blue)] text-white shadow-[3px_3px_0_var(--ink)]" : "bg-transparent hover:bg-[var(--sand2)]"}`}>
              Sort by price{sortAsc === null ? "" : sortAsc ? " ↑ low to high" : " ↓ high to low"}
            </button>
            <button style={{ transitionDelay: "180ms" }} aria-pressed={hideTrousers} onClick={() => flip(() => setHideTrousers((v) => !v))}
              className={`reveal-up rounded-full border border-[var(--ink)] px-4 py-2 text-sm font-semibold ${hideTrousers ? "bg-[var(--blue)] text-white shadow-[3px_3px_0_var(--ink)]" : "bg-transparent hover:bg-[var(--sand2)]"}`}>
              {hideTrousers ? "Show trousers" : "Hide trousers"}
            </button>
            <button style={{ transitionDelay: "240ms" }} aria-pressed={listMode} onClick={() => flip(() => setListMode((v) => !v))}
              className={`reveal-up rounded-full border border-[var(--ink)] px-4 py-2 text-sm font-semibold ${listMode ? "bg-[var(--blue)] text-white shadow-[3px_3px_0_var(--ink)]" : "bg-transparent hover:bg-[var(--sand2)]"}`}>
              {listMode ? "Grid view" : "Index view"}
            </button>
            <a href="/man-purse/index.html" style={{ transitionDelay: "300ms" }}
              className="reveal-up inline-flex items-center gap-1.5 rounded-full border border-[var(--ink)] bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-[var(--paper)] transition hover:bg-[var(--blue)]">
              Star Clutch <Icon name="arrow-up-right" size={14} />
            </a>
          </div>
          <div key={flipKey} className={listMode ? "mt-8 flex flex-col gap-3" : "mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3"}>
            {shopProducts.map((p, i) => (
              <article key={p.id} className={`flip-in group cursor-pointer bg-[var(--sand2)] p-3 sm:p-4 ${listMode ? "flex items-center gap-4 sm:gap-5" : ""}`}
                style={{ animationDelay: `${i * 0.06}s` }} onClick={() => inBag(p.id) ? openBag() : openProduct(p)}>
                <div className={`relative overflow-hidden ${listMode ? "w-20 shrink-0 sm:w-32" : ""}`}>
                  <img src={p.look} alt={`${p.name} in ${p.colour}`}
                    className={`aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105 ${inBag(p.id) ? "grayscale opacity-50" : ""}`}
                    loading="lazy" decoding="async" />
                  <Sticker className="absolute left-1.5 top-1.5 !px-2 !py-0.5 !text-[10px]" rotate={-6}>{p.num}</Sticker>
                  {inBag(p.id) && (
                    <span className="font-hand absolute inset-0 flex items-center justify-center text-xl text-[var(--ink)] sm:text-[1.6rem]"
                      style={{ transform: "rotate(-6deg)", textShadow: "0 0 20px var(--paper)" }}>spoken for</span>
                  )}
                </div>
                <div className={listMode ? "min-w-0 flex-1" : "pt-3 sm:pt-4"}>
                  <div className="flex flex-wrap items-baseline justify-between gap-1 sm:gap-2">
                    <h3 className="font-display text-base font-semibold uppercase sm:text-2xl [overflow-wrap:anywhere]">{p.name}</h3>
                    <span className={`font-display text-sm font-semibold sm:text-xl ${inBag(p.id) ? "line-through text-[var(--muted)]" : ""}`}>{rand(p.price)}</span>
                  </div>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] sm:mt-1 sm:text-sm sm:tracking-[0.14em]">{p.colour} · {p.fit}</p>
                  {inBag(p.id) ? (
                    <span className="font-hand mt-2 block text-lg sm:mt-3 sm:text-2xl" style={{ display: "inline-block", transform: "rotate(-2deg)", color: "var(--muted)" }}>in your bag ↗</span>
                  ) : (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--blue)] sm:mt-3 sm:text-sm">
                      View <Icon name="arrow-up-right" size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
          {hideTrousers && <Hand className="mt-6 block text-3xl" rotate={-3}>the cargo is resting. bring it back ↑</Hand>}
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer id="footer" className="overflow-hidden border-t border-[var(--line)] bg-[var(--sand2)]">
        <div className="mx-auto max-w-[1600px] px-4 pt-16 sm:px-8">
          <div className="flex flex-wrap gap-x-10 gap-y-3 text-sm font-semibold uppercase tracking-[0.16em]">
            <a className="hover:text-[var(--blue)]" href="#anatomy">The five</a>
            <a className="hover:text-[var(--blue)]" href="#collection">Collection</a>
            <a className="hover:text-[var(--blue)]" href="/jacket/index.html">Jacket</a>
            <a className="hover:text-[var(--blue)]" href="/man-purse/index.html">Star Clutch</a>
            <a className="hover:text-[var(--blue)]" href="/tee/index.html">Archive Tee</a>
            <button className="uppercase tracking-[0.16em] hover:text-[var(--blue)]" onClick={openBag}>Bag ({bagCount})</button>
          </div>
          <div className="font-display mt-8 select-none whitespace-nowrap text-center font-semibold uppercase leading-[0.85]"
            style={{ fontSize: "clamp(3rem, 17.5vw, 19rem)" }} aria-label="NO/SAINT">
            {"NO/SAINT".split("").map((c, i) => (
              <span key={i} className="footer-char reveal-up" style={{ transitionDelay: `${i * 0.06}s` }} aria-hidden>{c}</span>
            ))}
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4 pb-10 pt-4">
            <p className="max-w-xl text-xs leading-relaxed text-[var(--muted)]">
              NO/SAINT Collection 001 is a design prototype. Campaign imagery is AI-generated,
              prices are illustrative, and the bag is a demonstration — not a live checkout. No payment is processed.
            </p>
            <Hand className="text-3xl" rotate={-4}>five pieces only</Hand>
          </div>
        </div>
      </footer>

      {/* motion map button */}
      <button onClick={() => { lastFocus.current = document.activeElement as HTMLElement; setMapOpen(true); }}
        className="fixed bottom-[max(1rem,var(--safe-area-inset-bottom))] right-4 z-30 rounded-full bg-[var(--blue)] px-3 py-2 text-xs font-semibold text-white shadow-[3px_3px_0_var(--ink)] transition hover:-rotate-2 sm:bottom-5 sm:right-5 sm:px-4 sm:py-2.5 sm:text-sm"
        style={{ transform: "rotate(-3deg)" }}>
        Motion map <span className="opacity-70">(G)</span>
      </button>

      {/* MENU overlay */}
      {menu && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--blue)] text-white pt-[max(1rem,var(--safe-area-inset-top))] pb-8">
          <div className="menu-in mx-auto flex min-h-full max-w-[1600px] flex-col px-4 sm:px-8">
            <div className="flex items-center justify-between py-3">
              <span className="font-display text-2xl font-semibold">NO/SAINT</span>
              <button ref={closeRef} onClick={() => setMenu(false)} aria-label="Close menu"
                className="rounded-full border border-white px-4 py-1.5 font-semibold hover:bg-white hover:text-[var(--blue)]">Close</button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-1 py-10">
              {[["The five", "#anatomy"], ["Jacket", "/jacket/index.html"], ["Star Clutch", "/man-purse/index.html"], ["Collection", "#collection"]].map(([label, href], i) => (
                <a key={href} href={href} onClick={() => setMenu(false)}
                  className="font-display fade-up w-fit text-[15vw] font-semibold uppercase leading-[0.95] transition hover:translate-x-3 hover:text-[var(--sand)] sm:text-8xl"
                  style={{ animationDelay: `${0.12 + i * 0.09}s` }}>{label}</a>
              ))}
              <button onClick={() => { setMenu(false); setTimeout(openBag, 60); }}
                className="font-display fade-up w-fit text-left text-[15vw] font-semibold uppercase leading-[0.95] transition hover:translate-x-3 hover:text-[var(--sand)] sm:text-8xl"
                style={{ animationDelay: "0.39s" }}>Bag ({bagCount})</button>
              <Hand className="fade-up mt-8 text-4xl !text-white" rotate={-4}>five pieces only</Hand>
            </nav>
            <p className="text-sm uppercase tracking-[0.16em] text-white/70">Collection 001 · A study in restraint</p>
          </div>
        </div>
      )}

      {/* PRODUCT drawer */}
      {product && (
        <div className="fixed inset-0 z-50 overflow-y-auto pt-[max(0rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label={product.name}>
          <div className="fixed inset-0 bg-[var(--ink)]/60" onClick={() => setProduct(null)} />
          <div className="relative flex min-h-full items-stretch justify-end">
            <div className="drawer-in relative w-full max-w-[520px] bg-[var(--paper)] p-5 pb-10 shadow-[-8px_0_0_var(--blue)] sm:p-8">
              <button ref={closeRef} onClick={() => setProduct(null)} aria-label="Close product"
                className="absolute right-5 top-5 z-10 rounded-full bg-[var(--ink)] p-2 text-[var(--paper)] hover:bg-[var(--blue)]"><Icon name="x" size={18} /></button>
              <div className="relative">
                <img src={product.look} alt={`${product.name} in ${product.colour}`}
                  className="aspect-[3/4] w-full object-cover" loading="lazy" decoding="async" />
                <Sticker className="absolute -left-1 top-4" rotate={-6}>{product.num} / 05</Sticker>
                <img src={product.detailImg} alt={`${product.name} detail — ${product.detail}`}
                  className="absolute -bottom-6 right-3 w-28 rotate-3 border-4 border-[var(--paper)] object-cover shadow-[5px_5px_0_var(--ink)]"
                  style={{ aspectRatio: "3/4" }} loading="lazy" decoding="async" />
              </div>
              <Hand className="mt-9 block text-3xl" rotate={-3}>{product.lead}</Hand>
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-4xl font-semibold uppercase [overflow-wrap:anywhere]">{product.name}</h2>
                <span className="font-display text-2xl font-semibold">{rand(product.price)}</span>
              </div>
              <p className="mt-2 text-sm uppercase tracking-[0.14em] text-[var(--muted)]">{product.colour} · {product.fit} · Unisex</p>
              <p className="mt-4 leading-relaxed text-[var(--muted)]">{product.story}</p>
              <p className="mt-3 text-sm"><span className="font-semibold">Up close:</span> {product.detail}</p>
              <div className="mt-7">
                <p className="text-sm font-semibold uppercase tracking-[0.14em]">Size {size ? `— ${size}` : ""}</p>
                <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose a size">
                  {SIZES.map((s) => (
                    <button key={s} aria-pressed={size === s} onClick={() => setSize(s)}
                      className={`min-w-12 rounded-full border border-[var(--ink)] px-4 py-2.5 font-semibold transition ${size === s ? "bg-[var(--blue)] text-white shadow-[3px_3px_0_var(--ink)]" : "hover:bg-[var(--sand2)]"}`}>
                      {s}
                    </button>
                  ))}
                </div>
                {!size && <Hand className="mt-3 block text-2xl" rotate={-2}>pick a size first ↑</Hand>}
              </div>
              {inBag(product.id) ? (
                <>
                  <button onClick={() => { setProduct(null); setTimeout(openBag, 60); }}
                    className="mt-7 w-full rounded-full border border-[var(--ink)] py-4 text-lg font-semibold text-[var(--ink)] transition hover:bg-[var(--sand2)]">
                    Already in your bag — view bag
                  </button>
                  <Hand className="mt-3 block text-center text-2xl" rotate={-2}>spoken for ✓</Hand>
                </>
              ) : (
                <button disabled={!size} onClick={addToBag}
                  className="mt-7 w-full rounded-full bg-[var(--ink)] py-4 text-lg font-semibold text-[var(--paper)] transition enabled:hover:bg-[var(--blue)] disabled:cursor-not-allowed disabled:opacity-35">
                  Add to bag{size ? ` — ${product.name}, ${size}` : ""}
                </button>
              )}
              <p className="mt-3 text-center text-xs text-[var(--muted)]">One made. One available. — Design prototype, no payment processed.</p>
            </div>
          </div>
        </div>
      )}

      {/* BAG drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto pt-[max(0rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Bag">
          <div className="fixed inset-0 bg-[var(--ink)]/60" onClick={() => setBagOpen(false)} />
          <div className="relative flex min-h-full items-stretch justify-end">
            <div className="drawer-in relative flex w-full max-w-[520px] flex-col bg-[var(--paper)] p-5 pb-10 shadow-[-8px_0_0_var(--blue)] sm:p-8">
              <button ref={closeRef} onClick={() => setBagOpen(false)} aria-label="Close bag"
                className="absolute right-5 top-5 z-10 rounded-full bg-[var(--ink)] p-2 text-[var(--paper)] hover:bg-[var(--blue)]"><Icon name="x" size={18} /></button>
              <h2 className="font-display text-4xl font-semibold uppercase">Bag ({bagCount})</h2>
              <Hand className="mt-1 block text-3xl" rotate={-3}>{bagCount ? "good restraint" : "nothing yet — very on brand"}</Hand>
              {checkout ? (
                <div className="fade-up mt-10 border border-[var(--ink)] bg-[var(--sand2)] p-6 shadow-[6px_6px_0_var(--blue)]">
                  <Sticker rotate={-4}>Demo checkout</Sticker>
                  <h3 className="font-display mt-4 text-3xl font-semibold">The store is not live yet.</h3>
                  <p className="mt-3 leading-relaxed text-[var(--muted)]">
                    This is a design prototype, so no payment was processed and nothing was ordered.
                    Your bag of {bagCount} {bagCount === 1 ? "piece" : "pieces"} ({rand(subtotal)}) stays here as a demonstration.
                  </p>
                  <button onClick={() => setCheckout(false)} className="mt-6 rounded-full bg-[var(--ink)] px-5 py-2.5 font-semibold text-[var(--paper)] hover:bg-[var(--blue)]">Back to bag</button>
                  <button onClick={() => setBagOpen(false)} className="ml-3 font-semibold text-[var(--blue)] underline">Keep looking</button>
                </div>
              ) : bag.length === 0 ? (
                <div className="mt-12">
                  <p className="text-lg text-[var(--muted)]">Your bag is empty.</p>
                  <button onClick={() => setBagOpen(false)} className="mt-5 rounded-full bg-[var(--blue)] px-5 py-2.5 font-semibold text-white shadow-[4px_4px_0_var(--ink)]">See the five pieces</button>
                </div>
              ) : (
                <>
                  <ul className="mt-8 flex-1 divide-y divide-[var(--line)] border-y border-[var(--line)]">
                    {bag.map((item) => {
                      const p = PRODUCTS.find((x) => x.id === item.productId)!;
                      return (
                        <li key={item.key} className="flex gap-4 py-4">
                          <img src={p.look} alt={`${p.name} in ${p.colour}`}
                            className="h-24 w-[72px] shrink-0 object-cover" loading="lazy" decoding="async" />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-display text-lg font-semibold uppercase [overflow-wrap:anywhere]">{p.name}</span>
                              <span className="font-semibold">{rand(p.price)}</span>
                            </div>
                            <p className="text-sm text-[var(--muted)]">{p.colour} · Size {item.size} · {rand(p.price)}</p>
                            <div className="mt-3 flex items-center gap-3">
                              <button onClick={() => removeItem(item)} className="rounded-full border border-[var(--ink)] px-4 py-2 text-sm font-semibold hover:border-[var(--blue)] hover:text-[var(--blue)]">Remove</button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-6 flex items-baseline justify-between">
                    <span className="text-sm font-semibold uppercase tracking-[0.14em]">Subtotal</span>
                    <span className="font-display text-3xl font-semibold">{rand(subtotal)}</span>
                  </div>
                  <button onClick={() => setCheckout(true)}
                    className="mt-5 w-full rounded-full bg-[var(--blue)] py-4 text-lg font-semibold text-white shadow-[4px_4px_0_var(--ink)] transition hover:-translate-y-0.5">
                    Checkout
                  </button>
                  <p className="mt-3 text-center text-xs text-[var(--muted)]">Demonstration only — store not live, no payment processed.</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MOTION MAP drawer */}
      {mapOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto pt-[max(0rem,var(--safe-area-inset-top))]" role="dialog" aria-modal="true" aria-label="Motion map">
          <div className="fixed inset-0 bg-[var(--ink)]/60" onClick={() => setMapOpen(false)} />
          <div className="relative flex min-h-full items-end justify-center">
            <div className="drawer-in relative w-full max-w-4xl bg-[var(--ink)] p-5 pb-10 text-[var(--paper)] shadow-[0_-8px_0_var(--blue)] sm:p-8">
              <button ref={closeRef} onClick={() => setMapOpen(false)} aria-label="Close motion map"
                className="absolute right-5 top-5 rounded-full bg-[var(--paper)] p-2 text-[var(--ink)] hover:bg-[var(--blue)] hover:text-white"><Icon name="x" size={18} /></button>
              <h2 className="font-display text-4xl font-semibold uppercase">Motion map</h2>
              <Hand className="mt-1 block text-3xl !text-[var(--sand)]" rotate={-3}>every animation, accounted for — press G</Hand>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--sand)] text-xs uppercase tracking-[0.14em] text-[var(--sand)]">
                      <th className="py-2 pr-4">Animation</th><th className="py-2 pr-4">Trigger</th>
                      <th className="py-2 pr-4">Start / end</th><th className="py-2 pr-4">Pin / scrub</th><th className="py-2">What moves</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOTION_MAP.map((row) => (
                      <tr key={row[0]} className="border-b border-white/10 align-top">
                        <td className="py-2.5 pr-4 font-semibold">{row[0]}</td>
                        <td className="py-2.5 pr-4 text-[var(--sand)]">{row[1]}</td>
                        <td className="py-2.5 pr-4 text-[var(--sand)]">{row[2]}</td>
                        <td className="py-2.5 pr-4"><span className="rounded-full bg-[var(--blue)] px-2 py-0.5 text-xs font-semibold text-white">{row[3]}</span></td>
                        <td className="py-2.5 text-[var(--sand)]">{row[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
