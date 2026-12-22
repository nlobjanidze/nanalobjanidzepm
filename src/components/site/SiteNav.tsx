import { useEffect, useState } from "react";
import logo from "@/assets/nana-logo.svg";
import { useLanguage } from "@/lib/LanguageContext";

type Item = { href: string; label: string };
type NavEntry = { label: string; href?: string; items?: Item[] };

const NAV: NavEntry[] = [
  { label: "მიმდინარე პროექტები", href: "#current-projects" },
  { label: "შესახებ", href: "#about" },
  {
    label: "სერვისები",
    href: "#services",
    items: [
      { href: "#svc-delivery", label: "პროექტების მართვა" },
      { href: "#svc-ops", label: "პროცესების გაუმჯობესება" },
      { href: "#svc-mentoring", label: "მენტორინგი & ლიდერობა" },
      { href: "#svc-grants", label: "გრანტების მართვა" },
    ],
  },
  {
    label: "ტრენინგები",
    href: "#trainings",
    items: [
      { href: "#tr-short", label: "მოკლე ფორმატის ტრენინგები" },
      { href: "#tr-deep", label: "სიღრმისეული ტრენინგები" },
      { href: "#tr-thematic", label: "სპეციალიზებული თემატური ტრენინგები" },
      { href: "#tr-corporate", label: "კორპორატიული ტრენინგები" },
    ],
  },
  {
    label: "გამოცდილება",
    href: "#experience",
    items: [
      { href: "#experience", label: "პროფესიული გამოცდილება" },
      { href: "#projects", label: "პროექტები" },
      { href: "#leadership", label: "ლიდერობა" },
      { href: "#engagement", label: "სპიკერობა & გლობალური მონაწილეობა" },
    ],
  },
  {
    label: "პროფილი",
    href: "#certifications",
    items: [
      { href: "#certifications", label: "განათლება და სერტიფიკატები" },
      { href: "#recommendation", label: "რეკომენდაციები" },
    ],
  },
];

