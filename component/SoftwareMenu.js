"use client";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import {
  Camera,
  Mic,
  Video,
  Fingerprint,
  Dumbbell,
  Stethoscope,
  FileText,
} from "lucide-react";

// The "Software" mega-menu. Its look (Anek type, navy/indigo palette, sliding
// row highlight, phone preview on the right, link bar at the bottom) follows the
// Products menu on cloudcss.in, our cloud-software site, so the two feel like
// one family. The six CloudCSS products link out to cloudcss.in; Munshi and
// Attenza (pages on this site) sit in the bottom bar.

const CLOUD = "https://cloudcss.in";

export const SOFTWARE_GROUPS = [
  {
    title: "For places and safety",
    items: [
      {
        slug: "society",
        name: "Influx Society",
        tagline: "The right people in. Everyone else, asked first.",
        href: `${CLOUD}/products/society`,
      },
      {
        slug: "octus",
        name: "Octus",
        tagline: "Every camera. Every site. One screen.",
        href: `${CLOUD}/products/octus`,
      },
    ],
  },
  {
    title: "For people and money",
    items: [
      {
        slug: "workforce",
        name: "Influx Workforce",
        tagline: "From the punch to the payslip, without a spreadsheet.",
        href: `${CLOUD}/products/workforce`,
      },
      {
        slug: "gym",
        name: "Influx Gym",
        tagline: "Know whom to call today, before they stop coming.",
        href: `${CLOUD}/products/gym`,
      },
    ],
  },
  {
    title: "For care and growth",
    items: [
      {
        slug: "clinically",
        name: "Clinically",
        tagline: "More time with patients. Less with paper.",
        href: `${CLOUD}/products/clinically`,
      },
      {
        slug: "clasp",
        name: "Clasp",
        tagline: "Quotation in minutes. Invoice in one click.",
        href: `${CLOUD}/products/clasp`,
      },
    ],
  },
];

export const OWN_SOFTWARE = [
  { href: "/software", name: "Munshi", tagline: "Quotations, GST billing, stock & staff" },
  { href: "/software/attenza", name: "Attenza", tagline: "Cloud biometric attendance & payroll" },
];

export const SOFTWARE_FOOT = [
  { href: `${CLOUD}/products`, label: "See all products" },
  { href: "/contact", label: "Not sure which fits? Talk to us" },
];

const ALL = SOFTWARE_GROUPS.flatMap((g) => g.items);
const FONT = "font-[family-name:var(--font-anek)]";

/* ---------- tiny phone previews (sample data only) ---------- */

function Field({ label, value }) {
  return (
    <div className="rounded-lg border-[1.5px] border-[#e3e5ee] bg-white px-2 py-1">
      <small className="block text-[8.5px] leading-tight text-[#4e5576]">{label}</small>
      <span className="block text-[10px] leading-tight text-[#1f2438]">{value}</span>
    </div>
  );
}

function Btn({ children }) {
  return (
    <div className="mt-auto rounded-full bg-[#3d5fe6] py-1.5 text-center text-[10px] font-medium text-white">
      {children}
    </div>
  );
}

function Row({ left, right, tone = "text-[#4e5576]" }) {
  return (
    <div className="flex items-center justify-between rounded-lg border-[1.5px] border-[#e3e5ee] bg-white px-2 py-1.5 text-[10px] leading-tight text-[#1f2438]">
      <span>{left}</span>
      <span className={`text-[9px] ${tone}`}>{right}</span>
    </div>
  );
}

