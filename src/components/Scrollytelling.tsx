import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export type ScrollyProduct = {
  id: string;
  num: string;
  name: string;
  colour: string;
  fit: string;
  price: number;
  lead: string;
  detail: string;
  story: string;
  look: string;
  detailImg: string;
  trousers?: boolean;
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const formatZar = (n: number) =>
  "R " + (n >= 1000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, "0")}` : `${n}`);

const SWATCH_HEX: Record<string, string> = {
  tee: "#e8e0d0",
  hoodie: "#262522",
  cargo: "#181715",
  crewneck: "#d5c7b0",
  jacket: "#263329",
};

const ANATOMY_FOCUS: Record<string, { x: number; y: number; callout: string; spec: string }> = {
  tee: { x: 50, y: 26, callout: "High-density collar rib", spec: "300gsm heavy cotton · bound neckline" },
  hoodie: { x: 50, y: 42, callout: "Concealed matte two-way zip", spec: "Brushed heavyweight fleece · dropped shoulder" },
  cargo: { x: 42, y: 54, callout: "Hand-fall gusset pocket", spec: "Structured twill · articulated wide leg" },
  crewneck: { x: 64, y: 58, callout: "Architectural cuff & fold", spec: "Looped-back fleece · boxy crop" },
  jacket: { x: 50, y: 24, callout: "Hidden placket & stand collar", spec: "Dense cotton twill · clean front line" },
};

/* ──────────────────────────────────────────────────────────────────────────
 * 1. Continuous "One Thread" spine — zero React rerenders on scroll
 * ────────────────────────────────────────────────────────────────────────── */
export function PageThreadSpine({ ready }: { ready: boolean }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const guideRef = useRef<SVGPathElement | null>(null);
  const activeRef = useRef<SVGPathElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ready) return;
    const mainEl = document.querySelector("main");
    const svg = svgRef.current;
    const guide = guideRef.current;
    const active = activeRef.current;
    const dot = dotRef.current;
    if (!mainEl || !svg || !guide || !active || !dot) return;

    let totalLen = 0;
    let lastW = 0;
    let lastH = 0;
    let raf = 0;
    let st: ScrollTrigger | null = null;

    const applyProgress = (pRaw: number) => {
      const p = Math.max(0, Math.min(1, pRaw));
      if (!totalLen) return;
      active.style.strokeDashoffset = String(totalLen * (1 - p));
      if (p > 0.02 && p < 0.995) {
        const pt = active.getPointAtLength(totalLen * p);
        dot.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0)`;
        dot.style.opacity = "0.95";
      } else {
        dot.style.opacity = "0";
      }
    };

    const rebuild = () => {
      const w = Math.max(mainEl.clientWidth, 320);
      const h = Math.max(mainEl.scrollHeight, 1200);
      if (Math.abs(w - lastW) < 16 && Math.abs(h - lastH) < 32) return;
      lastW = w;
      lastH = h;

      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const leftX = Math.max(20, w * 0.04);
      const rightX = Math.min(w - 20, w * 0.96);
      const segs = 8;
      const step = h / segs;

      let d = `M ${w * 0.5} ${Math.min(240, h * 0.04)}`;
      for (let i = 1; i <= segs; i++) {
        const yEnd = step * i;
        const yMid = step * (i - 0.5);
        const targetX = i % 2 === 1 ? rightX : leftX;
        const prevX = i === 1 ? w * 0.5 : (i - 1) % 2 === 1 ? rightX : leftX;
        const cp1X = prevX + (i % 2 === 1 ? 36 : -36);
        const cp2X = targetX + (i % 2 === 1 ? -96 : 96);
        d += ` C ${cp1X} ${yMid - step * 0.1}, ${cp2X} ${yMid + step * 0.1}, ${targetX} ${yEnd}`;
      }

      guide.setAttribute("d", d);
      active.setAttribute("d", d);
      totalLen = active.getTotalLength();

      if (prefersReducedMotion()) {
        active.style.strokeDasharray = "none";
        active.style.strokeDashoffset = "0";
        dot.style.opacity = "0";
        return;
      }

      active.style.strokeDasharray = String(totalLen);
      applyProgress(st ? st.progress : 0);
    };

    rebuild();

    if (!prefersReducedMotion()) {
      st = ScrollTrigger.create({
        trigger: mainEl,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => applyProgress(self.progress),
      });
    }

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(rebuild);
    });
    ro.observe(mainEl);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      st?.kill();
    };
  }, [ready]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        fill="none"
        className="page-spine-svg"
      >
        <path
          ref={guideRef}
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="6 14"
          className="page-spine-guide"
        />
        <path
          ref={activeRef}
          stroke="var(--blue)"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="page-spine-active"
        />
      </svg>
      <div ref={dotRef} className="page-spine-dot" />
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 2. Flagship Spread: "The five." — combines Showcase + Up Close + Anatomy
 *    Each look and macro detail image gets ONE dedicated hero stage.
 * ────────────────────────────────────────────────────────────────────────── */
