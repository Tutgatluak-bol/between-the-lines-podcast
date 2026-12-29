
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Users,
  Mic2,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import guests from "../data/guests";

const heroImages = [
  "/images/guest-cover-by-host.png",
  "/images/guest-hero-2.webp",
  "/images/guest-hero-3.webp",
  "/images/guest-hero-4.webp",
  "/images/guest-hero-5.webp",
];

const guestTypes = [
  {
    title: "Entrepreneurs",
    description:
      "People turning ideas into businesses, creating opportunities and learning through experience.",
  },
  {
    title: "Technology Professionals",
    description:
      "Developers, engineers, IT specialists, and professionals building solutions through technology.",
  },
  {
    title: "Founders and Creators",
    description:
      "People building products, communities, platforms, and creative projects.",
  },
  {
    title: "Designers",
    description:
      "Creative minds shaping digital experiences, visual identities, and meaningful ideas.",
  },
  {
    title: "Business Professionals",
    description:
      "People working across business, sales, marketing, and other professional fields.",
  },
  {
    title: "Emerging Talent",
    description:
      "Aspiring professionals with interesting journeys, lessons, and experiences to share.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Guests() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Automatically change the hero image every five seconds.
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="w-full overflow-hidden bg-[#FDF6E9] text-[#3E2A1A]">

      {/* HERO WITH IMAGE SLIDESHOW */}
      <section className="relative isolate flex min-h-[580px] items-center overflow-hidden bg-[#3E2A1A] px-4 py-24 text-[#FDF6E9] sm:min-h-[620px] sm:px-6 sm:py-28 md:min-h-[720px] md:px-12 md:py-36">

        {/* Slideshow backgrounds */}
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.2,
              ease: "easeInOut",
            }}
            className="absolute inset-0 -z-20 bg-cover bg-center"
            style={{
              backgroundImage: `url('${heroImages[currentSlide]}')`,
              backgroundPosition: "center 35%",
            }}
          />
        </AnimatePresence>

        {/* Dark overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#24170F]/90 via-[#3E2A1A]/70 to-[#3E2A1A]/35" />

        <div className="mx-auto w-full max-w-7xl">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <span className="mb-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E9C9A5] sm:mb-6 sm:text-xs sm:tracking-[0.3em]">
              <span className="h-px w-8 bg-[#E9C9A5]" />
              The people behind the stories
            </span>

            <h1 className="font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl md:text-7xl lg:text-8xl">
              Every journey
              <br />
              has a <span className="italic text-[#D5AE86]">story.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#FDF6E9]/85 sm:mt-8 sm:text-base sm:leading-8 md:text-lg">
              Behind every achievement is a journey filled with decisions,
              challenges, lessons, and experiences. We bring those stories
              closer through honest conversations with the people living them.
            </p>

            {/* Slideshow indicators */}
            <div
              className="mt-9 flex items-center gap-3"
              aria-label="Choose hero background image"
            >
              {heroImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={
                    currentSlide === index ? "true" : undefined
                  }
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "w-9 bg-[#E9C9A5]"
                      : "w-2 bg-[#FDF6E9]/50 hover:bg-[#FDF6E9]"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED GUESTS */}
      <section className="px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 md:flex-row md:items-end"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A7555] sm:text-xs sm:tracking-[0.3em]">
                Conversations worth hearing
              </span>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-6xl">
                Meet our guests
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#6B4A2F] sm:text-base">
              Different backgrounds. Different experiences. One shared space
              for meaningful conversations.
            </p>
          </motion.div>

          <div className="space-y-16 sm:space-y-20 md:space-y-28">
            {guests.map((guest, index) => {
              const reverse = index % 2 !== 0;

              return (
                <motion.article
                  key={guest.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeUp}
                  transition={{ duration: 0.7 }}
                  className="grid min-w-0 items-center gap-8 border-b border-[#6B4A2F]/15 pb-12 last:border-b-0 last:pb-0 sm:pb-16 md:grid-cols-2 md:gap-14"
                >
                  {/* GUEST IMAGE */}
                  <div
                    className={`group relative min-w-0 ${
                      reverse ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#E9DCC9]">
                      {guest.image ? (
                        <img
                          src={guest.image}
                          alt={guest.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <Users
                            size={64}
                            strokeWidth={1}
                            className="text-[#9A7555]"
                          />
                        </div>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#3E2A1A]/40 via-transparent to-transparent opacity-70" />

                      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white sm:bottom-6 sm:left-6 sm:text-xs sm:tracking-[0.2em]">
                        <Mic2 size={15} />
                        Between the Lines
                      </div>
                    </div>

                    <div className="absolute -bottom-2 -right-2 -z-10 h-full w-full border border-[#9A7555]/40 sm:-bottom-3 sm:-right-3" />
                  </div>

                  {/* GUEST INFORMATION */}
                  <div
                    className={`flex min-w-0 flex-col justify-center ${
                      reverse ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <span className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A7555] sm:mb-5 sm:text-xs sm:tracking-[0.25em]">
                      Featured guest
                    </span>

                    <h3 className="break-words font-serif text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                      {guest.name}
                    </h3>

                    {guest.organization && (
                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4A2F] sm:text-sm sm:tracking-[0.12em]">
                        {guest.organization}
                      </p>
                    )}

                    {guest.role && (
                      <p className="mt-2 text-sm text-[#9A7555]">
                        {guest.role}
                      </p>
                    )}

                    <div className="my-6 h-px w-16 bg-[#9A7555] sm:my-7" />

                    <p className="max-w-xl text-sm leading-7 text-[#6B4A2F] sm:text-base sm:leading-8">
                      {guest.bio}
                    </p>

                    {guest.achievements?.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
                        {guest.achievements.map((achievement, i) => (
                          <span
                            key={i}
                            className="max-w-full break-words border border-[#6B4A2F]/20 px-3 py-2 text-xs font-medium text-[#6B4A2F] sm:px-4"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {guests.length === 0 && (
            <div className="border border-[#6B4A2F]/15 px-5 py-14 text-center sm:px-6 sm:py-16">
              <Mic2
                size={36}
                strokeWidth={1}
                className="mx-auto mb-5 text-[#9A7555]"
              />

              <h3 className="font-serif text-2xl">
                New conversations are coming.
              </h3>

              <p className="mt-3 text-sm text-[#6B4A2F]">
                We are preparing stories worth sharing. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="bg-[#3E2A1A] px-4 py-20 text-[#FDF6E9] sm:px-6 sm:py-24 md:px-12 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center md:gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C7A783] sm:text-xs sm:tracking-[0.3em]">
              Our philosophy
            </span>

            <h2 className="mt-6 font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">
              Beyond the title.
              <br />
              <span className="italic text-[#C7A783]">
                Behind the story.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-5 text-sm leading-7 text-[#FDF6E9]/75 sm:space-y-6 sm:text-base sm:leading-8"
          >
            <p>
              We believe that a professional title only tells part of a
              person's story. There is much more behind the work people do and
              the success others see.
            </p>

            <p>
              Between the Lines creates room for honest, one-on-one
              conversations about the real experiences behind professional
              journeys: the struggles, turning points, lessons, and decisions
              that shape people.
            </p>

            <p>
              Our goal is simple: to make these experiences accessible,
              relatable, and valuable to people finding their own paths.
            </p>
          </motion.div>
        </div>
      </section>

      {/* WHO WE WELCOME */}
      <section className="px-4 py-20 sm:px-6 sm:py-24 md:px-12 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A7555] sm:text-xs sm:tracking-[0.3em]">
              Different paths, meaningful stories
            </span>

            <h2 className="mt-5 font-serif text-3xl sm:text-4xl md:text-6xl">
              Who we welcome
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#6B4A2F] sm:mt-6 sm:text-base sm:leading-8">
              We welcome people from different professional backgrounds and
              stages of their journeys. What matters most is having a genuine
              experience and a story worth sharing.
            </p>
          </div>

          <div className="mt-10 grid gap-px bg-[#6B4A2F]/15 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {guestTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-[#FDF6E9] p-6 transition-colors duration-300 hover:bg-[#F3E7D6] sm:p-8 md:p-10"
              >
                <Sparkles
                  size={21}
                  strokeWidth={1.4}
                  className="mb-6 text-[#9A7555] transition-transform duration-300 group-hover:rotate-12 sm:mb-8"
                />

                <h3 className="font-serif text-2xl">{type.title}</h3>

                <p className="mt-4 text-sm leading-7 text-[#6B4A2F]">
                  {type.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GUEST INVITATION */}
      <section className="px-4 pb-20 sm:px-6 sm:pb-24 md:px-12 md:pb-32">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-7xl overflow-hidden bg-[#E9DCC9] px-6 py-14 sm:px-8 sm:py-16 md:px-16 md:py-24"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#6B4A2F]/15" />
          <div className="pointer-events-none absolute -right-8 -top-8 h-52 w-52 rounded-full border border-[#6B4A2F]/15" />

          <div className="relative z-10 max-w-3xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A7555] sm:text-xs sm:tracking-[0.3em]">
              Your story matters
            </span>

            <h2 className="mt-5 font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">
              Have a story
              <br />
              worth sharing?
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#6B4A2F] sm:mt-6 sm:text-base sm:leading-8">
              We would love to hear from you. If you have experiences,
              insights, and lessons that could inspire or help others, let's
              have a conversation.
            </p>

            <Link
              to="/be-a-guest"
              className="group mt-8 inline-flex min-h-12 items-center gap-4 bg-[#3E2A1A] px-6 py-4 text-sm font-semibold text-[#FDF6E9] transition-colors duration-300 hover:bg-[#6B4A2F] sm:mt-9 sm:px-7"
            >
              Become a guest
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