const SCREENS = {
  society: {
    title: "New visitor",
    icon: Mic,
    body: (
      <>
        <div className="flex items-center gap-2">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#c9d3f5] to-[#9db5ec] text-white">
            <Camera className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <span className="text-[10px] text-[#4e5576]">Photo taken</span>
        </div>
        <Field label="Mobile" value="98XXX XX210" />
        <Field label="Name" value="Ravi (came before)" />
        <div className="grid grid-cols-2 gap-1.5">
          <Field label="Wing" value="A" />
          <Field label="Flat" value="1004" />
        </div>
        <Field label="Reason" value="Delivery" />
        <Btn>Ask the flat</Btn>
      </>
    ),
  },
  octus: {
    title: "All sites",
    icon: Video,
    body: (
      <>
        <div className="grid grid-cols-2 gap-1.5">
          {["Gate 1", "Lobby", "Parking", "Store"].map((c, i) => (
            <div
              key={c}
              className="relative h-12 overflow-hidden rounded-md bg-gradient-to-br from-[#1b2a6b] to-[#3d5fe6]"
            >
              <span className="absolute left-1 top-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="absolute bottom-0.5 left-1 text-[8px] text-white/90">{c}</span>
              <span
                className="absolute right-1 top-1 text-[7px] text-white/70"
                aria-hidden="true"
              >
                {`CAM ${i + 1}`}
              </span>
            </div>
          ))}
        </div>
        <Row left="Andheri office" right="8 of 8 live" tone="text-emerald-600" />
        <Row left="Thane warehouse" right="6 of 6 live" tone="text-emerald-600" />
        <Row left="Pune shop" right="1 offline" tone="text-amber-600" />
        <Btn>Open live view</Btn>
      </>
    ),
  },
  workforce: {
    title: "Today",
    icon: Fingerprint,
    body: (
      <>
        <div className="grid grid-cols-3 gap-1 text-center">
          {[
            ["46", "Present", "text-emerald-600"],
            ["3", "Late", "text-amber-600"],
            ["2", "Absent", "text-rose-600"],
          ].map(([n, l, c]) => (
            <div key={l} className="rounded-lg border-[1.5px] border-[#e3e5ee] bg-white py-1">
              <span className={`block text-[13px] font-semibold ${c}`}>{n}</span>
              <span className="block text-[8px] text-[#4e5576]">{l}</span>
            </div>
          ))}
        </div>
        <Row left="Sunil P." right="In 08:58" />
        <Row left="Asha K." right="In 09:14 · late" tone="text-amber-600" />
        <Row left="Imran S." right="In 08:51" />
        <Btn>Run payroll</Btn>
      </>
    ),
  },
  gym: {
    title: "Call today",
    icon: Dumbbell,
    body: (
      <>
        <Row left="Neha D." right="Ends in 2 days" tone="text-amber-600" />
        <Row left="Rohit M." right="Not seen 9 days" tone="text-rose-600" />
        <Row left="Kavya S." right="Ends in 5 days" tone="text-amber-600" />
        <Row left="Arjun T." right="Renewed" tone="text-emerald-600" />
        <Btn>Remind on WhatsApp</Btn>
      </>
    ),
  },
  clinically: {
    title: "Prescription",
    icon: Stethoscope,
    body: (
      <>
        <div className="rounded-lg border-[1.5px] border-[#e3e5ee] bg-white px-2 py-1.5 text-[9.5px] leading-snug text-[#1f2438]">
          <span className="block font-semibold">Dr. A. Mehta, MBBS</span>
          <span className="block text-[#4e5576]">Your clinic letterhead</span>
        </div>
        <Field label="Patient" value="Meera S. · 34 · F" />
        <Field label="Tab. Paracetamol 650" value="1-0-1 · 3 days" />
        <Field label="Syp. Cough" value="10 ml · night" />
        <Btn>Share PDF on WhatsApp</Btn>
      </>
    ),
  },
  clasp: {
    title: "Quotation",
    icon: FileText,
    body: (
      <>
        <Field label="Customer" value="Sunrise Traders" />
        <Row left="Dome camera × 8" right="₹ 22,400" />
        <Row left="8-ch recorder × 1" right="₹ 9,800" />
        <Row left="Cabling & fitting" right="₹ 6,500" />
        <div className="flex justify-between px-1 text-[10px] font-semibold text-[#1f2438]">
          <span>Total incl. GST</span>
          <span>₹ 45,666</span>
        </div>
        <Btn>Convert to invoice</Btn>
      </>
    ),
  },
};

function MiniPhone({ slug }) {
  const s = SCREENS[slug];
  const Icon = s.icon;
  return (
    <div className="w-[160px] rounded-[36px] bg-[#0c1a55] p-[8px] shadow-[0_34px_60px_-34px_rgba(37,67,196,0.5)]">
      <div className="h-[330px] overflow-hidden rounded-[29px] bg-[#f6f7fb] text-[#1f2438]">
        <div className="flex items-center justify-between bg-white px-3 pb-2 pt-7">
          <span className="text-[12px] font-medium">{s.title}</span>
          <Icon className="h-3.5 w-3.5 text-[#4e5576]" strokeWidth={1.5} />
        </div>
        <div key={slug} className="mega-fade flex h-[262px] flex-col gap-1.5 p-2.5">
          {s.body}
        </div>
      </div>
    </div>
  );
}

