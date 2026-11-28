"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Phone,
  Search,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Bath,
  Ruler,
  X,
  Menu,
  MessageCircle,
  SlidersHorizontal,
} from "lucide-react";
import { dict, type Dict } from "@/lib/i18n";
import {
  listings,
  locations,
  locImg,
  PHONES,
  WA,
  HERO,
  POOL,
  type L,
} from "@/data/site";
import { Img, Reveal, Count, useLead } from "./ui";
import Image from "next/image";
import logo from "../../logo-mark.png";
const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;
const eur = (n: number) => new Intl.NumberFormat("de-DE").format(n) + " €";
const ctl =
  "w-full rounded-full border border-char/15 bg-white/80 px-4 py-3 text-sm text-char outline-none transition focus-visible:ring-2 ring-gold";
const lbl = "text-[11px] uppercase tracking-[.16em] text-gold";

function Form({ t, dark, note }: { t: Dict; dark?: boolean; note?: string }) {
  const { st, submit } = useLead();
  return (
    <form onSubmit={submit} noValidate className="grid gap-3">
      {note && <input type="hidden" name="ref" value={note} />}
      <input
        name="name"
        aria-label={t.name}
        placeholder={t.name}
        className={ctl}
        autoComplete="name"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <input
          name="phone"
          type="tel"
          aria-label={t.phone}
          placeholder={t.phone}
          className={ctl}
          autoComplete="tel"
        />
        <input
          name="email"
          type="email"
          aria-label={t.email}
          placeholder={t.email}
          className={ctl}
          autoComplete="email"
        />
      </div>
      <select name="intent" aria-label={t.intent} className={ctl}>
        <option value="buy">
          {t.intent}: {t.buy}
        </option>
        <option value="rent">
          {t.intent}: {t.rent}
        </option>
        <option value="sell">
          {t.intent}: {t.sell}
        </option>
      </select>
      <textarea
        name="message"
        rows={3}
        aria-label={t.msg}
        placeholder={t.msg}
        className={`${ctl} rounded-3xl`}
      />
      <button
        disabled={st === "busy"}
        className="rounded-full bg-gold px-6 py-3 font-medium text-char transition hover:bg-ivory"
      >
        {st === "busy" ? t.sending : t.submit}
      </button>
      <p
        role="status"
        className={`text-sm ${dark ? "text-ivory/80" : "text-char/70"}`}
      >
        {st === "ok"
          ? t.ok
          : st === "demo"
            ? t.demoMode
            : st === "err"
              ? t.err
              : ""}
      </p>
    </form>
  );
}

function Compare({ t }: { t: Dict }) {
  const [p, setP] = useState(50);
  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden rounded-[2rem]">
      <Img
        id={POOL[7]}
        alt={t.ba2}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}
      >
        <Img id={POOL[1]} alt={t.ba1} className="h-full w-full object-cover" />
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-white"
        style={{ left: `${p}%` }}
      >
        <span className="glass absolute top-1/2 -ml-5 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-white">
          <ArrowLeft size={12} />
          <ArrowRight size={12} />
        </span>
      </div>
      <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-xs text-white">
        {t.ba1}
      </span>
      <span className="glass absolute right-4 top-4 rounded-full px-3 py-1 text-xs text-white">
        {t.ba2}
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={p}
        onChange={(e) => setP(+e.target.value)}
        aria-label={t.drag}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

