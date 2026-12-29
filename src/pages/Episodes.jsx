
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Headphones,
  Mic2,
  PlayCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Episodes() {
  return (
    <main className="w-full overflow-x-clip bg-cream">

      {/* Introduction Hero */}
      <section className="relative isolate flex min-h-[520px] items-center overflow-hidden px-4 py-20 min-[375px]:px-5 sm:min-h-[600px] sm:px-6 sm:py-24 md:min-h-[720px] md:px-10 md:py-32">

        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/host-portrait-2.webp')",
            backgroundPosition: "center 35%",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-dark-brown/70" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto w-full max-w-7xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/80 sm:text-sm sm:tracking-[0.3em]">
            The conversations
          </p>

          <h1 className="mt-6 max-w-5xl font-display text-4xl leading-[1.12] text-cream min-[375px]:text-5xl sm:mt-8 sm:text-6xl md:text-7xl lg:text-8xl">
            Stories worth
            <span className="text-[#E8C9A5]"> listening to.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-cream/85 sm:mt-8 sm:text-lg sm:leading-9">
            Every conversation opens a window into someone's experience,
            ideas and perspective. Explore the conversations of Between
            the Lines.
          </p>

          <Link
            to="/be-a-guest"
            className="mt-8 inline-flex min-h-12 max-w-full items-center justify-center gap-2 bg-cream px-5 py-4 text-sm font-semibold text-dark-brown transition hover:bg-white sm:mt-9 sm:px-7 sm:text-base"
          >
            Be part of a conversation
            <ArrowUpRight size={18} className="shrink-0" />
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-3 sm:mt-12 sm:gap-4">
            <span className="h-px w-10 shrink-0 bg-cream/60 sm:w-12" />
            <p className="text-xs uppercase tracking-[0.15em] text-cream/80 sm:text-sm sm:tracking-[0.2em]">
              Between the Lines Podcast
            </p>
          </div>
        </motion.div>
      </section>

      {/* Featured Episode */}
      <section className="bg-[#EDE2D0] px-4 py-16 min-[375px]:px-5 sm:px-6 sm:py-20 md:px-10 md:py-32">

        <div className="mx-auto max-w-7xl">

          <div className="border-b border-dark-brown/15 pb-7 sm:pb-8">

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coffee sm:text-sm sm:tracking-[0.3em]">
              Episode 01 · Published
            </p>

            <h2 className="mt-4 font-display text-3xl leading-tight text-dark-brown sm:mt-5 sm:text-4xl md:text-5xl">
              The latest conversation
            </h2>

          </div>

          <div className="mt-9 grid min-w-0 gap-9 sm:mt-12 sm:gap-12 md:grid-cols-2 md:items-center">

            {/* Guest Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative min-w-0 overflow-hidden"
            >

              <img
                src="/guests/nelson-kwaje.webp"
                alt="Nelson Kwaje, guest on Between the Lines"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-center"
              />

              <div className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] bg-cream px-4 py-3 sm:bottom-5 sm:left-5 sm:px-5 sm:py-3">

                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-coffee sm:tracking-[0.2em]">
                  Featured guest
                </p>

                <p className="mt-1 font-display text-lg text-dark-brown sm:text-xl">
                  Nelson Kwaje
                </p>

              </div>

            </motion.div>

            {/* Episode Information */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="min-w-0"
            >

              <p className="text-xs font-semibold uppercase leading-6 tracking-[0.15em] text-coffee sm:text-sm sm:tracking-[0.2em]">
                Technology · Entrepreneurship · Leadership
              </p>

              <h3 className="mt-5 font-display text-3xl leading-tight text-dark-brown min-[375px]:text-4xl sm:mt-6 md:text-5xl">
                Beyond the Professional Title: The Story of Nelson Kwaje
              </h3>

              <p className="mt-6 text-base leading-7 text-dark-brown/75 sm:mt-7 sm:leading-8">
                Who is Nelson Kwaje beyond his professional title?

                In this episode, I sit down with Nelson for a meaningful
                conversation about his upbringing, personal journey,
                entry into technology, entrepreneurship, leadership
                and the experiences that have shaped his path.
              </p>

              <p className="mt-5 text-base leading-7 text-dark-brown/70">
                Founder of Twenty11, Scenius and Alela Technology,
                Nelson shares perspectives that go beyond his
                professional achievements.
              </p>

              {/* Video Link */}
              <a
                href="https://www.facebook.com/reel/2360863174718419"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 max-w-full flex-wrap items-center justify-center gap-2 bg-dark-brown px-5 py-4 text-sm font-semibold text-cream transition hover:bg-coffee sm:mt-9 sm:gap-3 sm:px-8 sm:text-base"
              >
                <PlayCircle size={19} className="shrink-0" />
                Watch Full Episode
                <ArrowUpRight size={18} className="shrink-0" />
              </a>

              <div className="mt-7 flex flex-wrap items-center gap-3 text-coffee sm:mt-8">

                <Headphones size={19} className="shrink-0" />

                <span className="text-xs font-semibold uppercase tracking-[0.15em] sm:text-sm sm:tracking-[0.2em]">
                  Between the Lines Podcast
                </span>

              </div>

            </motion.div>

          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="px-4 py-16 min-[375px]:px-5 sm:px-6 sm:py-20 md:px-10 md:py-28">

        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 md:grid-cols-2 md:items-center">

          <div>

            <Mic2
              size={30}
              strokeWidth={1.3}
              className="text-coffee"
            />

            <h2 className="mt-6 font-display text-3xl leading-tight text-dark-brown min-[375px]:text-4xl sm:mt-7 md:text-5xl">
              Every story has a perspective worth hearing.
            </h2>

          </div>

          <div>

            <p className="text-base leading-7 text-dark-brown/75 sm:leading-8">
              Between the Lines creates space for meaningful
              conversations with individuals whose experiences,
              ideas and journeys offer something valuable to share.
            </p>

            <p className="mt-6 text-xs font-semibold uppercase leading-6 tracking-[0.15em] text-coffee sm:text-sm sm:tracking-[0.2em]">
              Starting in Juba. Connecting stories beyond borders.
            </p>

          </div>

        </div>
      </section>

    </main>
  );
}
