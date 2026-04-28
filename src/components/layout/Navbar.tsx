"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

/* ─── Types ───────────────────────────────────────────────────── */
type DropdownItem = { label: string; description?: string; href: string };
type ProductItem  = DropdownItem & { iconBg: string; iconColor: string; icon: React.ReactNode };
type NavItem =
  | { label: string; href: string; dropdown?: never; product?: never }
  | { label: string; href?: never; dropdown: DropdownItem[]; product?: never }
  | { label: string; href?: never; dropdown?: never; product: ProductItem[] };

/* ─── Product icons (16×16, 1.4px stroke) ──────────────────────── */
const IEPTrackingIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="4.5" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M3 15c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    <path d="M10.5 8.5l1.5 1.5 2.5-2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ServiceTrackingIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8.5" r="6" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M8 5v3.5l2.5 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 2.5V1M5 3.2L4 2M11 3.2L12 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
  </svg>
);
const AccommodationsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="3" y="1.5" width="10" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);
const CollaborationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M2 4.5a1.5 1.5 0 011.5-1.5h5A1.5 1.5 0 0110 4.5v3A1.5 1.5 0 018.5 9H7l-2 2V9H3.5A1.5 1.5 0 012 7.5v-3z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M10 5.5h2.5A1.5 1.5 0 0114 7v2.5a1.5 1.5 0 01-1.5 1.5H12v2l-2-2h-.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
  </svg>
);
const DataTypesIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1.5" y="9.5" width="3" height="5" rx="0.75" stroke="currentColor" strokeWidth="1.4"/>
    <rect x="6.5" y="6" width="3" height="8.5" rx="0.75" stroke="currentColor" strokeWidth="1.4"/>
    <rect x="11.5" y="2.5" width="3" height="12" rx="0.75" stroke="currentColor" strokeWidth="1.4"/>
  </svg>
);
const AuditsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M8 1.5L13.5 4v4c0 3.5-2.5 5.8-5.5 6.5C5 13.8 2.5 11.5 2.5 8V4L8 1.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M5.5 8.5l2 2L11 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const BillingIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 1.5h8a.5.5 0 01.5.5v11.5l-2-1.5-2 1.5-2-1.5L4.5 15V2a.5.5 0 01.5-.5H4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M8 4.5v.5m0 5.5v.5M6.5 7.25h2a1 1 0 110 2h-2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
  </svg>
);
const ReportsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 1.5H9.5l3 3V14a.5.5 0 01-.5.5H4a.5.5 0 01-.5-.5V2a.5.5 0 01.5-.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M9.5 1.5V4.5H12.5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    <path d="M5.5 11l2-2.5 1.5 1.5 2-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const SchedulesIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M5 1.5V4M11 1.5V4M2 7h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    <path d="M6 11.5a2.5 2.5 0 014.5-1.5M10.5 10v2h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ─── Nav config ──────────────────────────────────────────────── */
const PRODUCT_ITEMS: ProductItem[] = [
  {
    label: "IEP Audits",
    description: "Automated compliance insights",
    href: "/features/iep-audits",
    iconBg: "#FEF0EC", iconColor: "#D9614C",
    icon: <AuditsIcon />,
  },
  {
    label: "Service Tracking",
    description: "Track every minute students receive",
    href: "/features/service-tracking",
    iconBg: "#FFF7ED", iconColor: "#E07A1A",
    icon: <ServiceTrackingIcon />,
  },
  {
    label: "Medicaid Billing",
    description: "Generate billing notes automatically",
    href: "/features/medicaid-billing",
    iconBg: "#ECFDF5", iconColor: "#10936A",
    icon: <BillingIcon />,
  },
  {
    label: "Accommodations",
    description: "Log and manage student accommodations",
    href: "/features/accommodations",
    iconBg: "#F5F3FF", iconColor: "#7C4DA4",
    icon: <AccommodationsIcon />,
  },
  {
    label: "Reports",
    description: "Instant goal and session reports",
    href: "/features/reports",
    iconBg: "#F0F4FF", iconColor: "#4A63C8",
    icon: <ReportsIcon />,
  },
  {
    label: "Collaboration",
    description: "Work together in a shared workspace",
    href: "/features/collaboration",
    iconBg: "#F0FDF4", iconColor: "#22863A",
    icon: <CollaborationIcon />,
  },
  {
    label: "Rotating Schedules",
    description: "Automate recurring scheduling cycles",
    href: "/features/rotating-schedules",
    iconBg: "#FFF0F8", iconColor: "#B03F7E",
    icon: <SchedulesIcon />,
  },
  {
    label: "Flexible Data Types",
    description: "Capture progress your way",
    href: "/features/data-types",
    iconBg: "#FFFBEB", iconColor: "#B45309",
    icon: <DataTypesIcon />,
  },
];

