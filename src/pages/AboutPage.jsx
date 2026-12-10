import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import {
  Sparkles,
  Gift,
  ShieldCheck,
  CheckCircle2,
  Building,
  MapPin,
  Quote
} from '../components/FaIcons';
import { STORE_INFO } from '../data/giftStudioData';

const ROYAL_IVORY_THEME = {
  id: 'ivory',
  label: 'Royal Ivory & Warm Cream',
  pageBg: '#FAF7F2',
  pageText: '#1A202C',
  cardBg: '#FFFFFF',
  cardBorder: '#E2D9C8',
  headingColor: '#15241B',
  accentColor: '#B8860B',
  subTextColor: '#4B5563',
  subCardBg: '#FAF7F2',
  subCardBorder: '#E5E0D8',
  subCardHoverBg: '#FFFFFF',
  subCardHoverBorder: '#B8860B',
  badgeBg: '#15241B',
  badgeText: '#D4AF37',
  badgeBorder: '#D4AF37',
  statNumber: '#15241B',
  statLabel: '#4B5563',
  quoteBg: '#15241B',
  quoteBorder: '#D4AF37',
  quoteText: '#FFFFFF',
  quoteAccent: '#FFE082'
};

const HIGHLIGHTS = [
  { value: '1993', label: 'Established Since' },
  { value: 'In-House', label: 'Machinery & Team' },
  { value: 'Zero', label: 'Quality Compromise' },
  { value: 'MNCs', label: '& Corporate Teams' }
];

const CORE_PILLARS = [
  {
    icon: Gift,
    title: 'Corporate Gifting',
    description:
      'An esteemed firm dedicated to transforming ideas into meaningful products and memorable corporate gifting experiences since 1993.'
  },
  {
    icon: Sparkles,
    title: 'Impressive Designing',
    description:
      'Our dedicated in-house designing team continues to evolve with changing trends, customer expectations, and creative possibilities.'
  },
  {
    icon: Building,
    title: 'Professional Printing & Setup',
    description:
      'We bring corporate gifting, designing, and professional printing together under one roof with our own machinery and production team.'
  },
  {
    icon: ShieldCheck,
    title: 'Uncompromising Quality',
    description:
      'Backed by years of experience and a commitment to excellence, we provide a wide range of products without ever compromising on quality.'
  }
];

const CAPABILITIES = [
  {
    num: '01',
    title: 'Corporate Gifting',
    description:
      'Thoughtfully crafted gifting solutions designed to turn your ideas into meaningful products and lasting impressions.'
  },
  {
    num: '02',
    title: 'Organisations & Corporate Teams',
    description:
      'Proudly catering to the gifting and branding requirements of organisations and corporate teams across industries.'
  },
  {
    num: '03',
    title: 'Multinational Companies (MNCs)',
    description:
      'Trusted partner for multinational companies (MNCs) seeking consistent branding, creative touch, and reliable execution.'
  },
  {
    num: '04',
    title: 'In-House Designing & Printing',
    description:
      'Impressive designing and professional printing expertise integrated seamlessly together under one roof.'
  },
  {
    num: '05',
    title: 'Own Machinery & Production Team',
    description:
      'Dedicated in-house setup of machinery and skilled production team ensuring complete control over timelines and finish.'
  },
  {
    num: '06',
    title: 'Wide Range, Zero Compromise',
    description:
      'A wide range of products built to evolve with changing trends and customer expectations without compromising on quality.'
  }
];

