import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

// Load content from our curated content
const homeContent = {
  "title": "Katlantik - Cape Verde Travel Experiences",
  "description": "Discover unforgettable excursions, premium rentals, and real estate opportunities on Boa Vista Island, Cape Verde",
  "hero": {
    "heading": "Experience Paradise on Boa Vista Island",
    "subheading": "Premium excursions, luxury rentals, and exclusive real estate opportunities in Cape Verde",
    "cta_primary": {
      "text": "Explore Excursions",
      "link": "/excursions"
    },
    "cta_secondary": {
      "text": "View Properties",
      "link": "/real-estate"
    }
  },
  "featured_sections": [
    {
      "title": "Unforgettable Excursions",
      "description": "From buggy adventures to boat tours, explore the stunning landscapes and marine life of Boa Vista",
      "icon": "island",
      "link": "/excursions"
    },
    {
      "title": "Luxury Rentals",
      "description": "Premium accommodations including apartments, villas, and unique properties for your stay",
      "icon": "home",
      "link": "/rentals"
    },
    {
      "title": "Real Estate Opportunities",
      "description": "Invest in paradise with our exclusive selection of properties for sale",
      "icon": "building",
      "link": "/real-estate"
    }
  ],
  "about_intro": {
    "heading": "Your Gateway to Cape Verde",
    "description": "With years of local expertise, we offer authentic experiences and premium services tailored to your desires"
  },
  "contact_cta": {
    "heading": "Ready for Your Cape Verde Adventure?",
    "description": "Contact us today to plan your perfect getaway or inquire about investment opportunities",
    "cta_text": "Get in Touch",
    "cta_link": "/contact"
  }
};

export const metadata: Metadata = {
  title: homeContent.title,
  description: homeContent.description,
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-teal-800 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              {homeContent.hero.heading}
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              {homeContent.hero.subheading}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href={homeContent.hero.cta_primary.link}
                className="rounded-md bg-white px-6 py-3 text-lg font-semibold text-blue-900 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                {homeContent.hero.cta_primary.text}
              </Link>
              <Link
                href={homeContent.hero.cta_secondary.link}
                className="rounded-md bg-transparent px-6 py-3 text-lg font-semibold text-white shadow-sm ring-2 ring-white ring-inset hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                {homeContent.hero.cta_secondary.text}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sections */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Services
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Discover the best of Cape Verde with our premium services
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {homeContent.featured_sections.map((section, index) => (
              <Link
                key={index}
                href={section.link}
                className="group rounded-xl bg-white p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-200"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 text-blue-800 group-hover:bg-blue-200 transition-colors">
                  {section.icon === 'island' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {section.icon === 'home' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  )}
                  {section.icon === 'building' && (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  {section.title}
                </h3>
                <p className="mt-2 text-gray-600">
                  {section.description}
                </p>
                <div className="mt-4 flex items-center text-blue-600 font-medium group-hover:text-blue-800 transition-colors">
                  Learn more
                  <ArrowRightIcon className="ml-1 h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Intro */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {homeContent.about_intro.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              {homeContent.about_intro.description}
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-r from-blue-800 to-teal-700 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {homeContent.contact_cta.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-blue-100">
              {homeContent.contact_cta.description}
            </p>
            <div className="mt-10">
              <Link
                href={homeContent.contact_cta.cta_link}
                className="rounded-md bg-white px-8 py-4 text-lg font-semibold text-blue-900 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                {homeContent.contact_cta.cta_text}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}