function ArrowLink({ href, children, className = "", ...rest }) {
  return (
    <Link
      href={href}
      className={`font-semibold text-[#2543c4] underline decoration-2 underline-offset-[5px] transition-colors hover:text-[#3d5fe6] ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

/* ---------- desktop mega panel ---------- */

export function SoftwareMegaPanel({ onNavigate }) {
  const [active, setActive] = useState(ALL[0].slug);
  const [hl, setHl] = useState(null);
  const gridRef = useRef(null);
  const rowRefs = useRef({});

  // Slide the pale highlight behind whichever row is active.
  useLayoutEffect(() => {
    const row = rowRefs.current[active];
    const grid = gridRef.current;
    if (!row || !grid) return;
    const g = grid.getBoundingClientRect();
    const r = row.getBoundingClientRect();
    setHl({ x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height });
  }, [active]);

  const current = ALL.find((p) => p.slug === active);
  let k = 0;

  return (
    <div
      className={`${FONT} mega-pop overflow-hidden rounded-2xl border border-[#dbe3fb] bg-white text-[#0e1a55] shadow-[0_30px_60px_-20px_rgba(14,26,85,0.28)]`}
    >
      <div
        ref={gridRef}
        className="relative grid grid-cols-[1fr_1fr_1fr_270px] gap-2 p-6"
      >
        {hl && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 rounded-xl bg-[#f2f5ff] transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              width: hl.w,
              height: hl.h,
              transform: `translate(${hl.x}px, ${hl.y}px)`,
            }}
          />
        )}

        {SOFTWARE_GROUPS.map((group) => (
          <div key={group.title} className="relative">
            <h3 className="px-3 pb-2 pt-1 text-[16px] font-[560] text-[#3d5fe6]">
              {group.title}
            </h3>
            <ul>
              {group.items.map((p) => (
                <li key={p.slug} className="mega-rise" style={{ "--k": k++ }}>
                  <Link
                    href={p.href}
                    ref={(el) => (rowRefs.current[p.slug] = el)}
                    onMouseEnter={() => setActive(p.slug)}
                    onFocus={() => setActive(p.slug)}
                    onClick={onNavigate}
                    className="block rounded-xl p-3 outline-none focus-visible:ring-2 focus-visible:ring-[#3d5fe6]"
                  >
                    <span className="block text-[19px] font-[640] leading-tight tracking-[-0.01em]">
                      {p.name}
                    </span>
                    <span className="mt-1 block text-[16px] leading-snug text-[#46538a]">
                      {p.tagline}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Preview of the active product */}
        <div className="relative flex flex-col rounded-2xl bg-gradient-to-b from-[#eef2ff] to-[#f8f9ff] p-4">
          <div className="flex h-[230px] justify-center overflow-hidden">
            <MiniPhone slug={active} />
          </div>
          <p className="mt-4 text-[15px] leading-snug text-[#46538a]">
            {current.tagline}
          </p>
          <ArrowLink
            href={current.href}
            tabIndex={-1}
            onClick={onNavigate}
            className="mt-2 text-[15px]"
          >
            Explore {current.name}
          </ArrowLink>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#dbe3fb] px-9 py-4 text-[16px]">
        {SOFTWARE_FOOT.map((l) => (
          <ArrowLink key={l.href} href={l.href} onClick={onNavigate}>
            {l.label}
          </ArrowLink>
        ))}
        <span className="ml-auto flex items-center gap-4 text-[15px] text-[#46538a]">
          Also on this site:
          {OWN_SOFTWARE.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              onClick={onNavigate}
              title={s.tagline}
              className="font-semibold text-[#0e1a55] transition-colors hover:text-[#3d5fe6]"
            >
              {s.name}
            </Link>
          ))}
        </span>
      </div>
    </div>
  );
}

/* ---------- mobile list (inside the hamburger menu) ---------- */

export function SoftwareMobileList({ onNavigate }) {
  return (
    <div className={`${FONT} mt-3 space-y-4 text-[#0e1a55]`}>
      {SOFTWARE_GROUPS.map((group) => (
        <div key={group.title}>
          <p className="mb-1 text-[14px] font-[560] text-[#3d5fe6]">{group.title}</p>
          <ul className="space-y-1">
            {group.items.map((p) => (
              <li key={p.slug}>
                <Link
                  href={p.href}
                  onClick={onNavigate}
                  className="block rounded-lg px-2 py-1.5 active:bg-[#f2f5ff]"
                >
                  <span className="block text-[17px] font-[640] leading-tight">{p.name}</span>
                  <span className="block text-[14px] leading-snug text-[#46538a]">
                    {p.tagline}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div>
        <p className="mb-1 text-[14px] font-[560] text-[#3d5fe6]">Also on this site</p>
        <ul className="space-y-1">
          {OWN_SOFTWARE.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                onClick={onNavigate}
                className="block rounded-lg px-2 py-1.5 active:bg-[#f2f5ff]"
              >
                <span className="block text-[17px] font-[640] leading-tight">{s.name}</span>
                <span className="block text-[14px] leading-snug text-[#46538a]">
                  {s.tagline}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2 border-t border-[#dbe3fb] pt-3 text-[15px]">
        {SOFTWARE_FOOT.map((l) => (
          <ArrowLink key={l.href} href={l.href} onClick={onNavigate} className="self-start">
            {l.label}
          </ArrowLink>
        ))}
      </div>
    </div>
  );
}
