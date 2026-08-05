import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/cn";
import { Wordmark } from "@/components/ui/Wordmark";
import { company } from "@/data/company";

const links = [
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/quality", label: "Quality" },
  { to: "/contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // The home hero is dark, so the bar starts inverted there and only takes on
  // a surface once the visitor has scrolled off it.
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // A locked body behind the mobile sheet, restored exactly as found.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-spec focus:text-bone-bright focus:uppercase"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-out-expo)]",
          overHero
            ? "surface-ink text-bone"
            : "border-b border-ink/10 bg-bone/85 text-ink backdrop-blur-xl",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-8 md:h-20">
          <Link
            to="/"
            className="text-lg tracking-tight md:text-xl"
            aria-label={`${company.name} — home`}
          >
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    "group relative font-mono text-spec uppercase tracking-[0.11em] transition-opacity",
                    isActive ? "opacity-100" : "opacity-60 hover:opacity-100",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        "absolute -bottom-1.5 left-0 h-px w-full origin-left bg-current transition-transform duration-400 ease-[var(--ease-out-expo)]",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-6 md:flex">
            <span className="font-mono text-spec-sm uppercase opacity-45">
              {company.certification}
            </span>
            <a
              href={company.phoneHref}
              className="font-mono text-spec tracking-tight tabular-nums transition-opacity hover:opacity-70"
            >
              {company.phone}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-100 -mr-2 flex size-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={cn(
                "block h-px w-5 bg-current transition-transform duration-300",
                open && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-px w-5 bg-current transition-transform duration-300",
                open && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="surface-ink fixed inset-0 z-60 flex flex-col justify-between bg-ink px-(--spacing-gutter) pt-28 pb-12 text-bone md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, duration: 0.5 }}
                >
                  <NavLink
                    to={link.to}
                    className="rule flex items-baseline justify-between border-b py-5 font-display text-display-sm"
                  >
                    {link.label}
                    <span className="font-mono text-spec-sm opacity-40">
                      0{i + 1}
                    </span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="font-mono text-spec-sm uppercase opacity-60">
              <p>{company.certificationLong}</p>
              <a href={company.phoneHref} className="mt-2 block tracking-tight">
                {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="block lowercase">
                {company.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
