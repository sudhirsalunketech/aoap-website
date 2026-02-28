/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import Link from "next/link";

type FAQ = { q: string; a: string };

const relatedBlogs = [
  {
    id: 1,
    image: "/images/blog-details-images/family-trip.png",
    category: "Family Trips",
    title: "How to Choose a Kid-Friendly Adventure Resort",
    description:
      "Learn how to find the perfect adventure destination that balances safety, excitement and comfort for the whole family.",
    link: "/blog-details",
  },
  {
    id: 2,
    image: "/images/blog-details-images/swimming-pool.png",
    category: "Family Trips",
    title: "Best Resorts With Pools for Kids",
    description:
      "Discover family-friendly resorts that feature pools, lazy rivers and water fun for every age.",
    link: "/blog-details",
  },
  {
    id: 3,
    image: "/images/blog-details-images/park-view.png",
    category: "Family Trips",
    title: "Top Outdoor Adventures for Families",
    description:
      "From trail rides to outdoor parks, explore the best experiences that bring families together.",
    link: "/blog-details",
  },
];

/* ---------------- FAQ ---------------- */

const FAQS: FAQ[] = [
  {
    q: "What makes an adventure outdoor resort healthier than a regular resort?",
    a: "Built-in nature exposure, consistent movement, and genuine social connection — all without losing the comfort and convenience that make vacations actually relaxing.",
  },
  {
    q: "Are these trips family-friendly and beginner-friendly?",
    a: "Absolutely. All-abilities guidance means instructors adapt to your skill level, graded terrain ensures you start at appropriate difficulty and progress naturally.",
  },
  {
    q: "What activities actually stimulate kids' bodies and minds?",
    a: "Side-by-side rides, ropes courses, RC track racing, scenic loops, and pool play provide movement + coordination + social interaction.",
  },
  {
    q: "Why choose this over a passive vacation?",
    a: "Active, shared experiences consistently beat screens and sedentary time for mood improvement, focus enhancement, and family connection.",
  },
];

const toc = [
  { id: "intro", label: "Overview – Introduction" },
  { id: "resorts", label: "The Best All Inclusive Resorts for Families" },
  { id: "gearheads", label: "Even More Reasons Adventure Resorts Are Perfect" },
  { id: "why-popular", label: "Why Family Adventure Resorts Are Popular" },
  { id: "amenities", label: "Resort Amenities" },
  { id: "expert", label: "Expert Insight" },
  { id: "faq", label: "FAQs" },
];

