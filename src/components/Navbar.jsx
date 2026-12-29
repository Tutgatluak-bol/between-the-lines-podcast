
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navigation } from "../data/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyles = ({ isActive }) =>
    `text-sm transition-colors duration-200 ${
      isActive
        ? "font-semibold text-coffee"
        : "text-dark-brown/75 hover:text-coffee"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-dark-brown/10 bg-cream">

      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-3 min-[375px]:px-4 sm:h-20 sm:px-6 lg:px-10">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 shrink items-center"
        >
          <img
            src="/logo/between-the-lines-logo.png"
            alt="Between the Lines"
            className="h-10 w-auto max-w-[165px] object-contain min-[375px]:h-11 sm:h-14 sm:max-w-none"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={linkStyles}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <Link
          to="/be-a-guest"
          className="hidden shrink-0 items-center gap-2 rounded-sm bg-dark-brown px-4 py-3 text-sm font-medium text-cream transition hover:bg-coffee xl:px-5 lg:flex"
        >
          Be a Guest
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm text-dark-brown transition-colors hover:bg-dark-brown/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coffee lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-dark-brown/10 bg-cream lg:hidden"
          >
            <div className="flex max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto overscroll-contain px-4 py-3 min-[375px]:px-5 sm:px-6 sm:py-5">

              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `min-h-12 border-b border-dark-brown/10 py-3.5 text-sm transition-colors ${
                      isActive
                        ? "font-semibold text-coffee"
                        : "text-dark-brown/80 hover:text-coffee"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <Link
                to="/be-a-guest"
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-sm bg-dark-brown px-5 py-3.5 text-sm font-medium text-cream transition hover:bg-coffee"
              >
                Be a Guest
                <ArrowUpRight size={16} />
              </Link>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