export function SiteNav({ lightBackground = false }: { lightBackground?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage } = useLanguage();
  const label = (value: string) => language === "ka" ? value : ({
    "მიმდინარე პროექტები": "Current Projects", "შესახებ": "About",
    "სერვისები": "Services", "პროექტების მართვა": "Project Management",
    "პროცესების გაუმჯობესება": "Process Improvement", "მენტორინგი & ლიდერობა": "Mentoring & Leadership",
    "გრანტების მართვა": "Grant Management", "ტრენინგები": "Training",
    "მოკლე ფორმატის ტრენინგები": "Short Courses", "სიღრმისეული ტრენინგები": "In-depth Courses",
    "სპეციალიზებული თემატური ტრენინგები": "Specialized Training", "კორპორატიული ტრენინგები": "Corporate Training",
    "გამოცდილება": "Experience", "პროფესიული გამოცდილება": "Professional Experience",
    "პროექტები": "Projects", "ლიდერობა": "Leadership",
    "სპიკერობა & გლობალური მონაწილეობა": "Speaking & Global Engagement",
    "პროფილი": "Profile", "განათლება და სერტიფიკატები": "Education & Certifications",
    "რეკომენდაციები": "Testimonials"
  } as Record<string,string>)[value] || value;
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open || lightBackground
          ? "backdrop-blur-xl bg-white/90 border-b border-line shadow-[0_1px_0_rgba(15,23,42,0.05)]"
          : "bg-white/0 border-b border-white/10"
      }`}
    >
      <div className="container-x flex h-[82px] md:h-[100px] items-center justify-between gap-4">

        {/* Logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center"
          aria-label="ნანა ლობჯანიძე"
        >
          <img
            src={logo}
            alt="ნანა ლობჯანიძე"
            className="h-20 md:h-[110px] w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex min-w-0 flex-1 justify-center items-center gap-5 xl:gap-8">
          {NAV.map((n) => (
            <div
              key={n.label}
              className="relative"
              onMouseEnter={() =>
                setOpenMenu(n.items ? n.label : null)
              }
              onMouseLeave={() => setOpenMenu(null)}
            >
              <a
                href={n.href}
                className="inline-flex items-center gap-1 whitespace-nowrap text-[12px] font-semibold tracking-wide py-3 transition-colors duration-300 text-ink-soft hover:text-ink"
              >
                {label(n.label)}

                {n.items && (
                  <span
                    aria-hidden
                    className="text-[9px] opacity-70"
                  >
                    ▾
                  </span>
                )}
              </a>

              {n.items && openMenu === n.label && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50">
                  <div className="min-w-[260px] rounded-2xl border border-line bg-white shadow-[var(--shadow-soft)] p-2">
                    {n.items.map((i) => (
                      <a
                        key={i.href + i.label}
                        href={i.href}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-xl px-3.5 py-2.5 text-[12px] font-semibold text-ink-soft hover:text-ink hover:bg-surface transition-colors"
                      >
                        {label(i.label)}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Desktop Language Selector */}
        <div className="hidden lg:flex items-center gap-1 text-[12px] font-bold">

          <button
            type="button"
            onClick={() => setLanguage("ka")}
            className={`inline-flex items-center gap-1.5 cursor-pointer rounded-md px-1 py-1 transition-colors duration-150 hover:bg-ink/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              language === "ka" ? "text-ink" : "text-ink-soft/50"
            }`}
          >
            <span>🇬🇪</span>
            <span>KA</span>
          </button>

          <span className="text-ink-soft/30">
            |
          </span>

          <button
            type="button"
            onClick={() => setLanguage("en")}
            className={`inline-flex items-center gap-1.5 cursor-pointer rounded-md px-1 py-1 transition-colors duration-150 hover:bg-ink/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              language === "en" ? "text-ink" : "text-ink-soft/50"
            }`}
          >
            <span>🇬🇧</span>
            <span>EN</span>
          </button>

        </div>

        {/* Consultation Button */}
        <a
          href="#contact"
          className="cta-btn hidden md:inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-4.5 py-2 text-[12px] font-bold transition-all hover:-translate-y-0.5"
          style={{
            background: "var(--mint)",
            color: "var(--navy-deep)",
          }}
        >
          {language === "ka" ? "დაჯავშნე კონსულტაცია" : "Book a Consultation"}
        </a>

        {/* Mobile Menu Button */}
        <button
          aria-label="Menu"
          className="lg:hidden inline-flex shrink-0 items-center justify-center h-10 w-10 rounded-md border transition-colors duration-300 border-line text-ink"
          onClick={() => setOpen((o) => !o)}
        >
          <span>≡</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t border-line bg-white/95 backdrop-blur-xl max-h-[70vh] overflow-y-auto">
          <div className="container-x py-4 flex flex-col gap-1">

            {NAV.map((n) =>
              n.items ? (
                <div key={n.label}>

                  <button
                    onClick={() =>
                      setMobileOpen((m) =>
                        m === n.label ? null : n.label
                      )
                    }
                    className="w-full flex items-center justify-between py-3 text-base font-semibold text-ink"
                  >
                    <span>{label(n.label)}</span>

                    <span
                      aria-hidden
                      className="text-xs opacity-70"
                    >
                      {mobileOpen === n.label ? "▴" : "▾"}
                    </span>
                  </button>

                  {mobileOpen === n.label && (
                    <div className="pl-3 pb-2 flex flex-col">
                      {n.items.map((i) => (
                        <a
                          key={i.href + i.label}
                          href={i.href}
                          onClick={() => setOpen(false)}
                          className="py-2.5 text-sm font-medium text-ink-soft"
                        >
                          {label(i.label)}
                        </a>
                      ))}
                    </div>
                  )}

                </div>
              ) : (
                <a
                  key={n.label}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base font-semibold text-ink"
                >
                  {label(n.label)}
                </a>
              )
            )}

            {/* Mobile Language Selector */}
            <div className="flex items-center gap-1 text-[12px] font-bold mt-2">

              <button
                type="button"
                onClick={() => setLanguage("ka")}
                className={`inline-flex items-center gap-1.5 cursor-pointer rounded-md px-1 py-1 transition-colors duration-150 hover:bg-ink/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  language === "ka"
                    ? "text-ink"
                    : "text-ink-soft/50"
                }`}
              >
                <span>🇬🇪</span>
                <span>KA</span>
              </button>

              <span className="text-ink-soft/30">
                |
              </span>

              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={`inline-flex items-center gap-1.5 cursor-pointer rounded-md px-1 py-1 transition-colors duration-150 hover:bg-ink/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  language === "en"
                    ? "text-ink"
                    : "text-ink-soft/50"
                }`}
              >
                <span>🇬🇧</span>
                <span>EN</span>
              </button>

            </div>

            {/* Mobile Consultation Button */}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="cta-btn mt-2 inline-flex items-center justify-center rounded-full px-5 py-3 font-bold"
              style={{
                background: "var(--mint)",
                color: "var(--navy-deep)",
              }}
            >
              {language === "ka" ? "დაჯავშნე კონსულტაცია" : "Book a Consultation"}
            </a>

          </div>
        </div>
      )}
    </header>
  );
}
