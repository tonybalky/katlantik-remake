import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

// Load content from our curated content
const realEstateContent = {
  "title": "Real Estate - Investment Opportunities in Cape Verde",
  "description": "Premium real estate investments on Boa Vista Island, Cape Verde - Your gateway to paradise property ownership",
  "hero": {
    "heading": "Invest in Paradise",
    "subheading": "Exclusive real estate opportunities on the stunning island of Boa Vista, Cape Verde"
  },
  "investment_opportunities": [
    {
      "id": "residential",
      "title": "Residential Properties",
      "description": "Luxury homes and apartments in prime locations",
      "property_types": [
        {
          "name": "Oceanfront Villas",
          "description": "Exclusive villas with direct beach access and panoramic ocean views",
          "price_range": "From €500,000",
          "location": "Santa Monica Beach",
          "features": ["Private pools", "Gardens", "Modern amenities", "Security systems"],
          "image": "/images/oceanfront-villa-real-estate.jpg"
        },
        {
          "name": "Apartment Complexes",
          "description": "Modern apartment developments with shared facilities",
          "price_range": "From €150,000",
          "location": "Sal Rei Town Center",
          "features": ["Swimming pools", "Gym", "Concierge", "Parking"],
          "image": "/images/apartment-complex.jpg"
        }
      ]
    },
    {
      "id": "commercial",
      "title": "Commercial Properties",
      "description": "Business opportunities in growing tourism sector",
      "property_types": [
        {
          "name": "Hotel Properties",
          "description": "Established hotels and resort properties ready for operation",
          "price_range": "From €1,000,000",
          "location": "Tourist Areas",
          "features": ["Operating licenses", "Existing clientele", "Management systems"],
          "image": "/images/hotel-property.jpg"
        },
        {
          "name": "Restaurant Spaces",
          "description": "Prime locations for hospitality businesses",
          "price_range": "From €75,000",
          "location": "Tourist Hotspots",
          "features": ["Kitchen equipment", "Licensing", "Established location"],
          "image": "/images/restaurant-space.jpg"
        }
      ]
    },
    {
      "id": "land",
      "title": "Land Investments",
      "description": "Development opportunities on beautiful plots",
      "property_types": [
        {
          "name": "Beachfront Plots",
          "description": "Prime oceanfront land for custom development",
          "price_range": "From €200,000",
          "location": "Coastal Areas",
          "features": ["Development rights", "Utilities access", "Scenic views"],
          "image": "/images/beachfront-plot.jpg"
        },
        {
          "name": "Inland Development Sites",
          "description": "Large plots for residential or commercial development",
          "price_range": "From €50,000",
          "location": "Strategic Locations",
          "features": ["Infrastructure access", "Development flexibility", "Growth potential"],
          "image": "/images/inland-development.jpg"
        }
      ]
    }
  ],
  "benefits": {
    "title": "Why Invest in Cape Verde?",
    "items": [
      {
        "title": "Growing Tourism Market",
        "description": "Cape Verde's tourism industry is expanding rapidly with increasing visitor numbers"
      },
      {
        "title": "Government Incentives",
        "description": "Attractive investment programs and tax benefits for foreign investors"
      },
      {
        "title": "Currency Stability",
        "description": "Euro-based economy providing stability for international investors"
      },
      {
        "title": "Quality of Life",
        "description": "Beautiful climate, friendly people, and peaceful environment"
      }
    ]
  },
  "process": {
    "title": "Investment Process",
    "steps": [
      {
        "step": 1,
        "title": "Consultation",
        "description": "Discuss your investment goals and preferences with our experts"
      },
      {
        "step": 2,
        "title": "Property Search",
        "description": "We identify suitable properties matching your criteria"
      },
      {
        "step": 3,
        "title": "Due Diligence",
        "description": "Thorough investigation of legal and technical aspects"
      },
      {
        "step": 4,
        "title": "Purchase Process",
        "description": "Assistance with legal procedures and documentation"
      },
      {
        "step": 5,
        "title": "Property Management",
        "description": "Ongoing management and rental services available"
      }
    ]
  },
  "contact_cta": {
    "heading": "Start Your Investment Journey",
    "description": "Contact our real estate specialists to explore opportunities",
    "cta_text": "Schedule Consultation",
    "cta_link": "/contact"
  }
};

export const metadata: Metadata = {
  title: realEstateContent.title,
  description: realEstateContent.description,
};

export default function RealEstatePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-purple-900 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {realEstateContent.hero.heading}
            </h1>
            <p className="mt-6 text-lg leading-8 text-purple-100">
              {realEstateContent.hero.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {realEstateContent.investment_opportunities.map((opportunity, opportunityIndex) => (
            <div key={opportunity.id} className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  {opportunity.title}
                </h2>
                <p className="mt-4 text-lg leading-8 text-gray-600">
                  {opportunity.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {opportunity.property_types.map((property, propertyIndex) => (
                  <div 
                    key={propertyIndex} 
                    className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-200 transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <div className="h-64 bg-gray-200 flex items-center justify-center">
                      <div className="text-gray-500">Property Image</div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900">{property.name}</h3>
                          <p className="mt-1 text-gray-600">{property.location}</p>
                        </div>
                        <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800">
                          {property.price_range}
                        </span>
                      </div>
                      
                      <p className="mt-4 text-gray-600">{property.description}</p>

                      <div className="mt-6">
                        <h4 className="text-sm font-medium text-gray-900">Key Features:</h4>
                        <ul className="mt-2 space-y-2">
                          {property.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start text-sm text-gray-600">
                              <svg className="mr-2 mt-0.5 h-4 w-4 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Benefits Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {realEstateContent.benefits.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {realEstateContent.benefits.items.map((benefit, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900">{benefit.title}</h3>
                  <p className="mt-2 text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Investment Process */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {realEstateContent.process.title}
              </h2>
            </div>

            <div className="relative">
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gray-200 transform -translate-y-1/2 -z-10"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                {realEstateContent.process.steps.map((step, index) => (
                  <div key={index} className="relative flex flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-purple-600 text-white font-bold text-lg">
                      {step.step}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-gray-900">{step.title}</h3>
                    <p className="mt-2 text-gray-600 text-sm">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-gradient-to-r from-blue-800 to-teal-700 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {realEstateContent.contact_cta.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-blue-100">
              {realEstateContent.contact_cta.description}
            </p>
            <div className="mt-10">
              <Link
                href={realEstateContent.contact_cta.cta_link}
                className="rounded-md bg-white px-8 py-4 text-lg font-semibold text-blue-900 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                {realEstateContent.contact_cta.cta_text}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}