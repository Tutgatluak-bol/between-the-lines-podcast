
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
    <main className="bg-cream">

      {/* Introduction Hero */}
      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden px-6 py-24 md:min-h-[720px] md:px-10 md:py-32">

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
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/80">
            The conversations
          </p>

          <h1 className="mt-8 max-w-5xl font-display text-5xl leading-[1.12] text-cream md:text-7xl lg:text-8xl">
            Stories worth
            <span className="text-[#E8C9A5]"> listening to.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-cream/85 md:text-lg md:leading-9">
            Every conversation opens a window into someone's experience,
            ideas and perspective. Explore the conversations of Between
            the Lines.
          </p>

          <Link
            to="/be-a-guest"
            className="mt-9 inline-flex items-center gap-3 bg-cream px-7 py-4 text-sm font-semibold text-dark-brown transition hover:bg-white"
          >
            Be part of a conversation
            <ArrowUpRight size={17} />
          </Link>

          <div className="mt-12 flex items-center gap-4">
            <span className="h-px w-12 bg-cream/60" />
            <p className="text-xs uppercase tracking-[0.2em] text-cream/80">
              Between the Lines Podcast
            </p>
          </div>
        </motion.div>
      </section>

      {/* Featured Episode */}
      <section className="bg-[#EDE2D0] px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">

          <div className="border-b border-dark-brown/15 pb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-coffee">
              Episode 01 · Published
            </p>

            <h2 className="mt-5 font-display text-4xl text-dark-brown md:text-5xl">
              The latest conversation
            </h2>
          </div>

          <div className="mt-12 grid gap-12 md:grid-cols-2 md:items-center">

            {/* Guest Image */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden"
            >
              <img
                src="/images/nelson-kwaje.webp"
                alt="Nelson Kwaje, guest on Between the Lines"
                className="aspect-[4/5] w-full object-cover"
              />

              <div className="absolute bottom-5 left-5 bg-cream px-5 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
                  Featured guest
                </p>
                <p className="mt-1 font-display text-xl text-dark-brown">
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
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-coffee">
                Technology · Entrepreneurship · Leadership
              </p>

              <h3 className="mt-6 font-display text-4xl leading-tight text-dark-brown md:text-5xl">
                Beyond the Professional Title: The Story of Nelson Kwaje
              </h3>

              <p className="mt-7 text-base leading-8 text-dark-brown/70">
                Who is Nelson Kwaje beyond his professional title?

                In this episode, I sit down with Nelson for a meaningful
                conversation about his upbringing, personal journey,
                entry into technology, entrepreneurship, leadership
                and the experiences that have shaped his path.
              </p>

              <p className="mt-5 text-sm leading-7 text-dark-brown/65">
                Founder of Twenty11, Scenius and Alela Technology,
                Nelson shares perspectives that go beyond his
                professional achievements.
              </p>

              {/* Video Link - Add your Facebook URL */}
              <a
                href="https://www.facebook.com/reel/2360863174718419"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex items-center gap-3 bg-dark-brown px-8 py-4 text-sm font-semibold text-cream transition hover:bg-coffee"
              >
                <PlayCircle size={19} />
                Watch Full Episode
                <ArrowUpRight size={17} />
              </a>

              <div className="mt-8 flex items-center gap-3 text-coffee">
                <Headphones size={19} />
                <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                  Between the Lines Podcast
                </span>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="px-6 py-24 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">

          <div>
            <Mic2 size={30} strokeWidth={1.3} className="text-coffee" />

            <h2 className="mt-7 font-display text-4xl leading-tight text-dark-brown md:text-5xl">
              Every story has a perspective worth hearing.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-dark-brown/65">
              Between the Lines creates space for meaningful
              conversations with individuals whose experiences,
              ideas and journeys offer something valuable to share.
            </p>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-coffee">
              Starting in Juba. Connecting stories beyond borders.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