export default function BlogArticlePage() {
  const isMobile = useMobile() ?? false;
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    let lastY = 0;
    let ticking = false;
    const SCROLL_THRESHOLD = 80;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;

          if (currentY < SCROLL_THRESHOLD) {
            setShowNavbar(true);
          } else {
            setShowNavbar(currentY < lastY);
          }

          lastY = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-800 relative">
      <div
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="relative w-full bg-white shadow-none rounded-xl">
          <div className="absolute bottom-0 left-4 right-4 bg-gray-border-light rounded-xl" />

          <div className="w-full h-16 md:h-20 lg:h-24 [&_*]:!text-black">
            <MainNavBar
              isMobile={isMobile}
              isScrolledPastGearhead={true}
              bookingCTAConfig={{
                text: "Book My Experience",
                bgColor: "var(--blog-orange)",
              }}
              onOpenMobileMenu={() => {}}
            />
          </div>
        </div>
      </div>

      <div className="h-16 md:h-20 lg:h-24" />
      <section className="w-full bg-white border-b-0">
        <div className="w-full flex justify-center">
          <div className="w-full max-w-4xl px-3 sm:px-4 md:px-5 lg:px-6 pt-3 sm:pt-4 md:pt-5 lg:pt-6 pb-6 sm:pb-8 md:pb-10 lg:pb-12 text-left">
            <nav
              aria-label="Breadcrumb"
              className="-mt-1 mb-3 sm:mb-4 md:mb-8 lg:mb-20 flex items-center gap-1 sm:gap-1.5 md:gap-2 lg:gap-2.5 text-[10px] sm:text-xs tracking-tight text-gray-400 flex-wrap"
            >
              <Link
                href="/blogs"
                className="flex items-center gap-1 sm:gap-1.5"
              >
                <Image
                  src="/images/blog-details-images/arrow-back.png"
                  alt="Back"
                  width={14}
                  height={14}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
                <span className="hover:text-gray-500 cursor-pointer">Back</span>
              </Link>

              <span className="text-gray-300">›</span>

              <Link href="/" className="hover:text-gray-500 cursor-pointer">
                Home
              </Link>

              <span className="text-gray-300">›</span>

              <Link
                href="/blogs"
                className="hover:text-gray-500 cursor-pointer"
              >
                Blogs
              </Link>

              <span className="text-gray-300">›</span>

              <span className="text-gray-text-dark font-medium">
                Blog Detail
              </span>
            </nav>

            <h1 className="mx-auto max-w-4xl text-center text-lg sm:text-xl md:text-2xl lg:text-3xl leading-tight font-semibold text-gray-text-secondary mt-3 sm:mt-4 md:mt-5 lg:mt-6 px-2 sm:px-0">
              Why Outdoor Adventures for Families Could Work
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>Better Than Therapy
            </h1>

            <div className="mt-2.5 sm:mt-3 md:mt-4 flex justify-center items-center gap-1.5 sm:gap-2 md:gap-3 text-[10px] sm:text-xs text-gray-400 flex-wrap">
              <span>NOV 14, 2025</span>
              <span>•</span>
              <span>9 MIN READ</span>
              <span>•</span>

              <Link
                href={`/blogs?category=family-trips`}
                className="no-underline text-inherit"
              >
                <span
                  className="
                    inline-flex
                    items-center
                    justify-center
                    bg-[#FFF3E5]
                    rounded-full
                    px-3 sm:px-4 md:px-5
                    py-1.5 sm:py-2
                    text-xs sm:text-sm
                    font-semibold
                    leading-none
                    text-[#F7931E]
                  "
                >
                  {" "}
                  Family Trips
                </span>
              </Link>
            </div>

            <div className="mt-3 sm:mt-4 md:mt-5 lg:mt-6 flex justify-center gap-1.5 sm:gap-2 md:gap-3 flex-wrap">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:shadow-md transition"
              >
                <Image
                  src="/images/blog-details-images/twitter-icon.png"
                  alt="X"
                  width={14}
                  height={14}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:shadow-md transition"
              >
                <Image
                  src="/images/blog-details-images/linkedin-icon.png"
                  alt="LinkedIn"
                  width={14}
                  height={14}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
              </a>

              <a
                href="https://www.facebook.com/aoapark/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:shadow-md transition"
              >
                <Image
                  src="/images/blog-details-images/facebook-icon.png"
                  alt="Facebook"
                  width={14}
                  height={14}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
              </a>

              <a
                href="https://www.instagram.com/aoapoffroad2/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:shadow-md transition"
              >
                <Image
                  src="/images/blog-details-images/instagram-icon.png"
                  alt="Instagram"
                  width={14}
                  height={14}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
              </a>

              <button
                onClick={() =>
                  navigator.clipboard.writeText(window.location.href)
                }
                className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:shadow-md transition"
                aria-label="Copy link"
              >
                <Image
                  src="/images/blog-details-images/link-icon.png"
                  alt="Copy link"
                  width={14}
                  height={14}
                  className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                />
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-center px-3 sm:px-4 md:px-0">
          <div className="w-full max-w-4xl h-0.5 bg-blog-orange/40" />
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8 lg:py-12">
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 md:gap-8 lg:gap-10">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 md:top-32 lg:top-36 w-full lg:w-64 font-inter">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Table of Contents
              </h2>

              <div className="space-y-4">
                {toc.map((item, index) => {
                  const isActive = false;

                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="group block"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`h-4 w-0.5 rounded-full ${
                            isActive
                              ? "bg-blog-orange-accent"
                              : "bg-transparent"
                          }`}
                        />

                        <div className="flex flex-col w-full">
                          <p className="text-sm leading-5 text-gray-700 group-hover:text-blog-orange-accent">
                            {index + 1}. {item.label}
                          </p>

                          <div className="mt-3 h-0.5 w-full bg-gray-200" />
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </aside>

          <section className="lg:col-span-6 space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-10">
            <section
              id="intro"
              className="max-w-full md:max-w-2xl lg:max-w-3xl mx-auto px-2 sm:px-4 md:px-0"
            >
              <Image
                src="/images/blog-details-images/race-car.png"
                alt="race-car-vehicle"
                width={920}
                height={460}
                className="w-full max-w-full md:max-w-3xl lg:max-w-4xl aspect-[2/1] object-cover rounded-lg sm:rounded-xl md:rounded-2xl mx-auto"
              />

              <div className="h-3 sm:h-2 md:h-3 lg:h-1.5" />

              <div className="max-w-full px-0">
                <div className="text-xs sm:text-sm text-gray-text-secondary leading-[1.5] sm:leading-[1.55]">
                  <p>
                    <span className="font-semibold">Did you know?</span>
                    Families who spend regular time outdoors report 30% lower
                    stress levels and higher life satisfaction than those who
                    don't, according to Stanford's Nature &amp; Health Research.
                  </p>

                  <div className="h-3 md:h-0.5" />

                  <p>
                    Here's the thing though – most people think adventure
                    resorts are just about adrenaline rushes and extreme sports.
                  </p>
                  <p>That completely misses the point.</p>

                  <div className="h-5 md:h-0.5" />

                  <p>
                    The best all inclusive resorts for families are actually
                    nature, movement, and genuine connection packaged in a way
                    that works for real life.
                  </p>

                  <div className="h-1 md:h-0.5" />

                  <p>
                    They're becoming a healthier, more mentally engaging
                    alternative to passive beach vacations where everyone zones
                    out on their phones. This guide shows you how an
                    all-inclusive family adventure delivers calmer nervous
                    systems, sharper minds, and deeper family bonds…
                  </p>

                  <div className="h-1 md:h-0.5" />

                  <p>
                    Without the gear headaches or logistics stress that usually
                    come with outdoor trips.
                  </p>
                </div>
              </div>
            </section>

            <section
              id="resorts"
              className="max-w-full md:max-w-2xl lg:max-w-3xl mx-auto px-2 sm:px-4 md:px-0 space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 text-gray-text-secondary"
            >
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold leading-snug">
                The Best All Inclusive Resorts for Families Do More Than
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>Entertain
              </h2>

              <h3 className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-blog-orange leading-snug">
                Outdoor Adventure Resorts Are More Than Just Thrills
              </h3>
              <div className="h-2 sm:h-1 md:h-0.5" />

              <p className="text-xs sm:text-sm leading-relaxed">
                Today's adventure resorts have evolved way beyond the rugged
                camping experiences of the past. Modern luxury family all
                inclusive resorts combine guided outdoor activities, genuine
                nature immersion, and white-glove comfort — so families get all
                the mental and physical benefits without the logistics tax that
                usually makes these trips exhausting.
              </p>

              <p className="text-xs sm:text-sm leading-relaxed">
                Think of it as the wellness retreat you'd actually want to
                attend, minus the meditation sessions that make your kids
                squirm.
              </p>
              <div className="h-2 sm:h-1 md:h-0.5" />

              <h4 className="text-xs sm:text-sm md:text-base font-semibold text-blog-orange">
                The brain benefits here are real and backed by science:
              </h4>
              <div className="h-2 sm:h-1 md:h-0.5" />

              <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 sm:space-y-2 text-xs sm:text-sm leading-relaxed">
                <li>
                  Outdoor movement naturally boosts mood through endorphin
                  release and vitamin D absorption.
                </li>
                <li>
                  Navigating varied terrain and learning new skills stimulates
                  focus, coordination, and problem-solving in ways screen time
                  never could.
                </li>
                <li>
                  Shared challenges strengthen social bonds — when your family
                  conquers a trail together, you're not just making memories,
                  you're literally building neural pathways associated with
                  trust and cooperation.
                </li>
              </ul>
              <div className="h-2 sm:h-1 md:h-0.5" />

              <h4 className="text-xs sm:text-sm md:text-base font-semibold text-blog-orange">
                PLUS
              </h4>
              <div className="h-2 sm:h-1 md:h-0.5" />

              <p className="text-xs sm:text-sm leading-relaxed">
                The sensory richness of outdoor environments (wind, sun, dirt,
                engine sounds) provides the kind of stimulation that helps
                anxious brains settle down.
              </p>

              <p className="text-sm leading-relaxed">
                Family-friendly design makes this accessible for everyone.
                Graded trails mean beginners aren't thrown into the deep end,
                all-abilities guidance ensures nobody gets left behind or feels
                incompetent, and predictable safety protocols give parents peace
                of mind.
              </p>

              <p className="text-sm leading-relaxed">
                Built-in recovery amenities like pools, lazy rivers, and cabanas
                prevent burnout when you push too hard. At America's Outdoor
                Adventure Park in Jay, Oklahoma, this plays out across 400+
                acres so every family member finds their challenge sweet spot.
              </p>

              <p className="text-sm leading-relaxed">
                The key insight? Your brain processes novelty and achievement
                differently than passive relaxation. Conquering a new trail
                creates lasting confidence.
              </p>

              <p className="text-sm leading-relaxed">
                Lounging on a beach for a week just makes you temporarily less
                stressed. One sticks with you; the other fades fast.
              </p>
            </section>

            <section
              id="gearheads"
              className="max-w-full md:max-w-2xl lg:max-w-3xl mx-auto mt-4 sm:mt-6 md:mt-10 lg:mt-14 px-2 sm:px-4 md:px-0"
            >
              <Image
                src="/images/blog-details-images/family-in-pool.png"
                alt="family-in-pool"
                width={920}
                height={460}
                className="w-full max-w-full md:max-w-3xl lg:max-w-4xl aspect-[2/1] object-cover rounded-lg sm:rounded-xl md:rounded-2xl mx-auto"
              />

              <h2 className="font-sans text-base sm:text-lg md:text-xl font-bold leading-snug text-gray-text-dark max-w-full md:max-w-xl lg:max-w-2xl mb-3 sm:mb-4 md:mb-6 lg:mb-7">
                Even More Reasons Adventure Resorts Are Perfect for{" "}
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>Gearheads And Families Alike
              </h2>
              <div className="h-2 sm:h-1 md:h-0.5" />

              <div className="text-xs sm:text-sm leading-relaxed text-gray-text-medium max-w-full">
                <p>
                  Here's what cognitive scientists know: cognitive engagement
                  beats couch time every single time.
                </p>

                <div className="h-2 md:h-2.5 lg:h-3" />

                <p>
                  Route-finding, throttle control, reading terrain changes —
                  these are real-time decision-making tasks that activate your
                  prefrontal cortex way more effectively than binge-watching
                  shows or scrolling social media.
                </p>

                <div className="h-2 md:h-2.5 lg:h-3" />

                <p className="text-blog-orange font-medium">
                  Your brain is actually working in healthy ways, not just
                  consuming content.
                </p>

                <div className="h-2 md:h-2.5 lg:h-3" />

                <p>
                  Activities with measurable progress are incredibly motivating,
                  especially for kids and teens who need to see themselves
                  getting better at things.
                </p>

                <div className="h-2 md:h-2.5 lg:h-3" />

                <p>
                  Polaris side-by-side rides across scenic loops, RC track
                  competitions where you can compare lap times, and distinct
                  circuits offering timed runs — all of these create concrete
                  evidence of improvement. And… that dopamine hit from genuine
                  skill development is way healthier than the hollow dopamine
                  hit from video game achievements.
                </p>

                <div className="h-3 md:h-4 lg:h-5" />

                <p className="font-medium text-gray-text-dark">
                  The nervous system balance matters too.
                </p>

                <div className="h-2 md:h-2.5 lg:h-3" />

                <p>
                  Go-hard mornings with intense trail rides or track sessions,
                  followed by recover-well afternoons with cooldown swims,
                  cabana time, and quiet evenings create what researchers call
                  “active recovery.”
                </p>

                <div className="h-2 md:h-2.5 lg:h-3" />

                <p>
                  You're avoiding the overstimulation trap where you push so
                  hard you end up more wired than when you started. AOAP's
                  layout naturally encourages this rhythm — you're not fighting
                  against the schedule to get downtime; it's built into how the
                  day flows.
                </p>
              </div>
            </section>

            <section
              id="why-popular"
              className="max-w-full md:max-w-2xl lg:max-w-3xl mx-auto px-2 sm:px-4 md:px-0 font-sans text-gray-text-secondary"
            >
              <Image
                src="/images/blog-details-images/family-car.png"
                alt="family-car"
                width={920}
                height={460}
                className="w-full max-w-full md:max-w-3xl lg:max-w-4xl aspect-[2/1] object-cover rounded-lg sm:rounded-xl md:rounded-2xl mx-auto"
              />

              <h2 className="text-base sm:text-lg md:text-xl leading-snug font-bold mb-3 sm:mb-4 md:mb-4.5 lg:mb-5">
                Why Family Adventure Outdoor Resorts Are Becoming So Popular
              </h2>
              <div className="h-2 sm:h-1 md:h-0.5" />

              <h3 className="text-[10px] sm:text-xs md:text-sm font-semibold text-blog-orange uppercase tracking-tight mb-2.5 sm:mb-3 md:mb-3.5 lg:mb-4">
                The Reasons Why Parents Are Choosing A Different Kind Of
                Vacation
              </h3>

              <div className="text-xs sm:text-sm leading-relaxed space-y-2.5 sm:space-y-3 md:space-y-3.5 lg:space-y-4">
                <p>
                  Bonding through shared novelty and teamwork creates memories
                  that last way longer than souvenirs, and it produces kids who
                  feel genuinely confident and capable.
                </p>

                <p>
                  When your 10-year-old navigates their first technical trail
                  section successfully, that's not just a fun afternoon — that'
                  s a core memory that shapes how they view challenges for
                  years.
                </p>

                <p>
                  Beach vacations rarely create these milestone moments;
                  adventure vacations are basically built from them.
                </p>
                <div className="h-1 md:h-0.5" />

                <p className="text-blog-orange font-semibold pt-1.5">
                  There's also the attention reset factor.
                </p>
                <div className="h-1 md:h-0.5" />

                <p>
                  Green outdoor settings and hands-on tasks dramatically reduce
                  mental fatigue compared to screens and sedentary days.
                </p>

                <p>
                  Research from the University of Michigan shows that nature
                  exposure restores directed-attention abilities — which is
                  basically your brain's capacity to focus on demanding tasks.
                </p>

                <p>
                  This is why kids come back from adventure trips more able to
                  concentrate on schoolwork, and why parents report feeling
                  mentally sharper after these getaways.
                </p>

                <p>
                  Your family is not just resting — you're actually recharging
                  in a meaningful way.
                </p>
                <div className="h-1 md:h-0.5" />

                <p className="text-blog-orange font-semibold pt-2.5">
                  Safe but Exciting — How Resorts Balance Fun and Comfort
                </p>
                <div className="h-1 md:h-0.5" />

                <p>
                  The safety infrastructure acts as a net for your nervous
                  system — it lets you experience challenge without triggering
                  actual panic.
                </p>

                <p>
                  Professional briefings before activities, graded terrain with
                  clear markers, beginner-friendly guides who actually know how
                  to teach (not just supervise), and properly fitted safety
                  equipment like helmets create challenge without chaos.
                </p>
                <div className="h-1 md:h-0.5" />

                <p className="text-blog-orange font-semibold">
                  Your amygdala (fear center) stays calm enough that your
                  prefrontal cortex (learning center) can actually engage.
                </p>
                <div className="h-2 sm:h-1 md:h-0.5" />

                <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 sm:space-y-2">
                  <li>
                    RC tracks let younger kids experience racing thrills at
                    appropriate speeds
                  </li>
                  <li>
                    Spectator-friendly circuits mean non-participating family
                    members stay connected to the action rather than feeling
                    excluded
                  </li>
                  <li>
                    Research studies show adventure play boosts children's
                    well-being through exactly these kinds of
                    structured-yet-flexible challenge opportunities
                  </li>
                </ul>

                <p>
                  Check out the range of family fun activities available in
                  Oklahoma to understand how these experiences complement rather
                  than compete with each other.
                </p>

                <p className="font-semibold">
                  Ready for a healthier family reset? See what's coming to AOAP
                  and plan your next transformative getaway.
                </p>
              </div>
            </section>

            <section
              id="amenities"
              className="max-w-full md:max-w-2xl lg:max-w-3xl mx-auto px-2 sm:px-4 md:px-0 font-sans text-gray-text-secondary"
            >
              <h2 className="text-base sm:text-lg md:text-xl leading-snug font-bold mb-3 sm:mb-4 md:mb-4.5 lg:mb-5">
                Resort Amenities Catering To Both Thrill-Seekers and Those Who
                Simply Want To "Chill"
              </h2>

              <div className="text-xs sm:text-sm leading-relaxed space-y-2.5 sm:space-y-3 md:space-y-3.5 lg:space-y-4">
                <p className="text-blog-orange font-semibold">
                  Luxury Lodging and Comfortable Cabins
                </p>
                <div className="h-1 md:h-0.5" />

                <p>
                  Sleep quality directly impacts recovery — both physical and
                  mental.
                </p>

                <p>
                  Private, climate-controlled cabins at AOAP, plus
                  group-friendly bunkhouse options and primitive camping for the
                  truly adventurous all serve the same core purpose: giving your
                  nervous system the deep rest it needs.
                </p>

                <p>
                  The roll-out-of-bed proximity to tracks and trails reduces
                  decision fatigue (fewer choices about logistics means more
                  mental energy for actual experiences). When you're not
                  exhausted from coordinating transportation, you actually enjoy
                  the day more.
                </p>

                <div className="h-1 md:h-0.5" />
                <p className="text-blog-orange font-semibold pt-1.5">
                  On-Site Dining and Refreshment Options
                </p>
                <div className="h-1 md:h-0.5" />

                <p>
                  Proper fuel matters for both performance and mood stability.
                </p>

                <p>
                  AOAP's all-you-can-eat dining at The Roadhouse Bar &amp;
                  Grille offers family-friendly, balanced options that keep
                  tummies full (hangry kids are nobody's idea of a good
                  vacation).
                </p>

                <p>
                  Snacks available between sessions prevent energy crashes, BBQ
                  dinners create natural social connection opportunities, and
                  lounge patio spaces give you places to decompress without
                  needing to be “on” all the time.
                </p>

                <p>
                  This isn't about gourmet experiences — it's about removing
                  food stress from the equation so you can focus on connection.
                </p>
                <div className="h-1 md:h-0.5" />

                <p className="text-blog-orange font-semibold pt-1.5">
                  Recreational Facilities for All Ages
                </p>
                <div className="h-1 md:h-0.5" />

                <p>
                  Movement, play, and intentional rest create the rhythm that
                  makes adventure sustainable.
                </p>

                <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 sm:space-y-2">
                  <li>
                    The Resort Pool and Lazy River provides cooling relief and
                    low-impact movement
                  </li>
                  <li>
                    The Playground gives younger kids age-appropriate physical
                    challenges
                  </li>
                  <li>
                    The Professional RC Track engages hand-eye coordination and
                    friendly competition
                  </li>
                  <li>
                    The Drag Strip delivers intensity for those who need it
                  </li>
                  <li>
                    And it is all-inclusive, so there's no “kids asking Dad for
                    money” here!
                  </li>
                </ul>

                <p>
                  The design philosophy centers on balance: structured activity
                  in the mornings when energy peaks, parasympathetic cooldown in
                  the afternoons activating your rest-and-digest nervous system.
                </p>

                <p>
                  This isn't accidental — it's deliberately engineered to
                  prevent the “vacation hangover” where you come home more
                  exhausted than when you left.
                </p>

                <p className="font-semibold">
                  Explore AOAP's comprehensive all-inclusive resort
                  accommodations designed around this wellness rhythm.
                </p>
              </div>
            </section>

            <section
              id="expert"
              className="max-w-full md:max-w-2xl lg:max-w-3xl mx-auto px-2 sm:px-4 md:px-0 font-sans text-gray-text-secondary"
            >
              <h2 className="text-base sm:text-lg md:text-xl leading-snug font-bold mb-3 sm:mb-4 md:mb-4.5 lg:mb-5">
                Expert Insight: Why Outdoor Adventure Is the Smarter Family
                Getaway
              </h2>
              <div className="h-2 sm:h-1 md:h-0.5" />

              <div className="text-xs sm:text-sm leading-relaxed space-y-2.5 sm:space-y-3 md:space-y-3.5 lg:space-y-4">
                <p>
                  “Families don't just need time off — they need time that
                  actually restores them,” explains Michael Hyams, co-owner of
                  AOAP and veteran of two decades running 12 resorts including
                  the three-time Best of Branson winner Branson Cedars Resort.
                </p>

                <p>
                  By combining movement, sunlight, and shared challenges,
                  outdoor adventure resorts deliver genuine mood lift and
                  improved focus without sacrificing the comfort families need.
                </p>

                <p>
                  Hyams bridges a crucial gap in how people think about
                  vacations:
                </p>

                <p>
                  It's not therapy — you don't need a couch or a diagnosis. It's
                  a practical, repeatable reset that modern families can
                  actually use. When parents tell us their kids are calmer and
                  more focused for weeks after their visit, or that they
                  reconnected with their teenager for the first time in months
                  over a shared trail challenge, that's not accidental.
                </p>

                <p>
                  We're tapping into how human brains and bodies are wired to
                  function best.
                </p>

                <p>
                  The adventure outdoor resorts model works because it
                  acknowledges that rest and challenge aren't opposites — they'
                  re complementary. You need both for genuine restoration.
                </p>

                <p>
                  That's why luxury family all inclusive resorts deliver
                  something that passive vacations simply can't match.
                </p>
              </div>
              <div className="h-4 md:h-5 lg:h-7" />

              <h3 className="text-xs sm:text-sm md:text-base font-bold text-blog-orange leading-snug">
                Final Words — So… Should You Take Your Family To An Outdoor
                Adventure Resort This Year?
              </h3>

              <div className="h-2.5 sm:h-3 md:h-3.5 lg:h-4" />

              <div className="text-xs sm:text-sm leading-relaxed space-y-2.5 sm:space-y-3 md:space-y-3.5 lg:space-y-4">
                <p>Depends. Do you want to…?</p>
                <div className="h-2 sm:h-1 md:h-0.5" />

                <ul className="list-disc pl-3.5 sm:pl-4 md:pl-5 space-y-1 sm:space-y-1 md:space-y-1.5">
                  <li>Trade passive downtime for energizing play</li>
                  <li>Replace stress with shared accomplishment</li>
                  <li>Handle stress better when you return home</li>
                  <li>Show your kids they can tackle hard things</li>
                  <li>Learn you're more capable than you thought</li>
                  <li>Your family learns how to work well together</li>
                </ul>
                <div className="h-1 md:h-0.5" />

                <p>
                  Listen: regular resorts give you temporary relief from
                  demands. An outdoor adventure resort does a lot more.
                </p>

                <p>
                  The emotional takeaway? Less doom-scrolling, more dirt-grins.
                  Less “we need a vacation from our vacation,” more “when can we
                  go back?”
                </p>

                <p>
                  The best all inclusive resorts for families understand:
                  <br />
                  The future of family travel isn't about escapism — it's about
                  growth, connection, and health delivered in ways that feel fun
                  rather than effortful.
                </p>
                <div className="h-1 md:h-0.5" />

                <p className="font-semibold">
                  Experience outdoor luxury that actually makes you feel good.
                  Book Your Adventure Call today.
                </p>
              </div>
            </section>

            <FAQSection id="faq" faqs={FAQS} />

            <AuthorCard
              name="Marcus Wiesner"
              role="Travel Writer"
              avatar="/images/blog-details-images/author.png"
            />
          </section>

          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 h-screen overflow-y-auto rounded-2xl bg-white p-4 [scrollbar-width:none] [-ms-overflow-style:none]">
              <div className="no-scrollbar h-full">
                <h3 className="mb-6 text-base font-semibold text-gray-500">
                  Related Blogs
                </h3>

                <div className="space-y-6 md:space-y-8 lg:space-y-10">
                  {relatedBlogs.map((blog) => (
                    <div key={blog.id} className="group">
                      <div className="mb-4 overflow-hidden rounded-xl">
                        <Image
                          src={blog.image}
                          alt={blog.title}
                          width={340}
                          height={170}
                          className="w-full h-32 md:h-36 lg:h-40 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <Link
                        href={`/blogs?category=family-trips`}
                        className="mb-2 inline-block no-underline"
                      >
                        <span
                          className="
                            inline-flex
                            items-center
                            justify-center
                            bg-[#FFF3E5]
                            rounded-full
                            px-3 sm:px-4 md:px-5
                            py-1.5 sm:py-2
                            text-xs sm:text-sm
                            font-semibold
                            leading-none
                            text-[#F7931E]
                          "
                        >
                          {blog.category}
                        </span>
                      </Link>

                      <div className="mb-3 text-xs uppercase tracking-wide text-gray-400">
                        NOV 7, 2025 | MARCUS WIESNER
                      </div>

                      <h4 className="mb-3 text-sm font-semibold leading-snug text-gray-900">
                        {blog.title}
                      </h4>

                      <p className="mb-4 text-xs leading-relaxed text-gray-600">
                        {blog.description}
                      </p>

                      <a
                        href={blog.link}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-blog-orange transition-all hover:gap-3"
                      >
                        <span className="text-blog-orange">READ MORE</span>

                        <span className="flex h-6 w-6 items-center justify-center">
                          <Image
                            src="/images/blog-details-images/arrow-forward.png"
                            alt="arrow"
                            width={10}
                            height={10}
                            className="w-3 h-3"
                          />
                        </span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </article>
      </main>
      <ScenicFooterBlock />
    </div>
  );
}
function FAQSection({ id, faqs }: { id: string; faqs: FAQ[] }) {
  return (
    <section
      id={id}
      className="max-w-full md:max-w-2xl lg:max-w-3xl mx-auto px-2 sm:px-4 md:px-0 mt-6 sm:mt-8 md:mt-12 lg:mt-20 text-gray-text-secondary"
    >
      <h2 className="text-base sm:text-lg md:text-xl font-bold leading-snug mb-3 sm:mb-4 md:mb-6 lg:mb-7">
        Frequently Asked Questions (FAQs)
      </h2>
      <div className="h-1 sm:h-0.5" />

      <div className="space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-7">
        {faqs.map((f, i) => (
          <div key={i} className="flex items-start gap-2 sm:gap-3">
            <Image
              src="/images/blog-details-images/help-question.png"
              alt="FAQ"
              width={18}
              height={18}
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 sm:mt-1 flex-shrink-0"
            />

            <div>
              <p className="text-xs sm:text-sm font-semibold leading-relaxed mb-1 sm:mb-1.5">
                {f.q}
              </p>

              <p className="text-xs sm:text-sm leading-relaxed text-gray-600">
                {f.a}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AuthorCard({
  name,
  role,
  avatar,
}: {
  name: string;
  role: string;
  avatar: string;
}) {
  return (
    <div className="mt-6 sm:mt-8 md:mt-12 lg:mt-16 max-w-full md:max-w-3xl lg:max-w-4xl mx-auto px-2 sm:px-4 md:px-0">
      <div className="border-t border-gray-border-light pt-4 sm:pt-6 md:pt-7 lg:pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 sm:gap-4 md:gap-0">
        <div className="flex items-center gap-3 sm:gap-4">
          <Image
            src={avatar}
            alt={name}
            width={48}
            height={48}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
          />

          <div>
            <div className="text-xs sm:text-sm font-semibold text-gray-text-dark">
              {name}
            </div>
            <div className="text-[10px] sm:text-xs text-gray-text-light">
              {role}
            </div>
          </div>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-1.5 sm:gap-2 bg-blog-orange-light text-blog-orange text-[10px] sm:text-xs md:text-sm font-semibold px-3 sm:px-4 md:px-5 py-1 sm:py-1.5 md:py-2 rounded-full hover:bg-blog-orange-hover transition"
        >
          <Image
            src="/images/blog-details-images/arrow-up.png"
            alt="Back to top"
            width={14}
            height={14}
            className="w-3 h-3 sm:w-3.5 sm:h-3.5"
          />
          Back to Top
        </button>
      </div>

      <div className="mt-3 sm:mt-4 md:mt-5 lg:mt-6 border-t border-gray-border-light pt-3 sm:pt-4 md:pt-5 lg:pt-6">
        <Link
          href="/blogs"
          className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-text-muted hover:text-gray-text-dark"
        >
          <Image
            src="/images/blog-details-images/arrow-back.png"
            alt="Back"
            width={14}
            height={14}
            className="w-3 h-3 sm:w-3.5 sm:h-3.5"
          />
          <span>BACK TO ALL BLOGS</span>
        </Link>
      </div>
    </div>
  );
}
