"use client";

import { useState } from "react";

// Placeholder for EmailJS - replace with actual implementation
async function sendEmail(service: string) {
  // This will be replaced with actual EmailJS integration
  console.log(`Buy Now clicked for: ${service}`);
  // Example EmailJS implementation:
  // await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
  //   service_type: service,
  //   timestamp: new Date().toISOString(),
  // });
  return { success: true, service };
}

const services = [
  {
    id: "car-lockout",
    title: "Car Lockout",
    description:
      "Locked out of your vehicle? Our certified technicians arrive fast with non-damaging entry tools. All makes and models.",
    price: 79,
    discountedPrice: 63,
    icon: "🚗",
    features: ["15-30 min response", "No damage guaranteed", "All vehicles"],
  },
  {
    id: "home-lockout",
    title: "Home Lockout",
    description:
      "Secure, professional home entry when you're locked out. We treat your home with care and discretion.",
    price: 89,
    discountedPrice: 71,
    icon: "🏠",
    features: ["Quick entry", "All lock types", "Security assessment"],
  },
  {
    id: "emergency-24-7",
    title: "Emergency 24/7",
    description:
      "Round-the-clock emergency locksmith services. Day or night, rain or shine, we're here when you need us most.",
    price: 99,
    discountedPrice: 79,
    icon: "🚨",
    features: ["Available 24/7", "Holiday service", "Priority dispatch"],
  },
  {
    id: "commercial-lockout",
    title: "Commercial Lockout",
    description:
      "Business lockouts handled with professionalism. Minimize downtime and get back to work quickly.",
    price: 109,
    discountedPrice: 87,
    icon: "🏢",
    features: ["Business priority", "Access systems", "Invoice available"],
  },
  {
    id: "key-replacement",
    title: "Key Replacement",
    description:
      "Lost your keys? We cut and program new keys on-site. Car keys, house keys, and high-security keys.",
    price: 69,
    discountedPrice: 55,
    icon: "🔑",
    features: ["On-site cutting", "Transponder keys", "Same-day service"],
  },
  {
    id: "lock-repair",
    title: "Lock Repair & Change",
    description:
      "Broken or damaged locks? We repair, rekey, or replace locks to restore your security fast.",
    price: 85,
    discountedPrice: 68,
    icon: "🔧",
    features: ["All brands", "Upgrades available", "Warranty included"],
  },
];

function ServiceCard({
  service,
  onBuyNow,
}: {
  service: (typeof services)[0];
  onBuyNow: (id: string) => void;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Decorative top gradient */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-ocean via-ocean-light to-coral" />

      {/* Image placeholder */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-foam to-sand">
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="text-7xl transition-transform duration-300 group-hover:scale-110"
            role="img"
            aria-label={service.title}
          >
            {service.icon}
          </span>
        </div>
        {/* Discount badge */}
        <div className="absolute right-4 top-4 rounded-full bg-coral px-3 py-1 text-sm font-bold text-white shadow-lg">
          20% OFF
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-xl font-bold text-ocean-dark">
          {service.title}
        </h3>
        <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">
          {service.description}
        </p>

        {/* Features list */}
        <ul className="mb-4 space-y-1">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-slate-500"
            >
              <svg
                className="h-4 w-4 text-ocean-light"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              {feature}
            </li>
          ))}
        </ul>

        {/* Pricing */}
        <div className="mb-4 flex items-baseline gap-2">
          <span className="text-3xl font-bold text-ocean">
            ${service.discountedPrice}
          </span>
          <span className="text-lg text-slate-400 line-through">
            ${service.price}
          </span>
          <span className="text-sm text-slate-500">starting</span>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => onBuyNow(service.id)}
          className="w-full rounded-xl bg-gradient-to-r from-ocean to-ocean-light py-3 font-semibold text-white shadow-lg transition-all duration-200 hover:from-ocean-dark hover:to-ocean hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-ocean/30 active:scale-[0.98]"
          aria-label={`Buy ${service.title} service now`}
        >
          Buy Now
        </button>
      </div>
    </article>
  );
}

function DiscountBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-coral via-sunset to-coral py-3 text-center">
      <div className="container mx-auto px-4">
        <p className="text-sm font-semibold text-white md:text-base">
          🎉 <span className="font-bold">NEW YEAR SPECIAL</span> — 20% OFF All
          Services! Limited Time Only{" "}
          <span className="hidden sm:inline">
            | Use Code: <span className="font-mono font-bold">NEWYEAR2026</span>
          </span>
        </p>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Dismiss banner"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </div>
  );
}

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <nav className="container mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2" aria-label="Home">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-ocean to-ocean-light shadow-lg">
            <span className="text-xl" role="img" aria-label="Lock">
              🔐
            </span>
          </div>
          <div>
            <span className="block text-lg font-bold leading-tight text-ocean-dark">
              Laguna
            </span>
            <span className="block text-sm font-medium leading-tight text-coral">
              Lockout
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#services"
            className="font-medium text-slate-600 transition-colors hover:text-ocean"
          >
            Services
          </a>
          <a
            href="#why-us"
            className="font-medium text-slate-600 transition-colors hover:text-ocean"
          >
            Why Us
          </a>
          <a
            href="#contact"
            className="font-medium text-slate-600 transition-colors hover:text-ocean"
          >
            Contact
          </a>
          <a
            href="tel:+19495551234"
            className="flex items-center gap-2 rounded-full bg-ocean px-5 py-2.5 font-semibold text-white shadow-lg transition-all hover:bg-ocean-dark hover:shadow-xl"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            (949) 555-1234
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <a
              href="#services"
              className="font-medium text-slate-600 hover:text-ocean"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a
              href="#why-us"
              className="font-medium text-slate-600 hover:text-ocean"
              onClick={() => setMobileMenuOpen(false)}
            >
              Why Us
            </a>
            <a
              href="#contact"
              className="font-medium text-slate-600 hover:text-ocean"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            <a
              href="tel:+19495551234"
              className="flex items-center justify-center gap-2 rounded-full bg-ocean px-5 py-3 font-semibold text-white"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Call (949) 555-1234
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-ocean-dark via-ocean to-ocean-light py-20 md:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Decorative shapes */}
      <div
        className="animate-float absolute -right-20 -top-20 h-80 w-80 rounded-full bg-coral/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-sunset/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm font-medium text-white/90">
              Available 24/7 in Laguna Beach
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            Locked Out in{" "}
            <span className="bg-gradient-to-r from-sunset to-coral bg-clip-text text-transparent">
              Laguna Beach
            </span>
            ?
            <br />
            We&apos;ve Got You Covered.
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
            Fast, professional locksmith services when you need them most. Car
            lockouts, home emergencies, and more. Licensed, insured, and trusted
            by your neighbors.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#services"
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-ocean shadow-xl transition-all hover:bg-sand hover:shadow-2xl sm:w-auto"
            >
              View Services
              <svg
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="tel:+19495551234"
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 font-bold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/10 sm:w-auto"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Call Now
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70 md:gap-8">
            <div className="flex items-center gap-2">
              <svg
                className="h-5 w-5 text-green-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Licensed & Insured
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="h-5 w-5 text-green-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              15-30 Min Response
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="h-5 w-5 text-green-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              No Hidden Fees
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const reasons = [
    {
      icon: "⚡",
      title: "Lightning Fast",
      description:
        "Average response time of 15-30 minutes. We know every street in Laguna.",
    },
    {
      icon: "💰",
      title: "Upfront Pricing",
      description:
        "No surprises. We quote before we start and stick to our word.",
    },
    {
      icon: "🛡️",
      title: "Fully Licensed",
      description:
        "California licensed, bonded, and insured for your peace of mind.",
    },
    {
      icon: "⭐",
      title: "5-Star Service",
      description:
        "Hundreds of happy customers. Check our reviews on Google and Yelp.",
    },
  ];

  return (
    <section id="why-us" className="bg-foam py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-ocean-dark md:text-4xl">
            Why Laguna Trusts Us
          </h2>
          <p className="mb-12 text-lg text-slate-600">
            When you&apos;re locked out, you need someone you can trust. Here&apos;s why
            your neighbors choose us.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-ocean/10 to-coral/10 text-3xl transition-transform duration-300 group-hover:scale-110">
                <span role="img" aria-label={reason.title}>
                  {reason.icon}
                </span>
              </div>
              <h3 className="mb-2 text-lg font-bold text-ocean-dark">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services({
  onBuyNow,
}: {
  onBuyNow: (serviceId: string) => void;
}) {
  return (
    <section id="services" className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-coral/10 px-4 py-1 text-sm font-semibold text-coral">
            Our Services
          </span>
          <h2 className="mb-4 text-3xl font-bold text-ocean-dark md:text-4xl">
            Professional Locksmith Services
          </h2>
          <p className="mb-12 text-lg text-slate-600">
            From car lockouts to home emergencies, we&apos;ve got the expertise and
            tools to get you back in safely and quickly.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah M.",
      location: "Laguna Beach",
      text: "Locked out of my car at Main Beach at 11pm. They arrived in 20 minutes and got me in without a scratch. Lifesaver!",
      rating: 5,
    },
    {
      name: "Mike T.",
      location: "Laguna Niguel",
      text: "Professional, fast, and reasonably priced. They quoted me a price and stuck to it. Highly recommend.",
      rating: 5,
    },
    {
      name: "Jennifer L.",
      location: "Dana Point",
      text: "Had my locks changed after a break-in. They came same day and made me feel safe again. Thank you!",
      rating: 5,
    },
  ];

  return (
    <section className="bg-gradient-to-br from-ocean-dark to-ocean py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mb-12 text-lg text-white/80">
            Don&apos;t just take our word for it. Here&apos;s what your neighbors have to
            say.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm"
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 text-sunset"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mb-4 text-white/90">&ldquo;{testimonial.text}&rdquo;</p>
              <footer className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 font-bold text-white">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <cite className="block not-italic font-semibold text-white">
                    {testimonial.name}
                  </cite>
                  <span className="text-sm text-white/70">
                    {testimonial.location}
                  </span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-sand py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="grid md:grid-cols-2">
            {/* Info side */}
            <div className="bg-gradient-to-br from-ocean to-ocean-light p-8 text-white md:p-12">
              <h2 className="mb-4 text-3xl font-bold">Get In Touch</h2>
              <p className="mb-8 text-white/80">
                Need help now? Give us a call or fill out the form and we&apos;ll
                get back to you ASAP.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <a
                      href="tel:+19495551234"
                      className="text-white/80 hover:text-white"
                    >
                      (949) 555-1234
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <a
                      href="mailto:help@lagunalockout.com"
                      className="text-white/80 hover:text-white"
                    >
                      help@lagunalockout.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Service Area</h3>
                    <p className="text-white/80">
                      Laguna Beach, Dana Point, Laguna Niguel, San Clemente
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Hours</h3>
                    <p className="text-white/80">24/7 Emergency Service</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form side */}
            <div className="p-8 md:p-12">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  // EmailJS integration would go here
                  console.log("Contact form submitted");
                  alert("Thanks! We'll be in touch soon.");
                }}
              >
                <div className="mb-6">
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 transition-colors focus:border-ocean focus:outline-none focus:ring-4 focus:ring-ocean/10"
                    placeholder="Your name"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 transition-colors focus:border-ocean focus:outline-none focus:ring-4 focus:ring-ocean/10"
                    placeholder="(949) 555-1234"
                  />
                </div>

                <div className="mb-6">
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 transition-colors focus:border-ocean focus:outline-none focus:ring-4 focus:ring-ocean/10"
                    placeholder="Tell us about your situation..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-gradient-to-r from-ocean to-ocean-light py-4 font-semibold text-white shadow-lg transition-all hover:from-ocean-dark hover:to-ocean hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-ocean/30"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ocean-dark py-12 text-white">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                <span className="text-xl" role="img" aria-label="Lock">
                  🔐
                </span>
              </div>
              <div>
                <span className="block text-lg font-bold leading-tight">
                  Laguna Lockout
                </span>
              </div>
            </div>
            <p className="max-w-md text-sm text-white/70">
              Professional locksmith services serving Laguna Beach and
              surrounding Orange County communities. Licensed, bonded, and
              insured. Available 24/7 for all your locksmith needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#services" className="hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white">
                  Why Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-semibold">Services</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <a href="#services" className="hover:text-white">
                  Car Lockout
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Home Lockout
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Emergency 24/7
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white">
                  Key Replacement
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 md:flex-row">
          <p>&copy; 2026 Laguna Lockout. All rights reserved.</p>
          <p>California License #123456</p>
        </div>
      </div>
    </footer>
  );
}

// Success Modal Component
function SuccessModal({
  isOpen,
  onClose,
  serviceName,
}: {
  isOpen: boolean;
  onClose: () => void;
  serviceName: string;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-8 w-8 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3
          id="modal-title"
          className="mb-2 text-2xl font-bold text-ocean-dark"
        >
          Request Received!
        </h3>
        <p className="mb-6 text-slate-600">
          Thanks for your interest in our{" "}
          <span className="font-semibold">{serviceName}</span> service. We&apos;ll
          call you back within 5 minutes!
        </p>
        <button
          onClick={onClose}
          className="rounded-xl bg-ocean px-6 py-3 font-semibold text-white transition-colors hover:bg-ocean-dark"
        >
          Got it!
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const handleBuyNow = async (serviceId: string) => {
    const service = services.find((s) => s.id === serviceId);
    if (service) {
      // Send email via EmailJS (placeholder)
      await sendEmail(serviceId);

      // Show success modal
      setSelectedService(service.title);
      setModalOpen(true);
    }
  };

  return (
    <>
      <DiscountBanner />
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Services onBuyNow={handleBuyNow} />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <SuccessModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        serviceName={selectedService}
      />
    </>
  );
}
