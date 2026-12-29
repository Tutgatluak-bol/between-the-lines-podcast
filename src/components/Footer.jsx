
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone, Mail } from "lucide-react";
import { navigation } from "../data/navigation";

export default function Footer() {
  return (
    <footer className="w-full overflow-hidden bg-dark-brown px-4 py-12 text-cream min-[375px]:px-5 sm:px-6 sm:py-14 md:px-10 md:py-16">

      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 border-b border-cream/15 pb-10 sm:gap-12 sm:pb-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div className="min-w-0">

            <Link
              to="/"
              className="inline-block font-display text-2xl font-semibold leading-tight min-[375px]:text-3xl"
            >
              Between the Lines.
            </Link>

            <p className="mt-5 max-w-sm text-base leading-7 text-cream/70">
              Beyond the title. Behind the story. Conversations exploring
              the people, journeys and ideas shaping technology and business.
            </p>

            <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-cream/70 sm:text-sm">
              One conversation at a time.
            </p>

          </div>

          {/* Explore */}
          <div className="min-w-0">

            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em]">
              Explore
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 sm:gap-y-5">

              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="break-words text-base leading-relaxed text-cream/70 transition-colors duration-200 hover:text-cream"
                >
                  {item.name}
                </Link>
              ))}

            </div>

          </div>

          {/* Contact */}
          <div className="min-w-0">

            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em]">
              Start a conversation
            </h3>

            <p className="text-base leading-7 text-cream/70">
              Have a story, an idea or a collaboration in mind?
              We'd love to hear from you.
            </p>

            <div className="mt-6 flex flex-col items-start gap-5">

              <Link
                to="/contact"
                className="inline-flex min-h-10 items-center gap-2 text-base font-medium text-cream transition hover:text-white"
              >
                Get in touch
                <ArrowUpRight size={18} />
              </Link>

              <a
                href="tel:+211923482721"
                className="inline-flex min-h-10 max-w-full items-center gap-3 text-base text-cream/70 transition hover:text-cream"
              >
                <Phone size={18} className="shrink-0" />
                <span>+211 923 482 721</span>
              </a>

              <a
                href="mailto:hello@betweenthelinesafrica.com"
                className="inline-flex min-h-10 max-w-full items-start gap-3 break-all text-base leading-6 text-cream/70 transition hover:text-cream"
              >
                <Mail size={18} className="mt-1 shrink-0" />
                <span>hello@betweenthelinesafrica.com</span>
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61596471797746"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 text-base text-cream/70 transition hover:text-cream"
              >
                Facebook
                <ArrowUpRight size={16} />
              </a>

            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col gap-4 pt-7 text-sm leading-6 text-cream/60 sm:pt-8 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} Between the Lines. All rights reserved.
          </p>

          <p className="max-w-xl md:text-right">
            Starting in Juba, South Sudan. Connecting stories beyond borders.
          </p>

        </div>

      </div>
    </footer>
  );
}