export default function Home({ locale }: { locale: "sq" | "en" }) {
  const t = dict[locale];
  const other = locale === "sq" ? "en" : "sq";
  const [sc, setSc] = useState(false);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<L | null>(null);
  const [gi, setGi] = useState(0);
  const init = {
    mode: "buy",
    type: "",
    loc: "",
    min: "",
    max: "",
    beds: "",
    baths: "",
    size: "",
  };
  const [f, setF] = useState(init);
  const [ap, setAp] = useState(init);
  const [adv, setAdv] = useState(false);
  const { scrollY } = useScroll();
  const gy = useTransform(scrollY, [0, 700], [0, 160]);
  const iy = useTransform(scrollY, [0, 700], [0, 80]);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = () => setSc(window.scrollY > 40);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const res = useMemo(
    () =>
      listings.filter(
        (l) =>
          l.mode === ap.mode &&
          (!ap.type || l.type === ap.type) &&
          (!ap.loc || l.loc === ap.loc) &&
          (!ap.min || l.price >= +ap.min) &&
          (!ap.max || l.price <= +ap.max) &&
          (!ap.beds || l.beds >= +ap.beds) &&
          (!ap.baths || l.baths >= +ap.baths) &&
          (!ap.size || l.m2 >= +ap.size),
      ),
    [ap],
  );
  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));
  const go = (m: "buy" | "rent") => {
    setF((s) => ({ ...s, mode: m }));
    setAp((s) => ({ ...s, mode: m }));
    setMenu(false);
  };
  const href = [
    "#top",
    "#properties",
    "#properties",
    "#sell",
    "#about",
    "#contact",
  ];
  const title = (l: L) => `${t[l.type]} · ${l.loc}`;
  const Num = ({ v, n }: { v: number; n: string }) => (
    <div>
      <div className="font-serif text-6xl sm:text-7xl">
        <Count to={v} />
      </div>
      <div className={`mt-2 ${lbl}`}>{n}</div>
    </div>
  );
  const words = (s: string, d: number) =>
    s.split(" ").map((w, i) => (
      <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
        <motion.span
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.8,
            delay: d + i * 0.07,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {w}&nbsp;
        </motion.span>
      </span>
    ));

  return (
    <main id="top">
      {/* HEADER */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${sc ? "bg-ivory/85 py-2 shadow-sm backdrop-blur-xl text-char" : "py-4 text-white"}`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5">
          <a
            href="#top"
            aria-label="MIGROS Real Estate"
            className="flex items-center"
          >
            <Image
              src={logo}
              alt="MIGROS Real Estate"
              width={256}
              height={255}
              priority
              className={`w-auto transition-all duration-300 ${sc ? "h-10" : "h-14"}`}
            />
          </a>
          <nav className="nolink hidden gap-6 text-sm xl:flex">
            {t.nav.map((n, i) => (
              <a
                key={i}
                href={href[i]}
                onClick={() =>
                  i === 1 ? go("buy") : i === 2 ? go("rent") : null
                }
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <Link
              href={`/${other}`}
              className="rounded-full border border-current/30 px-3 py-1"
              aria-label="Language"
            >
              {locale === "sq" ? <b>SQ</b> : "SQ"}
              <span className="opacity-40"> | </span>
              {locale === "en" ? <b>EN</b> : "EN"}
            </Link>
            <a
              href="#sell"
              className="hidden rounded-full bg-gold px-5 py-2 font-medium text-char transition hover:bg-ivory sm:block"
            >
              {t.cta}
            </a>
            <button
              className="xl:hidden"
              onClick={() => setMenu(!menu)}
              aria-label="Menu"
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav className="mx-4 mt-3 grid gap-1 rounded-3xl bg-char p-4 text-ivory xl:hidden">
            {t.nav.map((n, i) => (
              <a
                key={i}
                href={href[i]}
                onClick={() => {
                  i === 1 ? go("buy") : i === 2 ? go("rent") : setMenu(false);
                }}
                className="rounded-xl px-3 py-3 hover:bg-white/10"
              >
                {n}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden bg-char text-white">
        <motion.div style={{ y: iy }} className="absolute inset-0 scale-110">
          <motion.div
            initial={{ scale: 1.15, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            <Img
              id={HERO}
              alt="Modern home"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-char/90 via-char/40 to-char/60" />
        <motion.div
          style={{ y: gy }}
          aria-hidden
          className="ghost pointer-events-none absolute inset-x-0 top-[18%] select-none text-center font-serif text-[26vw] leading-none tracking-tight"
        >
          MIGROS
        </motion.div>
        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-48 pt-36 lg:pb-52">
          <p className={`${lbl} mb-4`}>Pristina · Kosovo</p>
          <h1 className="max-w-4xl font-serif text-[clamp(2.6rem,7.5vw,6rem)] leading-[1.02]">
            {words(t.h1a, 0.2)}
            <br />
            <em className="text-gold">{words(t.h1b, 0.5)}</em>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
            className="mt-6 max-w-xl text-lg text-white/80"
          >
            {t.sub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#properties"
              className="group flex items-center gap-3 rounded-full bg-gold py-2 pl-6 pr-2 font-medium text-char"
            >
              {t.explore}
              <span className="grid h-9 w-9 place-items-center rounded-full bg-char text-white transition group-hover:translate-x-1">
                <ArrowRight size={16} />
              </span>
            </a>
            <a href={tel(PHONES[0])} className="glass rounded-full px-6 py-3.5">
              {t.agent}
            </a>
          </motion.div>
          {/* floating glass cards */}
          <div className="absolute bottom-48 right-5 hidden w-72 gap-4 lg:grid xl:right-10">
            {[
              { k: t.sL, v: listings.length },
              { k: t.sA, v: locations.length },
            ].map((c, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -9, 0] }}
                transition={{
                  duration: 5 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="glass flex items-center justify-between rounded-3xl p-5"
              >
                <span className="text-sm text-white/80">{c.k}</span>
                <span className="font-serif text-4xl">{c.v}</span>
              </motion.div>
            ))}
          </div>
          <svg
            viewBox="0 0 100 100"
            className="spin absolute right-[38%] top-40 hidden h-28 w-28 text-white/70 xl:block"
            aria-hidden
          >
            <defs>
              <path
                id="c"
                d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
              />
            </defs>
            <text fontSize="9" letterSpacing="3" fill="currentColor">
              <textPath href="#c">MIGROS · REAL ESTATE · PRISTINA ·</textPath>
            </text>
            <path d="M50 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#B99A63" />
          </svg>
        </div>
        {/* SEARCH */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setAp(f);
            document
              .getElementById("properties")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="glass absolute inset-x-4 bottom-8 z-10 mx-auto max-w-6xl rounded-[2rem] p-4 text-char"
        >
          <div className="grid gap-3 md:grid-cols-6">
            <div
              role="tablist"
              className="flex rounded-full bg-white/85 p-1 md:col-span-1"
            >
              {(["buy", "rent"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={f.mode === m}
                  onClick={() => set("mode", m)}
                  className={`flex-1 rounded-full py-2 text-sm transition ${f.mode === m ? "bg-char text-white" : ""}`}
                >
                  {t[m]}
                </button>
              ))}
            </div>
            <select
              aria-label={t.loc}
              value={f.loc}
              onChange={(e) => set("loc", e.target.value)}
              className={ctl}
            >
              <option value="">
                {t.loc}: {t.any}
              </option>
              {locations.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
            <select
              aria-label={t.type}
              value={f.type}
              onChange={(e) => set("type", e.target.value)}
              className={ctl}
            >
              <option value="">
                {t.type}: {t.any}
              </option>
              {(["apt", "house", "land"] as const).map((k) => (
                <option key={k} value={k}>
                  {t[k]}
                </option>
              ))}
            </select>
            <input
              aria-label={t.min}
              placeholder={t.min}
              inputMode="numeric"
              value={f.min}
              onChange={(e) => set("min", e.target.value.replace(/\D/g, ""))}
              className={ctl}
            />
            <input
              aria-label={t.max}
              placeholder={t.max}
              inputMode="numeric"
              value={f.max}
              onChange={(e) => set("max", e.target.value.replace(/\D/g, ""))}
              className={ctl}
            />
            <button className="flex items-center justify-center gap-2 rounded-full bg-char px-5 py-3 text-sm text-white transition hover:bg-forest">
              <Search size={16} />
              {t.search}
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setAdv(!adv)}
              className="flex items-center gap-2 text-xs text-white"
            >
              <SlidersHorizontal size={14} />
              {t.more}
            </button>
            <button
              type="button"
              onClick={() => {
                setF(init);
                setAp(init);
              }}
              className="text-xs text-white underline"
            >
              {t.reset}
            </button>
          </div>
          {adv && (
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {(["beds", "baths", "size"] as const).map((k) => (
                <input
                  key={k}
                  aria-label={t[k]}
                  placeholder={t[k]}
                  inputMode="numeric"
                  value={f[k]}
                  onChange={(e) => set(k, e.target.value.replace(/\D/g, ""))}
                  className={ctl}
                />
              ))}
            </div>
          )}
        </form>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden bg-forest py-4 text-ivory" aria-hidden>
        <div className="mq flex gap-12 font-serif text-2xl">
          {[...locations, ...locations, ...locations, ...locations].map(
            (l, i) => (
              <span key={i} className="flex items-center gap-12">
                {l}
                <span className="text-gold">✦</span>
              </span>
            ),
          )}
        </div>
      </div>

      {/* FEATURED */}
      <section
        id="properties"
        className="mx-auto max-w-7xl px-5 py-24 lg:py-32"
      >
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={lbl}>{t.featK}</p>
            <h2 className="mt-3 max-w-2xl font-serif text-[clamp(2.2rem,5vw,3.8rem)] leading-tight">
              {t.featT}
            </h2>
            <p className="mt-3 max-w-lg text-char/60">{t.featD}</p>
          </div>
          <div className="flex gap-2">
            <button
              aria-label="Prev"
              onClick={() =>
                rail.current?.scrollBy({ left: -420, behavior: "smooth" })
              }
              className="grid h-12 w-12 place-items-center rounded-full border border-char/20 transition hover:bg-char hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              aria-label="Next"
              onClick={() =>
                rail.current?.scrollBy({ left: 420, behavior: "smooth" })
              }
              className="grid h-12 w-12 place-items-center rounded-full border border-char/20 transition hover:bg-char hover:text-white"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </Reveal>
        {res.length === 0 ? (
          <p className="mt-12 rounded-3xl bg-white p-10 text-center">
            {t.none}
          </p>
        ) : (
          <div
            ref={rail}
            className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:none]"
          >
            {res.map((l, i) => (
              <motion.article
                key={l.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group w-[82vw] shrink-0 snap-start overflow-hidden rounded-[2rem] border border-char/10 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[380px]"
              >
                <button
                  onClick={() => {
                    setOpen(l);
                    setGi(0);
                  }}
                  className="relative block aspect-[4/5] w-full overflow-hidden text-left"
                  aria-label={`${t.details}: ${title(l)}`}
                >
                  <Img
                    id={l.imgs[0]}
                    alt={title(l)}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] uppercase tracking-widest text-white">
                    {t.demo}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-char px-3 py-1 text-xs text-white">
                    {l.mode === "buy" ? t.sale : t.forRent}
                  </span>
                </button>
                <div className="p-6">
                  <p className={lbl}>{t[l.type]}</p>
                  <h3 className="mt-1 font-serif text-2xl">{title(l)}</h3>
                  <p className="text-sm text-char/60">{l.loc}, Kosovë</p>
                  <p className="mt-3 text-2xl">
                    {eur(l.price)}
                    <span className="text-sm text-char/50">
                      {l.mode === "rent" ? t.mo : ""}
                    </span>
                  </p>
                  <p className="mt-3 flex gap-5 text-sm text-char/70">
                    <span className="flex items-center gap-1.5">
                      <BedDouble size={15} />
                      {l.beds}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bath size={15} />
                      {l.baths}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Ruler size={15} />
                      {l.m2} m²
                    </span>
                  </p>
                  <button
                    onClick={() => {
                      setOpen(l);
                      setGi(0);
                    }}
                    className="mt-5 flex w-full items-center justify-between rounded-full border border-char/15 px-5 py-3 text-sm transition hover:bg-char hover:text-white"
                  >
                    {t.details}
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setF(init);
              setAp({ ...init, mode: ap.mode });
            }}
            className="rounded-full bg-char px-8 py-3.5 text-white transition hover:bg-forest"
          >
            {t.viewAll}
          </button>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-char px-5 py-24 text-ivory">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className={lbl}>{t.statsK}</p>
          </Reveal>
          <Reveal
            d={0.1}
            className="mt-10 grid grid-cols-2 gap-10 lg:grid-cols-4"
          >
            <Num v={listings.length} n={t.sL} />
            <Num v={locations.length} n={t.sA} />
            <Num v={2} n={t.sG} />
            <Num v={PHONES.length} n={t.sP} />
          </Reveal>
          <p className="mt-10 max-w-xl border-t border-white/15 pt-6 text-sm text-ivory/50">
            {t.statsNote}
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-12 lg:py-32"
      >
        <Reveal className="relative lg:col-span-7">
          <div className="aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Img
              id={POOL[2]}
              alt="Architecture"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 right-4 hidden w-56 overflow-hidden rounded-3xl border-8 border-ivory sm:block">
            <Img
              id={POOL[7]}
              alt="Interior"
              className="aspect-square w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal d={0.1} className="lg:col-span-5">
          <p className={lbl}>{t.aboutK}</p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-tight">
            {t.aboutT}
          </h2>
          <p className="mt-5 text-lg text-char/70">{t.aboutP}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {t.pills.map((p) => (
              <span
                key={p}
                className="rounded-full border border-char/15 bg-white px-4 py-2 text-sm"
              >
                {p}
              </span>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-char px-7 py-3.5 text-white transition hover:bg-forest"
          >
            {t.learn}
            <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </section>

      {/* SERVICES + COMPARE */}
      <section className="bg-white px-5 py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className={lbl}>{t.svcK}</p>
              <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-tight">
                {t.svcT}
              </h2>
            </Reveal>
            <ol className="mt-10 divide-y divide-char/10 border-y border-char/10">
              {t.svc.map((s, i) => (
                <Reveal key={s} d={i * 0.06}>
                  <li className="group flex items-center justify-between py-5 transition hover:pl-3">
                    <span className="font-serif text-2xl">{s}</span>
                    <span className="text-sm text-gold">0{i + 1}</span>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal d={0.1} className="self-center">
            <Compare t={t} />
            <p className="mt-3 text-center text-xs text-char/50">{t.drag}</p>
          </Reveal>
        </div>
      </section>

      {/* HOW */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:py-32">
        <Reveal>
          <p className={lbl}>{t.howK}</p>
          <h2 className="mt-3 max-w-xl font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-tight">
            {t.howT}
          </h2>
        </Reveal>
        <div className="relative mt-14 grid gap-8 md:grid-cols-5">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-char/15 md:block" />
          {t.steps.map((s, i) => (
            <Reveal key={s} d={i * 0.08}>
              <div className="relative">
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-forest font-serif text-lg text-ivory">
                  {i + 1}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{s}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* AGENTS */}
      <section className="bg-ivory px-5 pb-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className={lbl}>{t.agK}</p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)]">
              {t.agT}
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              "photo-1560250097-0b93528c311a",
              "photo-1573496359142-b8d87734a5a2",
              "photo-1472099645785-5658abf4ff4e",
            ].map((img, i) => (
              <Reveal key={i} d={i * 0.08}>
                <div className="group overflow-hidden rounded-[2rem] border border-char/10 bg-white">
                  <div className="aspect-[4/5] overflow-hidden">
                    <Img
                      id={img}
                      alt={`${t.agRole} ${i + 1}`}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl">MIGROS Real Estate</h3>
                    <p className="text-sm text-char/60">{t.agRole}</p>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <a
                        href={tel(PHONES[i % 2])}
                        className="flex items-center justify-center gap-2 rounded-full bg-char py-3 text-sm text-white"
                      >
                        <Phone size={14} />
                        {t.call}
                      </a>
                      <a
                        href={WA}
                        target="_blank"
                        rel="noopener"
                        className="flex items-center justify-center gap-2 rounded-full border border-char/20 py-3 text-sm"
                      >
                        <MessageCircle size={14} />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-forest px-5 py-24 text-ivory">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className={lbl}>{t.revK}</p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)]">
            {t.revT}
          </h2>
          <p className="mt-5 text-ivory/70">{t.revP}</p>
          <a
            href="https://www.facebook.com/MIGROSRealEstate/"
            target="_blank"
            rel="noopener"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-char"
          >
            {t.revCta}
            <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </section>

      {/* LOCATIONS */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:py-32">
        <Reveal>
          <p className={lbl}>{t.locK}</p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.5vw,3.6rem)]">
            {t.locT}
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l, i) => (
            <Reveal key={l} d={i * 0.06}>
              <button
                onClick={() => {
                  const n = { ...init, mode: ap.mode, loc: l };
                  setF(n);
                  setAp(n);
                  document
                    .getElementById("properties")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[2rem] text-left text-white"
              >
                <Img
                  id={locImg[l]}
                  alt={l}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-char/80 to-transparent" />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between">
                  <div>
                    <h3 className="font-serif text-3xl">{l}</h3>
                    <p className="text-sm text-white/70">
                      {listings.filter((x) => x.loc === l).length} {t.ln}
                    </p>
                  </div>
                  <span className="glass grid h-11 w-11 place-items-center rounded-full transition group-hover:bg-gold group-hover:text-char">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* OWNERS */}
      <section id="sell" className="bg-char px-5 py-24 text-ivory lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <Reveal>
            <p className={lbl}>{t.sellK}</p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,5vw,4rem)] leading-tight">
              {t.sellT}
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {PHONES.map((p) => (
                <a
                  key={p}
                  href={tel(p)}
                  className="glass flex items-center gap-2 rounded-full px-5 py-3 text-sm"
                >
                  <Phone size={14} />
                  {p}
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal d={0.1}>
            <div className="rounded-[2rem] bg-white/5 p-6 ring-1 ring-white/10">
              <Form t={t} dark />
            </div>
          </Reveal>
        </div>
      </section>

      {/* CLOSING + FOOTER */}
      <section
        id="contact"
        className="relative overflow-hidden bg-forest px-5 py-28 text-center text-ivory"
      >
        <Reveal>
          <h2 className="mx-auto max-w-4xl font-serif text-[clamp(2.4rem,6vw,5rem)] leading-tight">
            {t.closeT}
          </h2>
          <p className="mt-5 text-ivory/70">{t.closeP}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={tel(PHONES[0])}
              className="rounded-full bg-gold px-8 py-4 text-char"
            >
              {PHONES[0]}
            </a>
            <a href="#properties" className="glass rounded-full px-8 py-4">
              {t.explore}
            </a>
          </div>
        </Reveal>
      </section>
      <footer className="bg-[#111210] px-5 py-16 text-ivory/70">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
          <div>
            <p className="font-serif text-2xl text-ivory">
              MIGROS <span className="text-gold">Real Estate</span>
            </p>
            <p className="mt-3 text-sm">{t.foot}</p>
          </div>
          <div>
            <p className={lbl}>{t.nav2}</p>
            <ul className="mt-3 grid gap-2 text-sm">
              {t.nav.map((n, i) => (
                <li key={i}>
                  <a href={href[i]}>{n}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={lbl}>{t.cats}</p>
            <ul className="mt-3 grid gap-2 text-sm">
              {(["apt", "house", "land"] as const).map((k) => (
                <li key={k}>
                  <button
                    onClick={() => {
                      const n = { ...init, type: k };
                      setF(n);
                      setAp(n);
                      document
                        .getElementById("properties")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {t[k]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={lbl}>{t.contact}</p>
            <ul className="mt-3 grid gap-2 text-sm">
              {PHONES.map((p) => (
                <li key={p}>
                  <a href={tel(p)}>{p}</a>
                </li>
              ))}
              <li>
                <a href={WA} target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/MIGROSRealEstate/"
                  target="_blank"
                  rel="noopener"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/migros_company/"
                  target="_blank"
                  rel="noopener"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs">
          © {new Date().getFullYear()} MIGROS Real Estate. {t.rights} · {t.priv}{" "}
          · {t.terms}
        </p>
      </footer>

      <a
        href={WA}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110"
      >
        <MessageCircle />
      </a>

      {/* MODAL */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title(open)}
          className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-char/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-ivory md:grid-cols-2"
          >
            <div className="bg-char">
              <div className="aspect-[4/3]">
                <Img
                  id={open.imgs[gi]}
                  alt={title(open)}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex gap-2 p-3">
                {open.imgs.map((im, i) => (
                  <button
                    key={i}
                    onClick={() => setGi(i)}
                    aria-label={`Photo ${i + 1}`}
                    className={`h-16 flex-1 overflow-hidden rounded-xl ring-2 ${gi === i ? "ring-gold" : "ring-transparent opacity-60"}`}
                  >
                    <Img
                      id={im}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex justify-between">
                <span className={lbl}>{t.demo}</span>
                <button onClick={() => setOpen(null)} aria-label="Close">
                  <X />
                </button>
              </div>
              <h3 className="mt-2 font-serif text-3xl">{title(open)}</h3>
              <p className="text-char/60">{open.loc}, Kosovë</p>
              <p className="mt-3 text-3xl">
                {eur(open.price)}
                {open.mode === "rent" ? t.mo : ""}
              </p>
              <p className="mt-3 flex gap-5 text-sm">
                <span className="flex items-center gap-1.5">
                  <BedDouble size={15} />
                  {open.beds}
                </span>
                <span className="flex items-center gap-1.5">
                  <Bath size={15} />
                  {open.baths}
                </span>
                <span className="flex items-center gap-1.5">
                  <Ruler size={15} />
                  {open.m2} m²
                </span>
              </p>
              <a
                href={tel(PHONES[0])}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-sm text-white"
              >
                <Phone size={14} />
                {PHONES[0]}
              </a>
              <h4 className="mb-3 mt-6 font-serif text-xl">{t.book}</h4>
              <Form t={t} note={open.id} />
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}