export default function AboutPage() {
  const t = ROYAL_IVORY_THEME;

  return (
    <div
      id="about-page-root"
      className="min-h-screen w-full flex flex-col font-sans transition-colors duration-500"
      style={{
        background: t.pageBg,
        color: t.pageText
      }}
    >
      <SEO
        title="Company's Profile | New Modi Enterprises – Corporate Gifting Since 1993"
        description="Modi Enterprises (New Modi Enterprises), established in 1993, is an esteemed firm for Corporate Gifting, impressive designing, and professional printing under one roof — catering to organisations, corporate teams, and MNCs."
        keywords="company profile, new modi enterprises, modi enterprises 1993, corporate gifting patiala, designing and printing, mnc corporate gifts, branding solutions"
        type="article"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: "Company's Profile – New Modi Enterprises",
          description:
            'Established in 1993, New Modi Enterprises transforms ideas into meaningful products and memorable corporate gifting experiences.',
          url: 'https://modient93.com/company-profile'
        }}
      />

      <Header />

      <main className="flex-1 py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">

          {/* 1. Hero & Breadcrumb Section */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest mb-2 font-semibold opacity-75">
              <Link to="/" className="hover:opacity-100 no-underline transition" style={{ color: t.subTextColor }}>
                Home
              </Link>
              <span>/</span>
              <span style={{ color: t.accentColor }} className="font-bold">Company's Profile</span>
            </div>

            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full shadow-xs transition-all duration-300"
              style={{
                backgroundColor: t.badgeBg,
                color: t.badgeText,
                border: `1px solid ${t.badgeBorder}`
              }}
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: t.accentColor }} />
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase">
                New Modi Enterprises • Since 1993
              </span>
            </div>

            <h1
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight transition-colors duration-300"
              style={{ color: t.headingColor }}
            >
              A Legacy of Creativity, <span style={{ color: t.accentColor }}>Quality &amp; Trust.</span>
            </h1>

            <p
              className="text-sm sm:text-base leading-relaxed font-normal transition-colors duration-300"
              style={{ color: t.subTextColor }}
            >
              We run an esteemed firm for Corporate Gifting under the name <strong>'Modi Enterprises'</strong>. Established in <strong>1993</strong>, Modi Enterprises began its journey with a vision to transform ideas into meaningful products and memorable gifting experiences.
            </p>
          </div>

          {/* 2. Brand Story & In-House Capabilities Card */}
          <section
            id="story-heritage-section"
            className="rounded-3xl p-6 sm:p-10 lg:p-12 shadow-lg relative overflow-hidden transition-all duration-500 hover:shadow-xl"
            style={{
              background: t.cardBg,
              border: `1px solid ${t.cardBorder}`
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">

              {/* Left Column: Company Profile Narrative */}
              <div className="lg:col-span-7 space-y-5 text-left">
                <div
                  className="inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase transition-colors"
                  style={{
                    backgroundColor: t.badgeBg,
                    color: t.badgeText,
                    border: `1px solid ${t.badgeBorder}`
                  }}
                >
                  Under One Roof
                </div>

                <h2
                  className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug transition-colors duration-300"
                  style={{ color: t.headingColor }}
                >
                  Transforming Ideas Into <br className="hidden sm:inline" />
                  <span style={{ color: t.accentColor }}>Meaningful Products.</span>
                </h2>

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: t.subTextColor }}>
                  Over the years, we have developed our expertise in <strong>Corporate Gifting</strong>, <strong>impressive designing</strong>, and <strong>professional printing</strong> experience — bringing everything together under one roof. We have our own setup of machinery and team for designing and production.
                </p>

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: t.subTextColor }}>
                  We proudly cater to the gifting and branding requirements of <strong>organisations</strong>, <strong>corporate teams</strong>, and <strong>multinational companies (MNCs)</strong>.
                </p>

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: t.subTextColor }}>
                  With years of experience and a commitment to excellence, we continue to evolve with changing trends, customer expectations, and creative possibilities. We provide a wide range of products and never compromise on the quality of products.
                </p>

                {/* Location Bar */}
                <div
                  id="atelier-hub-bar"
                  className="p-4 rounded-2xl transition-all duration-300 hover:translate-x-1.5 group cursor-pointer"
                  style={{
                    backgroundColor: t.subCardBg,
                    border: `1px solid ${t.subCardBorder}`
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = t.subCardHoverBg;
                    e.currentTarget.style.borderColor = t.subCardHoverBorder;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = t.subCardBg;
                    e.currentTarget.style.borderColor = t.subCardBorder;
                  }}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-10 h-10 rounded-xl transition-all duration-300 flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110"
                      style={{
                        backgroundColor: t.badgeBg,
                        color: t.badgeText,
                        border: `1px solid ${t.badgeBorder}`
                      }}
                    >
                      <MapPin className="w-5 h-5 transition-transform duration-300" />
                    </div>
                    <div className="text-xs sm:text-sm">
                      <span
                        className="font-bold block mb-0.5 transition-colors"
                        style={{ color: t.headingColor }}
                      >
                        New Modi Enterprises • Designing &amp; Production Setup
                      </span>
                      <span className="leading-relaxed block" style={{ color: t.subTextColor }}>
                        {STORE_INFO.address}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Brand Card & 4 Key Highlights */}
              <div className="lg:col-span-5 space-y-4">
                <div
                  className="relative rounded-2xl overflow-hidden shadow-md group"
                  style={{ border: `1px solid ${t.cardBorder}` }}
                >
                  <img
                    src="/images/gift_logo.jpeg"
                    alt="Modi Enterprises Showcase"
                    className="w-full h-64 sm:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex flex-col justify-end p-6">
                    <span className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: t.accentColor }}>
                      Established in 1993
                    </span>
                    <h3 className="text-white font-serif text-xl font-bold">
                      New Modi Enterprises
                    </h3>
                  </div>
                </div>

                <div id="stat-boxes-container" className="grid grid-cols-2 gap-3 pt-1">
                  {HIGHLIGHTS.map((item) => (
                    <div
                      key={item.label}
                      className="stat-card transition-all duration-300 rounded-xl p-4 text-center group cursor-default hover:-translate-y-1 hover:shadow-lg"
                      style={{
                        backgroundColor: t.subCardBg,
                        border: `1px solid ${t.subCardBorder}`
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = t.subCardHoverBg;
                        e.currentTarget.style.borderColor = t.subCardHoverBorder;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = t.subCardBg;
                        e.currentTarget.style.borderColor = t.subCardBorder;
                      }}
                    >
                      <div
                        className="font-serif text-2xl sm:text-3xl font-extrabold transition-colors"
                        style={{ color: t.statNumber }}
                      >
                        {item.value}
                      </div>
                      <div
                        className="text-[11px] sm:text-xs font-semibold mt-1 transition-colors"
                        style={{ color: t.statLabel }}
                      >
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </section>

          {/* 3. Our Core Strengths */}
          <section id="pillars-section" className="space-y-8 text-center">
            <div className="max-w-2xl mx-auto space-y-2">
              <span
                className="text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full inline-block shadow-2xs transition-colors"
                style={{
                  backgroundColor: t.badgeBg,
                  color: t.badgeText,
                  border: `1px solid ${t.badgeBorder}`
                }}
              >
                Why Choose Us
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold transition-colors" style={{ color: t.headingColor }}>
                What Sets Modi Enterprises Apart
              </h2>
              <p className="text-xs sm:text-sm transition-colors" style={{ color: t.subTextColor }}>
                Years of experience, in-house production, and an unwavering commitment to excellence.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {CORE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="pillar-card rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group cursor-default"
                    style={{
                      background: t.cardBg,
                      border: `1px solid ${t.cardBorder}`
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl transition-all duration-300 flex items-center justify-center mb-4 shadow-xs group-hover:scale-110"
                      style={{
                        backgroundColor: t.badgeBg,
                        color: t.accentColor,
                        border: `1px solid ${t.badgeBorder}`
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold mb-2 transition-colors" style={{ color: t.headingColor }}>
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed m-0" style={{ color: t.subTextColor }}>
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4. Capabilities & Who We Serve */}
          <section
            id="craft-perfection-section"
            className="rounded-3xl p-6 sm:p-10 lg:p-12 shadow-lg space-y-8 transition-all duration-500"
            style={{
              background: t.cardBg,
              border: `1px solid ${t.cardBorder}`
            }}
          >
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span
                className="text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full inline-block transition-colors"
                style={{
                  backgroundColor: t.badgeBg,
                  color: t.badgeText,
                  border: `1px solid ${t.badgeBorder}`
                }}
              >
                Our Expertise
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold transition-colors" style={{ color: t.headingColor }}>
                Everything Brought Together Under One Roof
              </h2>
              <p className="text-xs sm:text-sm transition-colors" style={{ color: t.subTextColor }}>
                Evolving with changing trends, customer expectations, and creative possibilities.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {CAPABILITIES.map((item) => (
                <div
                  key={item.num}
                  className="offering-card p-5 rounded-2xl transition-all duration-300 space-y-3 group cursor-pointer hover:-translate-y-2 hover:shadow-xl"
                  style={{
                    backgroundColor: t.subCardBg,
                    border: `1px solid ${t.subCardBorder}`
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = t.subCardHoverBg;
                    e.currentTarget.style.borderColor = t.subCardHoverBorder;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = t.subCardBg;
                    e.currentTarget.style.borderColor = t.subCardBorder;
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg transition-all duration-300 flex items-center justify-center font-bold text-xs shadow-xs group-hover:scale-110 group-hover:rotate-3"
                      style={{
                        backgroundColor: t.badgeBg,
                        color: t.accentColor,
                        border: `1px solid ${t.badgeBorder}`
                      }}
                    >
                      {item.num}
                    </div>
                    <h3 className="font-serif text-base font-bold transition-colors m-0" style={{ color: t.headingColor }}>
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed m-0 transition-colors" style={{ color: t.subTextColor }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Our Philosophy & Sign-Off */}
          <section
            id="founder-quote-section"
            className="relative text-center max-w-4xl mx-auto py-10 px-6 sm:px-12 rounded-3xl shadow-xl transition-all duration-500"
            style={{
              backgroundColor: t.quoteBg,
              color: t.quoteText,
              border: `2px solid ${t.quoteBorder}`
            }}
          >
            <div
              className="w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-4 shadow-md transition-colors"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: t.quoteAccent,
                border: `1px solid ${t.quoteBorder}`
              }}
            >
              <Quote className="w-5 h-5" />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] font-bold mb-3" style={{ color: t.quoteAccent }}>
              Our Philosophy
            </p>
            <blockquote className="font-serif text-xl sm:text-2xl italic font-medium leading-relaxed m-0 max-w-2xl mx-auto">
              “Every idea deserves a Creative Touch, and Every Gift Deserves to Make an Impression.”
            </blockquote>
            <p className="text-xs sm:text-sm opacity-90 mt-4 mb-0 flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" style={{ color: t.quoteAccent }} />
              <span>New Modi Enterprises — Transforming ideas into long-lasting impressions since 1993.</span>
            </p>
            <div className="mt-5 pt-4 border-t border-white/15">
              <span className="font-bold text-sm tracking-wide block transition-colors" style={{ color: t.quoteAccent }}>
                Thanking You.
              </span>
              <span className="text-xs opacity-75">
                New Modi Enterprises • Patiala
              </span>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