export function GarmentLoupe({
  products,
  ready,
  inBagIds,
  onOpenProduct,
  onOpenBag,
}: {
  products: ScrollyProduct[];
  ready: boolean;
  inBagIds: Set<string>;
  onOpenProduct: (p: ScrollyProduct) => void;
  onOpenBag: () => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const loupeRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const macroRefs = useRef<(HTMLImageElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const lastIdxRef = useRef(0);

  useEffect(() => {
    const count = products.length;

    const apply = (pRaw: number) => {
      const p = Math.max(0, Math.min(1, pRaw));
      const idx = Math.min(count - 1, Math.floor(p * count));
      const localT = Math.min(1, Math.max(0, p * count - idx));

      if (idx !== lastIdxRef.current) {
        lastIdxRef.current = idx;
        setActiveIdx(idx);
      }

      if (loupeRef.current) {
        const s = 0.94 + Math.sin(localT * Math.PI) * 0.14;
        loupeRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${s})`;
      }

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p})`;
      }

      const activeMacro = macroRefs.current[idx];
      if (activeMacro) {
        activeMacro.style.transform = `scale(${1.02 + localT * 0.1})`;
      }
    };

    if (!ready || !sectionRef.current || prefersReducedMotion()) return;

    apply(0);
    const el = sectionRef.current;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => apply(self.progress),
    });

    return () => st.kill();
  }, [ready, products.length]);

  const active = products[activeIdx];
  const isInBag = inBagIds.has(active.id);
  const focus = ANATOMY_FOCUS[active.id] ?? { x: 50, y: 45, callout: active.detail, spec: active.fit };

  const jumpToPiece = (idx: number) => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) {
      lastIdxRef.current = idx;
      setActiveIdx(idx);
      return;
    }
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const travel = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = top + ((idx + 0.45) / products.length) * travel;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="anatomy"
      ref={sectionRef}
      className="anatomy-section relative text-[var(--paper)]"
      aria-label="The five — look and detail spread"
    >
      <div className="anatomy-sticky mx-auto flex max-w-[1600px] flex-col justify-center px-4 sm:px-8">
        {/* Header */}
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2 sm:mb-7">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#d9cfbd]/70 sm:text-[11px]">
              Collection 001 · Look &amp; Detail
            </p>
            <h2 className="font-display mt-0.5 text-3xl font-semibold text-[var(--paper)] sm:mt-1 sm:text-6xl lg:text-7xl">
              The five.
            </h2>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Select garment">
            {products.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                onClick={() => jumpToPiece(idx)}
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition sm:px-3 sm:py-1 sm:text-xs ${
                  idx === activeIdx
                    ? "border-[var(--paper)] bg-[var(--paper)] text-[var(--ink)]"
                    : "border-[#f1ede3]/30 text-[#f1ede3]/70 hover:border-[var(--paper)]"
                }`}
              >
                {p.num}
              </button>
            ))}
          </div>
        </div>

        {/* Spread: side-by-side Look + Macro on mobile (grid-cols-2), 3 columns on desktop */}
        <div className="grid grid-cols-2 items-center gap-3 sm:gap-5 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Look portrait */}
          <div className="relative md:col-span-5">
            <div className="relative mx-auto aspect-[3/4] max-h-[38svh] w-full overflow-hidden border border-[#f1ede3]/20 bg-[#23201b] sm:max-h-[58svh]">
              {products.map((p, idx) => (
                <img
                  key={p.id}
                  src={p.look}
                  alt={`${p.name} look`}
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
                  style={{ opacity: idx === activeIdx ? (inBagIds.has(p.id) ? 0.55 : 1) : 0 }}
                  loading="eager"
                  decoding="async"
                />
              ))}

              <div
                ref={loupeRef}
                className="pointer-events-none absolute h-20 w-20 rounded-full border-2 border-[var(--paper)] bg-[#181610]/15 transition-[left,top] duration-300 ease-out sm:h-32 sm:w-32"
                style={{
                  left: `${focus.x}%`,
                  top: `${focus.y}%`,
                  transform: "translate3d(-50%, -50%, 0)",
                  willChange: "transform",
                }}
              >
                <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--blue)]" />
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#181610]/90 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.12em] text-[var(--paper)] sm:text-[10px]">
                  detail
                </span>
              </div>
            </div>
          </div>

          {/* Macro detail */}
          <div className="relative md:col-span-4">
            <div className="relative mx-auto aspect-[3/4] max-h-[38svh] w-full overflow-hidden border border-[#f1ede3]/25 bg-[#12110e] sm:max-h-[56svh]">
              {products.map((p, idx) => {
                const isCurrent = idx === activeIdx;
                return (
                  <img
                    key={p.id}
                    ref={(el) => { macroRefs.current[idx] = el; }}
                    src={p.detailImg}
                    alt={`${p.name} — ${p.detail}`}
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
                    style={{
                      opacity: isCurrent ? 1 : 0,
                      willChange: "transform, opacity",
                    }}
                    loading="eager"
                    decoding="async"
                  />
                );
              })}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-2.5 sm:p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--sand)] sm:text-[10px]">
                  {active.num} / 05
                </p>
                <p className="mt-0.5 text-[11px] font-semibold leading-tight text-[var(--paper)] sm:text-sm">
                  {focus.callout}
                </p>
              </div>
            </div>
          </div>

          {/* Spec sheet */}
          <div className="col-span-2 md:col-span-3">
            <div className="flex items-center justify-between gap-2 md:block">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full border border-[#f1ede3]/50"
                    style={{ backgroundColor: SWATCH_HEX[active.id] ?? "#d9cfbd" }}
                  />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--sand)] sm:text-[11px]">
                    {active.colour} · {active.fit}
                  </span>
                </div>
                <h3 className="font-display mt-1.5 text-2xl font-semibold uppercase leading-none text-[var(--paper)] sm:mt-3 sm:text-4xl">
                  {active.name}
                </h3>
              </div>
              <p className="font-display text-lg text-[var(--sand)] md:mt-2 md:text-xl">
                {formatZar(active.price)}
              </p>
            </div>

            <p className="mt-2 border-l-2 border-[var(--blue)] pl-2.5 text-[10px] uppercase tracking-[0.12em] text-[#f1ede3]/85 sm:mt-4 sm:pl-3 sm:text-xs">
              {focus.spec}
            </p>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#d9cfbd]/85 sm:mt-4 sm:line-clamp-none sm:text-sm">
              {active.story}
            </p>

            {/* Overall 01 → 05 scroll track */}
            <div className="mt-3 h-[2px] w-full overflow-hidden bg-[#f1ede3]/20 sm:mt-6">
              <div
                ref={barRef}
                className="h-full origin-left bg-[var(--blue)]"
                style={{ transform: "scaleX(0)", willChange: "transform" }}
              />
            </div>

            {isInBag ? (
              <button
                type="button"
                onClick={onOpenBag}
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--paper)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink)] transition hover:bg-[var(--sand)] sm:mt-5 sm:px-5 sm:py-2 sm:text-xs"
              >
                In bag →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onOpenProduct(active)}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#f1ede3]/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--paper)] transition hover:bg-[var(--paper)] hover:text-[var(--ink)] sm:mt-5 sm:px-5 sm:py-2 sm:text-xs"
              >
                View piece →
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
