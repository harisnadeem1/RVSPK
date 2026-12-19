import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Shield,
  Users,
  Lock,
  Headphones,
  CheckCircle,
  ArrowRight,
  Droplet,
  Coins,
  Gem,
  DollarSign,
  Sparkles,
  Droplets, CircleDot, Monitor, ExternalLink, FileText, ShieldCheck,
} from 'lucide-react';
import TrustBar from '@/components/TrustBar.jsx';
import Navbar from '@/components/Navbar.jsx';
import Footer from '@/components/Footer.jsx';
import SectionHeader from '@/components/SectionHeader.jsx';
import CTASection from '@/components/CTASection.jsx';
;
import HowToOpenAccount from '@/components/HowToOpenAccount.jsx';
import { Button } from '@/components/ui/button';
import MarketsOverview from '@/components/MarketsOverview'
import TickerTape from '@/components/TickerTape'
import ReportsList from '@/components/ReportsList.jsx';
import FAQSection from '@/components/FAQItem';
import TradeSafelySection from '@/components/TradeSafely.jsx';
import MarketCarousel from '@/components/MarketCarousel'
import TestimonialCarousel from "@/components/TestimonialCarousel"
import HeroSection from '@/components/HeroSection.jsx';


function HomePage() {
  const markets = [
    {
      icon: Droplet,
      name: 'Crude Oil',
      description: 'Trade WTI and Brent crude oil futures with competitive spreads and real-time market data.',
      price: '$73.42',
      change: '+1.23',
      changePercent: '+1.7%',
      isPositive: true
    },
    {
      icon: Coins,
      name: 'Gold',
      description: 'Access international gold futures markets with transparent pricing and professional execution.',
      price: '$2,034',
      change: '-8.50',
      changePercent: '-0.4%',
      isPositive: false
    },
    {
      icon: Sparkles,
      name: 'Silver',
      description: 'Trade silver futures with low margins and access to global precious metals markets.',
      price: '$23.67',
      change: '+0.34',
      changePercent: '+1.5%',
      isPositive: true
    },
    {
      icon: Gem,
      name: 'Platinum',
      description: 'Diversify your portfolio with platinum futures trading on international exchanges.',
      price: '$987.50',
      change: '+12.30',
      changePercent: '+1.3%',
      isPositive: true
    },
    {
      icon: DollarSign,
      name: 'USD Index',
      description: 'Trade the dollar index and currency futures with professional market analysis.',
      price: '103.45',
      change: '-0.28',
      changePercent: '-0.3%',
      isPositive: false
    }
  ];



  const whyChooseUs = [
    {
      icon: Users,
      title: 'Professional team',
      description: 'Experienced traders and market analysts dedicated to your success in commodity markets.'
    },
    {
      icon: TrendingUp,
      title: 'Transparent pricing',
      description: 'Clear commission structure with no hidden fees. Competitive spreads on all instruments.'
    },
    {
      icon: Lock,
      title: 'Secure platform',
      description: 'Bank-grade security with encrypted transactions and segregated client accounts.'
    },
    {
      icon: Headphones,
      title: '24/7 support',
      description: 'Dedicated client support team available during all market hours via phone and email.'
    },
    {
      icon: CheckCircle,
      title: 'Regulatory compliance',
      description: 'Fully compliant with SECP and PMEX regulations ensuring investor protection.'
    }
  ];

  const featuredReports = [
    {
      title: 'Q1 2026 commodity market outlook',
      date: 'March 28, 2026',
      category: 'Market Analysis',
      description: 'Comprehensive analysis of crude oil, gold, and precious metals markets for the first quarter with trading strategies.'
    },
    {
      title: 'Gold price trends and forecasts',
      date: 'April 12, 2026',
      category: 'Commodity Report',
      description: 'In-depth examination of gold market fundamentals, technical analysis, and price projections for Q2 2026.'
    },
    {
      title: 'Crude oil supply and demand dynamics',
      date: 'April 8, 2026',
      category: 'Trading Insights',
      description: 'Analysis of global oil production, consumption patterns, and their impact on WTI and Brent crude prices.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <>
      <Helmet>
        <title>Right Vision Securities - Commodity & Futures Trading in Pakistan</title>
        <meta
          name="description"
          content="SECP regulated and PMEX licensed brokerage firm specializing in commodity and futures trading. Trade crude oil, gold, silver, platinum with professional support."
        />
      </Helmet>

      <Navbar />


      {/* Hero Section */}
      <section
        className="
    relative
    flex
    w-full
    min-w-0
    items-center
    overflow-hidden
    min-h-0
    lg:min-h-[92vh]
  "
      >
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="/home/hero_banner.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/75 to-secondary/80" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.18),transparent_42%)]" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>

        {/* Background Decorations */}
        <div className="absolute top-12 left-4 sm:top-16 sm:left-10 w-40 h-40 sm:w-72 sm:h-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

        <div className="absolute bottom-8 right-4 sm:bottom-10 sm:right-10 w-32 h-32 sm:w-72 sm:h-72 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

        {/* Main Container */}
        <div
          className="
      container-custom
      relative
      z-10
      w-full
      min-w-0
      px-4
      sm:px-5
      py-10
      sm:py-16
      lg:py-24
    "
        >
          <div
            className="
        grid
        min-w-0
        grid-cols-1
        items-center
        gap-8
        sm:gap-10
        lg:grid-cols-2
      "
          >
            {/* LEFT — Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full min-w-0 max-w-2xl text-center lg:text-left"
            >
              {/* Eyebrow */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.15,
                }}
                className="
            mb-3
            text-xs
            font-semibold
            uppercase
            tracking-[0.2em]
            text-primary-foreground/80
            sm:mb-4
            sm:text-sm
            sm:tracking-[0.25em]
          "
              >
                Invest with
              </motion.p>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.3,
                }}
                className="
            mb-4
            text-[clamp(2.25rem,11vw,3rem)]
            font-bold
            leading-[1.05]
            tracking-tight
            text-primary-foreground
            sm:mb-5
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
          "
              >
                Right Vision
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.45,
                }}
                className="
            mx-auto
            mb-6
            max-w-xl
            text-sm
            leading-relaxed
            text-primary-foreground/80
            sm:mb-10
            sm:text-lg
            md:text-xl
            lg:mx-0
          "
              >
                Trade Oil, Gold, Silver, Platinum, Dollar like
                other international markets, fully regulated
                and licensed. Join international trading now.
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.6,
                }}
                className="
            flex
            w-full
            min-w-0
            flex-col
            items-stretch
            justify-center
            gap-3
            sm:flex-row
            sm:items-center
            lg:justify-start
          "
              >
                <a
                  href="https://www.aof.com.pk/?ODc0NTQ4NDE4Nzc3NzU3Mjc0ODU4MzIzNDY4NDcyNzM3MTI3NzQ4OQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full min-w-0 max-w-full sm:w-auto"
                >
                  <Button
                    size="lg"
                    className="
                h-auto
                w-full
                max-w-full
                whitespace-normal
                bg-accent
                px-7
                py-4
                text-sm
                font-semibold
                text-accent-foreground
                shadow-lg
                shadow-accent/25
                transition-all
                hover:-translate-y-0.5
                hover:bg-accent/90
                hover:shadow-accent/40
                sm:h-10
                sm:w-auto
                sm:whitespace-nowrap
                sm:px-8
                sm:py-7
                sm:text-lg
              "
                  >
                    <span className="min-w-0">
                      Open Account Online
                    </span>

                    <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
                  </Button>
                </a>
              </motion.div>
            </motion.div>

            {/* RIGHT — Market Carousel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              className="
          flex
          w-full
          min-w-0
          justify-center
          lg:justify-end
        "
            >
              <div
                className="
            w-full
            min-w-0
            max-w-[390px]
            sm:max-w-[520px]
            lg:max-w-[560px]
          "
              >
                <MarketCarousel />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-24 bg-gradient-to-t from-background/30 to-transparent pointer-events-none z-10" />
      </section>
      {/* <HeroSection /> */}



      <TickerTape />


      {/* Sahulat Account */}
      <section className="section-spacing bg-muted">
        <div className="container-custom px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left — Sahulat heading & CTA */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="mb-4 inline-block text-[15px] font-semibold uppercase tracking-[0.2em] text-accent">
                For Low Risk Investors
              </span>

              <motion.h2
                animate={{ opacity: [1, 0.35, 1] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                className="mb-5 text-3xl font-bold leading-tight sm:text-3xl md:text-4xl"
                style={{ color: "#79AD14" }}
              >
                Sahulat Account for Low Risk Investors
              </motion.h2>

              <p className="mb-8 text-base leading-relaxed text-foreground sm:text-base">
                Sahulat Account is ideal for beginners and new investors, students,
                low net-worth investors, and households seeking a simple way to access
                the commodity market without leverage.
              </p>



              <div className="flex flex-col items-start gap-5">
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Link to="/clients/sahulat-account-guidelines">
                    <Button
                      size="lg"
                      className="w-full bg-[#79AD14] px-6 py-6 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#5E8410] sm:w-auto"
                    >
                      View Guidelines
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>

                  <Link to="/clients/services">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full border-[#79AD14]/50 px-6 py-6 text-base font-semibold text-[#5E8410] transition-all hover:-translate-y-0.5 hover:border-[#79AD14] hover:bg-[#79AD14] hover:text-white sm:w-auto"
                    >
                      Services Offered by Us
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground">
                    PMEX notifications:
                  </span>

                  <Link
                    to="/notifications/14"
                    className="inline-flex items-center gap-2 rounded-full border border-[#79AD14]/30 bg-[#79AD14]/5 px-4 py-2 text-sm font-semibold text-[#5E8410] transition-colors hover:bg-[#79AD14] hover:text-white"
                  >
                    No. 14
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    to="/notifications/38"
                    className="inline-flex items-center gap-2 rounded-full border border-[#79AD14]/30 bg-[#79AD14]/5 px-4 py-2 text-sm font-semibold text-[#5E8410] transition-colors hover:bg-[#79AD14] hover:text-white"
                  >
                    No. 38
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Right — Sahulat features card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-xl border border-[#79AD14]/20 bg-white p-5 transition-all duration-300 sm:rounded-2xl sm:p-7"
            >
              <div className="absolute left-0 top-0 h-1 w-full bg-[#79AD14]" />

              <ul className="relative z-10 space-y-4">
                {[
                  "Only national individuals are allowed to open an account",
                  "Quick and simplified account opening process",
                  "No extensive documentation required",
                  "Trade without leverage — no leverage position is allowed",
                  "Exposure limit up to Rs. 3m",
                  "Permissible to open Sahulat Account with multiple brokers",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#79AD14]/10">
                      <CheckCircle className="h-3.5 w-3.5 text-[#79AD14]" />
                    </span>

                    <span className="text-base leading-relaxed text-muted-foreground sm:text-base">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Shari'ah Compliant Gold Investment */}
      


<section className="overflow-hidden bg-[#79AD14]/5 py-6 sm:py-10 lg:py-12">
  <div className="container-custom px-4 sm:px-6">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-[#79AD14]/20 bg-white p-4 sm:p-6 lg:p-8"
    >
      {/* Top Green Accent */}
      <div className="absolute inset-x-0 top-0 h-1 bg-[#79AD14]" />

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#79AD14]/10 blur-3xl sm:h-52 sm:w-52" />

      {/* Main Layout */}
      <div className="relative z-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,1fr)] lg:gap-7">

        {/* LEFT — Gold Investment Content */}
        <div className="flex min-w-0 flex-col justify-center rounded-2xl border border-[#79AD14]/15 bg-white p-2 sm:p-4 lg:p-5">

          {/* Small Label */}
          <span className="mb-3 inline-block w-fit rounded-full bg-[#eff5e6] px-3 py-1.5 text-[10px] font-extrabold uppercase leading-relaxed tracking-[0.12em] text-[#466601] sm:text-[11px] sm:tracking-[0.15em]">
            Shari'ah Compliant Gold Investment
          </span>

          {/* Heading */}
          <h2 className="mb-4 text-lg font-bold leading-snug text-foreground sm:text-xl lg:text-2xl">
            Low-Risk Golden Opportunity
          </h2>

          {/* Description */}
          <p className="mb-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Explore Shari'ah-compliant gold investment opportunities
            designed for individuals looking to access the gold market
            through a simple and accessible investment option.
          </p>

          {/* Target Audience */}
          <div className="mb-6 grid grid-cols-2 gap-x-3 gap-y-3 sm:flex sm:flex-wrap sm:gap-x-5">
            {[
              "New Investors",
              "Students",
              "Women",
              "Small Savers",
            ].map((item) => (
              <div
                key={item}
                className="flex min-w-0 items-center gap-1.5 sm:gap-2"
              >
                <CheckCircle className="h-4 w-4 shrink-0 text-[#79AD14]" />

                <span className="text-xs font-medium leading-snug text-foreground sm:text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Product Information */}
          <div className="mb-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
            <span className="text-xs font-medium text-muted-foreground sm:text-sm">
              Initial Investment in Gold:
            </span>

            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              {[
                { label: "Milli Tola Gold", href: "/clients/mili-tola" },
                { label: "1-Tola Gold", href: "/clients/1-tola" },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#79AD14]/20 bg-[#79AD14]/10 px-3 py-2 text-xs font-semibold text-[#5E8410] transition-colors hover:border-[#79AD14]/40 hover:bg-[#79AD14]/20 sm:py-1.5 sm:text-sm"
                >
                  {item.label}
                  <ExternalLink size={14} strokeWidth={2.5} />
                </Link>
              ))}
            </div>
          </div>

          {/* Gold CTA */}
          <Link
            to="/contact"
            className="block w-full sm:inline-block sm:w-auto"
          >
            <Button
              size="lg"
              className="group flex w-full items-center justify-center bg-[#79AD14] px-6 py-5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#5E8410] sm:w-auto sm:py-5 sm:text-sm sm:hover:-translate-y-0.5"
            >
              Learn More

              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* RIGHT — Regulatory Credentials & PMEX Verification */}
        <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-2xl border border-[#79AD14]/20 bg-[#F5F8EF] p-4 sm:p-5 lg:p-6">

          {/* Subtle Background Decoration */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#79AD14]/10 blur-3xl" />

          <div className="relative z-10">

            {/* Three Regulatory Logos */}
            <div className="mb-5 grid grid-cols-3 gap-2 sm:gap-3">

              {/* SECP */}
              <div className="flex min-w-0 flex-col items-center text-center">
                <div className="flex h-16 w-full items-center justify-center rounded-lg border border-border/40 bg-white p-2 sm:h-20">
                  <img
                    src="/company_logo/secp.png"
                    alt="SECP"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <p className="mt-2 text-xs font-bold text-foreground sm:text-sm">
                  BRC-406
                </p>
              </div>

              {/* Right Vision Securities */}
              <div className="flex min-w-0 flex-col items-center text-center">
                <div className="flex h-16 w-full items-center justify-center rounded-lg border border-border/40 bg-white p-2 sm:h-20">
                  <img
                    src="/rvspk_logo.png"
                    alt="Right Vision Securities"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <p className="mt-2 text-xs font-bold text-foreground sm:text-sm">
                  RVSPL
                </p>
              </div>

              {/* PMEX */}
              <div className="flex min-w-0 flex-col items-center text-center">
                <div className="flex h-16 w-full items-center justify-center rounded-lg border border-border/40 bg-white p-2 sm:h-20">
                  <img
                    src="/company_logo/pmex.svg"
                    alt="Pakistan Mercantile Exchange"
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <p className="mt-2 text-xs font-bold text-foreground sm:text-sm">
                  TREC No. 037
                </p>
              </div>

            </div>

            {/* Regulatory Information */}
            <div className="mb-5 text-center">

              <h3 className="mb-2 text-base font-bold leading-snug text-[#365314] sm:text-lg lg:text-xl">
                Registered with PMEX, Licensed under SECP
              </h3>

              <p className="text-xs leading-relaxed text-[#526344] sm:text-sm">
                Right Vision Securities (Private) Limited is registered
                with Pakistan Mercantile Exchange (PMEX) and licensed
                under SECP as a Futures Broker.
              </p>

              <p className="mt-2 text-xs leading-relaxed text-[#687A59]">
                Investors can independently verify the current registration
                status of Right Vision Securities through the official
                PMEX broker directory.
              </p>

            </div>

            {/* Verification Button */}
            <div className="flex justify-center">
              <a
                href="https://pmex.com.pk/become-a-trader/?search=right&rank=value_rank"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Verify Right Vision Securities status on PMEX"
                className="group inline-flex w-full max-w-[260px] items-center justify-center gap-2 rounded-full bg-[#79AD14] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5E8410] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79AD14] focus-visible:ring-offset-2"
              >
                <ShieldCheck className="h-4 w-4" />
                Verify Status

                <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </motion.div>
  </div>
</section>




      {/* Global Access Section */}
      <section className="section-spacing bg-card">
        <div className="container-custom px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto text-left sm:text-center"
          >
            <span className="inline-block text-[15px] font-semibold tracking-[0.2em] text-left sm:text-center uppercase text-accent mb-4">
              Global Access
            </span>

            <h2 className="max-w-5xl mx-auto text-3xl sm:text-3xl md:text-4xl text-left sm:text-center font-bold text-foreground leading-tight mb-5">
              Right Vision Securities, a trusted brokerage house, is your gateway to the world’s markets
            </h2>

            <p className="max-w-3xl mx-auto text-base sm:text-base text-left sm:text-center text-foreground leading-relaxed">
              Right Vision offers low-cost, seamless global access to trading in futures contracts
              across multiple commodity categories for all types of accountholders, including
              Individual, Joint, Corporate, and Sahulat accounts.
            </p>
          </motion.div>
        </div>
      </section>


      {/* Micro Futures Contracts — reversed desktop layout */}
      <section className="section-spacing bg-background">
        <div className="container-custom px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Card: second on mobile / first on desktop */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 relative overflow-hidden rounded-xl border border-accent/20 bg-white p-5 transition-all duration-300 sm:rounded-2xl sm:p-7 lg:order-1"
            >
              <div className="absolute left-0 top-0 h-1 w-full bg-accent" />

              <div className="relative z-10">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10">
                    <FileText className="h-5 w-5 text-accent" />
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-foreground sm:text-lg">
                      Available Contract Categories
                    </h3>

                    <p className="text-sm text-muted-foreground sm:text-sm">
                      Smaller-sized cash-settled futures
                    </p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {[
                    "Energy Commodities",
                    "Base Metals",
                    "Precious Metals",
                    "US Equity Index Futures",
                  ].map((category, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10">
                        <CheckCircle className="h-3.5 w-3.5 text-accent" />
                      </span>

                      <span className="text-base leading-relaxed text-muted-foreground sm:text-base">
                        {category}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 rounded-lg border border-accent/15 bg-accent/5 p-4">
                  <p className="text-sm font-medium leading-relaxed text-accent">
                    Designed for traders seeking market exposure with smaller contract
                    sizes and lower capital requirements.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Text: first on mobile / second on desktop */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <span className="mb-4 inline-block text-[15px] font-semibold uppercase tracking-[0.2em] text-accent">
                Trade With Smaller Capital
              </span>

              <motion.h2
                animate={{ opacity: [1, 0.35, 1] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mb-5 text-3xl font-bold leading-tight text-accent sm:text-3xl md:text-4xl"
              >
                Micro Futures Contracts
              </motion.h2>

              <p className="mb-4 text-base leading-relaxed text-foreground sm:text-base">
                Smaller-sized cash-settled futures contracts are attractive for
                beginners and traders who prefer to start with smaller capital.
              </p>

              <p className="mb-8 text-base leading-relaxed text-foreground sm:text-base">
                These contracts offer access to selected global commodities and
                financial markets with clearly defined contract specifications and
                position limits.
              </p>

              <div className="flex flex-col items-start gap-4">
                <a
                  href="/documents/micro-futures-contract-specifications.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Button
                    size="lg"
                    className="
                h-auto
                w-full
                max-w-full
                whitespace-normal
                break-words
                bg-accent
                px-4 py-4
                text-center
                text-base
                leading-relaxed
                text-white
                transition-all
                hover:bg-accent/90
                sm:w-auto
                sm:px-8
                sm:py-6
                sm:text-base
                sm:hover:-translate-y-0.5
              "
                  >
                    <span className="min-w-0">
                      View Contract Specifications & Position Limits
                    </span>

                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Button>
                </a>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground">
                    PMEX notifications:
                  </span>

                  <Link
                    to="/notifications/39"
                    className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
                  >
                    No. 39
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    to="/notifications/41"
                    className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
                  >
                    No. 41
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="section-spacing bg-card">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left — text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block text-base font-semibold tracking-[0.2em] uppercase text-accent mb-4">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-3xl md:text-4xl font-bold text-foreground leading-tight mb-5">
                Pakistan's trusted commodity & futures brokerage
              </h2>
              <p className="text-base sm:text-base text-foreground leading-relaxed mb-4">
                Right Vision Securities (Private) Limited is a Future Brokerage Company registered
                with PMEX and licensed under SECP as a Future Broker — an associated company of the
                Right Vision Group, which has been serving Pakistan since 2007.
              </p>
              <p className="text-base sm:text-base text-foreground leading-relaxed mb-8">
                We are committed to providing 24/7 efficient, transparent, and reliable brokerage
                services across multi-asset classes, with the lowest brokerage commission and a
                unique Daily Newswire to keep our clients informed on market current affairs.
              </p>
              <Link to="/about">
                <Button
                  size="lg"
                  className="bg-[#79AD14] py-6 text-base text-white transition-all hover:-translate-y-0.5 hover:bg-[#5E8410] sm:py-6"
                >
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            {/* Right — stat cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-3 sm:gap-4"
            >
              {[
                {
                  value: 'Global',
                  label: 'Market Access',
                  description: 'Trade international commodity markets directly from Pakistan',
                },
                {
                  value: 'Real-Time',
                  label: 'Market Data',
                  description: 'Live price feeds and up-to-date market intelligence',
                },
                {
                  value: 'Expert',
                  label: 'Advisory Team',
                  description: 'Seasoned analysts guiding every trading decision',
                },
                {
                  value: 'Direct',
                  label: 'Fund Management',
                  description: 'Transparent DFM model — your funds stay in your control',
                },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{
                    y: -6,
                    scale: 1.03,
                  }}
                  className="
    relative
    overflow-hidden
    rounded-xl
    sm:rounded-2xl
    p-4
    sm:p-5

    bg-gradient-to-br
    from-[#79AD14]/5
    via-white
    to-[#79AD14]/10

    border
    border-[#79AD14]/20

    shadow-lg
    hover:shadow-2xl

    transition-all
    duration-300
    group
  "
                >
                  {/* Top accent line */}
                  <div
                    className="absolute left-0 top-0 h-1 w-full"
                    style={{
                      background: "#79AD14",
                    }}
                  />

                  {/* Background glow */}
                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#79AD14]/20 blur-3xl" />

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="mb-2 text-lg font-bold text-primary transition-colors duration-300 group-hover:text-[#79AD14] sm:text-lg">
                      {stat.value}
                    </div>

                    <div className="mb-1.5 text-base font-semibold text-foreground sm:text-sm">
                      {stat.label}
                    </div>

                    <div className="text-[15px] leading-relaxed text-muted-foreground sm:text-xs">
                      {stat.description}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>




      {/* Our Credentials */}

      <section className="section-spacing bg-muted">
        <div className="container-custom px-4 sm:px-6">

          {/* Section Header */}
          <div className="mx-auto mb-10 max-w-2xl text-left sm:mb-12 sm:text-center">
            <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-accent sm:text-base">
              Our Credentials
            </span>

            <h2 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">
              Trusted and regulated
            </h2>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Building confidence through regulatory compliance and professional service.
            </p>
          </div>

          {/* PMEX Registration Card */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-7 rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all duration-300 hover:border-accent/30 hover:shadow-lg sm:p-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:p-8"
          >

            {/* Left: PMEX Information */}
            <div className="flex min-w-0 flex-col gap-5">

              {/* Logo and Title */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-border/40 bg-white p-2 shadow-sm sm:h-16 sm:w-16">
                  <img
                    src="/company_logo/pmex.svg"
                    alt="Pakistan Mercantile Exchange"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-lg font-bold leading-tight text-foreground sm:text-xl">
                    PMEX Registered
                  </h3>

                  <p className="mt-1 text-xs font-medium leading-relaxed text-accent sm:text-sm">
                    Pakistan Mercantile Exchange
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Right Vision Securities (Private) Limited is registered with
                Pakistan Mercantile Exchange (PMEX), Pakistan's multi-commodity
                futures exchange regulated by SECP.
              </p>

              {/* Registration Verification */}

              <a
                href="https://pmex.com.pk/become-a-trader/?search=right&rank=value_rank"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-[#79AD14] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5E8410] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79AD14] focus-visible:ring-offset-2"
              >
                <ShieldCheck className="h-4 w-4" />
                Verify Registration
                <ExternalLink className="h-3.5 w-3.5" />
              </a>


              {/* Certificate Label */}
              <div className="flex flex-wrap items-center gap-2">
                <FileText className="h-4 w-4 shrink-0 text-accent" />

                <span className="text-xs font-semibold text-foreground sm:text-sm">
                  PMEX Trading Right Entitlement Certificate
                </span>
              </div>

            </div>

            {/* Right: PMEX Certificate */}
            <div className="relative w-full min-w-0 pt-2 lg:pt-0">
              <div className="pointer-events-none absolute inset-0 scale-95 rounded-2xl bg-accent/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-xl border border-border/60 bg-white shadow-md">
                <img
                  src="/documents/licence/pmex_licence.jpg"
                  alt="PMEX Trading Right Entitlement Certificate of Right Vision Securities"
                  loading="lazy"
                  className="h-auto max-h-[420px] w-full object-contain p-2 sm:p-4"
                />
              </div>

              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border/60 bg-card px-4 py-1.5 shadow-md">
                <span className="text-xs font-semibold text-foreground">
                  PMEX TREC
                </span>
              </div>
            </div>

          </motion.div>

        </div>
      </section>


      <TradeSafelySection />


      <MarketsOverview markets={markets} />


      {/* How to Open Account Section */}
      <HowToOpenAccount />



      {/* Reports Preview */}
      {/* <section className="section-spacing bg-muted">
        <div className="container-custom">
          <SectionHeader
            title="Market reports and insights"
            subtitle="Professional analysis and research to support your trading decisions"
          />
          <ReportsList
            limit={3}
            columns={3}
            emptyMessage="Reports coming soon. Check back shortly."
          />
          <div className="text-center mt-12">
            <Link to="/reports">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                View all reports
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section> */}

      {/* Why Choose Us */}
      {/* <section className="section-spacing bg-card">
        <div className="container-custom px-4 sm:px-6">

          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-3">
              Why Choose Us
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3">
              Why trade with Right Vision
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
              The first and foremost key factor for selection of a broker is the ability of the
              brokerage house to provide easy access to a trustworthy and secure trading
              environment in all asset classes.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {[
              {
                icon: Shield,
                title: 'Regulated & Licensed Entity',
                description:
                  'RVSPL is a regulated entity registered with PMEX as a Universal Trading Broker licensed under SECP — strictly adhering to the regulatory framework set by Front-line and Apex Regulatory Bodies.',
              },
              {
                icon: TrendingUp,
                title: 'Agri & Non-Agri Commodity Futures',
                description:
                  'Channelize your hard-earned savings into an income stream by investing in a diversified wide array of Futures Contracts in Local and International Soft and Hard Commodities.',
              },
              {
                icon: Monitor,
                title: 'Robust Electronic Trading Platform',
                description:
                  "Trade on PMEX's robust, secure, and user-friendly Electronic Trading Platform where investors can place orders for seamless execution in a swift and efficient manner under R&D team guidance.",
              },
              {
                icon: Lock,
                title: 'Investor Protection & Compliance',
                description:
                  'RVSPL strictly adheres to all regulatory compliance frameworks for the protection of its investors, ensuring your hard-earned savings remain secure at all times.',
              },
              {
                icon: Headphones,
                title: 'Responsive Multi-Channel Support',
                description:
                  "RVSPL provides excellent, responsive, and timely support to its clients for resolution of their queries over multiple channels — so you're never left without guidance.",
              },
              {
                icon: Users,
                title: 'Investor Awareness Programs',
                description:
                  'RVSPL is determined to conduct awareness programs for investors of the Commodity Market in collaboration with stakeholders, empowering clients to make informed trading decisions.',
              },
            ].map((feature, index) => (
              <motion.div
  key={index}
  variants={itemVariants}
  className="
    relative
    overflow-hidden
    rounded-xl
    sm:rounded-2xl
    p-5
    sm:p-6

    bg-gradient-to-br
    from-[#79AD14]/5
    via-white
    to-[#79AD14]/10

    border
    border-[#79AD14]/20

    shadow-lg
    hover:shadow-2xl
    hover:-translate-y-1

    transition-all
    duration-300
    group
  "
>
  <div className="absolute left-0 top-0 h-1 w-full bg-[#79AD14]" />

  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#79AD14]/20 blur-3xl" />

  <div className="relative z-10">
    <feature.icon
      className="mb-4 h-5 w-5 text-[#79AD14]"
      aria-hidden="true"
    />

    <h3 className="mb-2 text-sm font-semibold leading-snug text-foreground sm:text-base">
      {feature.title}
    </h3>

    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
      {feature.description}
    </p>
  </div>
</motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      <TestimonialCarousel />

      <FAQSection /> */}


      {/* CTA Section */}
      <CTASection

        headline="Ready to start trading?"
        description="Open an account with Right Vision Securities and access global commodity markets with professional support and regulatory protection."
        primaryCTA={{ text: 'Contact us', href: '/contact' }}
        secondaryCTA={{
          text: 'Open Account Online Now',
          href: 'https://www.aof.com.pk/?ODc0NTQ4NDE4Nzc3NzU3Mjc0ODU4MzIzNDY4NDcyNzM3MTI3NzQ4OQ==',
        }}
      />

      <Footer />
    </>
  );
}

export default HomePage;