const NAV_ITEMS: NavItem[] = [
  { label: "Product", product: PRODUCT_ITEMS },
  { label: "Schools/Districts", href: "/schools-districts" },
  { label: "Tutorials",         href: "/tutorials" },
  {
    label: "Resources",
    dropdown: [
      { label: "FAQs",             description: "Common questions answered",   href: "/faqs" },
      { label: "Customer Stories", description: "How schools use AbleSpace",   href: "/reviews" },
      { label: "Blog",             description: "Insights and best practices", href: "#" },
      { label: "Help Center",      description: "Guides and documentation",    href: "#" },
      { label: "Webinars",         description: "Live and on-demand sessions", href: "#" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
];

/* ─── Icons ───────────────────────────────────────────────────── */
function ArrowDown({ className }: { className?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={className}>
      <path d="M9 4.5C9 4.5 6.79 7.5 6 7.5C5.21 7.5 3 4.5 3 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

/* ─── Product mega menu ───────────────────────────────────────── */
function ProductMegaMenu({ items, open }: { items: ProductItem[]; open: boolean }) {
  return (
    <div
      className={`
        absolute top-full left-1/2 -translate-x-1/2 mt-2
        bg-white border border-[#EAE6E0] rounded-2xl z-50
        shadow-[0_8px_32px_rgba(0,0,0,0.10),0_2px_8px_rgba(0,0,0,0.06)]
        transition-all duration-150 origin-top overflow-hidden
        ${open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}
      `}
      style={{ width: 740 }}
    >
      <div className="flex">

        {/* ── Feature grid ────────────────────────────────────── */}
        <div className="flex-1 p-2.5 grid grid-cols-2 gap-0.5 content-start">
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-start gap-3 px-3 py-2.5 rounded-[10px] hover:bg-[#F8F4F0] transition-colors group"
            >
              <div
                className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-px"
                style={{ background: item.iconBg, color: item.iconColor }}
              >
                {item.icon}
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold text-[#1C1A17] group-hover:text-[#D9614C] transition-colors leading-snug">
                  {item.label}
                </p>
                <p className="text-[12px] text-[#9E9590] mt-0.5 leading-snug">{item.description}</p>
              </div>
            </Link>
          ))}

          {/* ── AbleSpace AI wide card ───────────────────────── */}
          <Link
            href="#"
            className="col-span-2 flex items-center justify-between gap-4 px-4 py-3 rounded-[10px] group transition-all hover:brightness-95"
            style={{ background: "#F8EEE2" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "#FDEEE9", color: "#D9614C" }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1.5l1.5 4.5H14l-3.5 2.5 1.5 4.5L8 10.5 4 13l1.5-4.5L2 6h4.5L8 1.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1C1A17] leading-none">AbleSpace AI</p>
                <p className="text-[11px] text-[#8C7E74] mt-0.5">Get more done without adding staff</p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-[11px] font-semibold text-[#D9614C]">Try it free</span>
              <svg width="12" height="12" viewBox="0 0 14 14" fill="none" className="text-[#D9614C] group-hover:translate-x-0.5 transition-transform">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </Link>
        </div>

        {/* ── Divider ─────────────────────────────────────────── */}
        <div className="w-px bg-[#F0EDE8] my-2.5 shrink-0" />

        {/* ── Featured panel ──────────────────────────────────── */}
        <div className="w-[256px] shrink-0 p-2.5">

          {/* Schools & Districts card */}
          <Link
            href="/schools-districts"
            className="group flex flex-col h-full rounded-xl overflow-hidden hover:ring-1 hover:ring-[#D9614C]/20 transition-all"
            style={{ background: "#F8EEE2" }}
          >
            <div className="p-4 pb-3">
              <span
                className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold mb-2"
                style={{ background: "#EFE2D0", color: "#8C5A3A" }}
              >
                For districts
              </span>
              <p className="text-[15px] font-bold text-[#1C1A17] leading-snug">Reduce paperwork, ease compliance, and improve outcomes district-wide.</p>
            </div>
            <div className="mx-3 rounded-lg overflow-hidden flex-1">
              <Image
                src="/assets/features/reports/iep-snapshot-report.avif"
                alt="District compliance overview"
                width={160}
                height={110}
                className="w-full h-full object-cover object-top rounded-lg"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#EFE2D0] mt-3">
              <span className="text-[12px] font-semibold text-[#D9614C]">Learn more</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-[#D9614C] group-hover:translate-x-0.5 transition-transform">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </Link>

        </div>
      </div>
    </div>
  );
}

/* ─── Simple dropdown (Resources) ────────────────────────────── */
function Dropdown({ items, open }: { items: DropdownItem[]; open: boolean }) {
  return (
    <div
      className={`
        absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64
        bg-white border border-[#EAE6E0] rounded-[var(--radius-lg)]
        shadow-[0_8px_32px_rgba(0,0,0,0.10),0_2px_8px_rgba(0,0,0,0.06)] p-1.5 z-50
        transition-all duration-150 origin-top
        ${open ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}
      `}
    >
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="flex flex-col px-3 py-2.5 rounded-[8px] hover:bg-[#F8F4F0] transition-colors group"
        >
          <span className="text-[13px] font-medium text-[#1C1A17] group-hover:text-[#D9614C] transition-colors">
            {item.label}
          </span>
          {item.description && (
            <span className="text-[12px] text-[#9E9590] mt-0.5">{item.description}</span>
          )}
        </Link>
      ))}
    </div>
  );
}

/* ─── Desktop Nav link ────────────────────────────────────────── */
function NavLink({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMenu  = () => { if (timerRef.current) clearTimeout(timerRef.current); setOpen(true); };
  const closeMenu = () => { timerRef.current = setTimeout(() => setOpen(false), 120); };
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  if (!item.dropdown && !item.product) {
    return (
      <Link
        href={item.href}
        className="text-sm font-medium text-[#5D636F] hover:text-[var(--color-text)] transition-colors whitespace-nowrap px-1"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={openMenu} onMouseLeave={closeMenu}>
      <button
        className="flex items-center gap-1 text-sm font-medium text-[#5D636F] hover:text-[var(--color-text)] transition-colors whitespace-nowrap px-1 py-1"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {item.label}
        <ArrowDown className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>
      {item.product
        ? <ProductMegaMenu items={item.product} open={open} />
        : <Dropdown items={item.dropdown!} open={open} />
      }
    </div>
  );
}

/* ─── Mobile accordion item ───────────────────────────────────── */
function MobileNavItem({ item, onClose }: { item: NavItem; onClose: () => void }) {
  const [open, setOpen] = useState(false);
  const allSubItems: DropdownItem[] = item.product ?? item.dropdown ?? [];

  if (!item.dropdown && !item.product) {
    return (
      <Link
        href={item.href}
        onClick={onClose}
        className="block px-4 py-3 text-[15px] font-medium text-[var(--color-text)] hover:bg-[var(--color-neutral-50)] rounded-[var(--radius-md)] transition-colors"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div>
      <button
        className="w-full flex items-center justify-between px-4 py-3 text-[15px] font-medium text-[var(--color-text)] hover:bg-[var(--color-neutral-50)] rounded-[var(--radius-md)] transition-colors"
        onClick={() => setOpen((o) => !o)}
      >
        {item.label}
        <ArrowDown className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="pl-4 pb-1 flex flex-col gap-0.5">
          {allSubItems.map((sub) => (
            <Link
              key={sub.label}
              href={sub.href}
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] hover:bg-[var(--color-neutral-50)] transition-colors group"
            >
              {"iconBg" in sub && (
                <div
                  className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: (sub as ProductItem).iconBg, color: (sub as ProductItem).iconColor }}
                >
                  {(sub as ProductItem).icon}
                </div>
              )}
              <div>
                <span className="text-sm font-medium text-[var(--color-text)] block">{sub.label}</span>
                {sub.description && (
                  <span className="text-xs text-[var(--color-text-muted)]">{sub.description}</span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Mobile menu ─────────────────────────────────────────────── */
function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-black/20 transition-opacity duration-200 lg:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />
      <div
        className={`
          fixed top-14 left-0 right-0 z-30 bg-white border-b border-[#ECEDED]
          rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] lg:hidden
          transition-all duration-200 origin-top
          ${open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"}
        `}
      >
        <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto">
          <div className="px-4 py-4 flex flex-col gap-0.5 border-b border-[var(--color-border)]">
            {NAV_ITEMS.map((item) => (
              <MobileNavItem key={item.label} item={item} onClose={onClose} />
            ))}
          </div>
          <div className="px-4 py-4 flex flex-col gap-3">
            <Link
              href="#"
              onClick={onClose}
              className="flex items-center justify-center w-full px-4 py-3 rounded-[var(--radius-md)] border border-[#DDD8D0] text-sm font-semibold text-[#5D636F] hover:bg-[var(--color-neutral-50)] transition-colors"
            >
              Login
            </Link>
            <Link
              href="#"
              onClick={onClose}
              className="flex items-center justify-center w-full px-4 py-3 rounded-[var(--radius-md)] bg-[#00A9F8] text-white text-sm font-semibold hover:bg-[#2596F3] transition-colors"
            >
              Sign up for free
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

/* ─── Logo ────────────────────────────────────────────────────── */
function Logo() {
  return (
    <Link href="/" className="shrink-0 flex items-center gap-2">
      <Image src="/assets/navbar/ablespace-icon-logo.svg" alt="" width={28} height={28} />
      <span className="text-[15px] font-bold text-[#1A1814]">AbleSpace</span>
    </Link>
  );
}

/* ─── Navbar ──────────────────────────────────────────────────── */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white border-b border-[#ECEDED]">
        <nav className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between">

          {/* Left: Logo */}
          <Logo />

          {/* Center: Nav links */}
          <div className="hidden lg:flex items-center gap-5 absolute left-1/2 -translate-x-1/2">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.label} item={item} />
            ))}
          </div>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Link
              href="#"
              className="px-4 py-1.5 text-sm font-semibold rounded-[var(--radius-md)] text-[#7A716B] hover:bg-[#EDECEB] transition-colors"
            >
              Login
            </Link>
            <Link
              href="#"
              className="px-4 py-1.5 rounded-[var(--radius-md)] text-[#F8FAFC] text-sm font-semibold hover:brightness-105 transition-all"
              style={{ background: 'linear-gradient(to bottom, #00A9F8, #00A0EB)' }}
            >
              Sign up for free
            </Link>
          </div>

          {/* Mobile: Hamburger */}
          <button
            className="lg:hidden p-2 rounded-[var(--radius-md)] hover:bg-[var(--color-neutral-100)] transition-colors"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-5 flex flex-col justify-center items-center gap-[5px]">
              <span className={`block h-[1.5px] w-5 bg-[var(--color-text)] rounded-full origin-center transition-all duration-300 ease-in-out ${mobileOpen ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`block h-[1.5px] w-5 bg-[var(--color-text)] rounded-full transition-all duration-200 ease-in-out ${mobileOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block h-[1.5px] w-5 bg-[var(--color-text)] rounded-full origin-center transition-all duration-300 ease-in-out ${mobileOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </div>
          </button>

        </nav>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
