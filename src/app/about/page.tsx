import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

// Load content from our curated content
const aboutContent = {
  "title": "About Katlantik - Your Cape Verde Experts",
  "description": "Learn about our company, mission, and commitment to providing exceptional experiences in Cape Verde",
  "hero": {
    "heading": "Our Story",
    "subheading": "Connecting travelers with the authentic beauty of Cape Verde since 2008"
  },
  "company_overview": {
    "mission": "To provide authentic, sustainable, and memorable experiences that showcase the natural beauty and culture of Cape Verde while supporting local communities.",
    "vision": "To be the premier destination services provider in Cape Verde, known for exceptional service, environmental responsibility, and community engagement.",
    "values": [
      {
        "title": "Authenticity",
        "description": "We offer genuine experiences that connect visitors with local culture and traditions"
      },
      {
        "title": "Sustainability",
        "description": "We operate with environmental consciousness and support conservation efforts"
      },
      {
        "title": "Excellence",
        "description": "We maintain the highest standards in service delivery and customer satisfaction"
      },
      {
        "title": "Community",
        "description": "We work closely with local communities to ensure mutual benefits"
      }
    ]
  },
  "history": {
    "title": "Our Journey",
    "milestones": [
      {
        "year": "2008",
        "event": "Company founded by Fabien Marta with focus on local excursions"
      },
      {
        "year": "2012",
        "event": "Expanded to include vacation rentals and property management"
      },
      {
        "year": "2015",
        "event": "Launched real estate division focusing on sustainable developments"
      },
      {
        "year": "2018",
        "event": "Achieved certification for sustainable tourism practices"
      },
      {
        "year": "2020",
        "event": "Implemented enhanced health and safety protocols"
      },
      {
        "year": "Present",
        "event": "Leading provider of integrated services in Cape Verde tourism"
      }
    ]
  },
  "team": {
    "title": "Meet Our Team",
    "members": [
      {
        "name": "Fabien Marta",
        "position": "Founder & CEO",
        "bio": "Local expert with over 15 years of experience in Cape Verde tourism and real estate development."
      },
      {
        "name": "Maria Santos",
        "position": "Operations Manager",
        "bio": "Cape Verdean native with extensive experience in hospitality and customer service."
      },
      {
        "name": "Carlos Mendes",
        "position": "Excursions Director",
        "bio": "Certified guide with deep knowledge of local geography, history, and marine life."
      }
    ]
  },
  "community_impact": {
    "title": "Our Impact",
    "initiatives": [
      {
        "title": "Sea Turtle Conservation",
        "description": "Active participation in monitoring and protecting nesting sites"
      },
      {
        "title": "Local Employment",
        "description": "Providing jobs and training opportunities for residents"
      },
      {
        "title": "Cultural Preservation",
        "description": "Supporting traditional crafts and cultural events"
      },
      {
        "title": "Environmental Protection",
        "description": "Promoting responsible tourism practices and waste reduction"
      }
    ]
  },
  "certifications": {
    "title": "Certifications & Partnerships",
    "items": [
      "Sustainable Tourism Certification",
      "Cape Verde Tourism Board Member",
      "International Ecotourism Society Affiliate"
    ]
  },
  "cta": {
    "heading": "Experience Cape Verde with Experts",
    "description": "Join us for an authentic journey through the beauty of Cape Verde",
    "cta_text": "Explore Our Services",
    "cta_link": "/excursions"
  }
};

export const metadata: Metadata = {
  title: aboutContent.title,
  description: aboutContent.description,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {aboutContent.hero.heading}
            </h1>
            <p className="mt-6 text-lg leading-8 text-blue-100">
              {aboutContent.hero.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Mission & Vision */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Our Mission & Values
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {aboutContent.company_overview.mission}
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {aboutContent.company_overview.vision}
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Core Values</h3>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {aboutContent.company_overview.values.map((value, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl text-center">
                  <h4 className="text-lg font-semibold text-gray-900">{value.title}</h4>
                  <p className="mt-2 text-gray-600">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* History Timeline */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">{aboutContent.history.title}</h3>
            <div className="relative">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
              
              <div className="space-y-12">
                {aboutContent.history.milestones.map((milestone, index) => (
                  <div 
                    key={index} 
                    className={`relative flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center`}
                  >
                    <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 text-right' : 'md:pl-12 text-left'}`}>
                      <div className="inline-block bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        {milestone.year}
                      </div>
                      <h4 className="mt-4 text-xl font-semibold text-gray-900">{milestone.event}</h4>
                    </div>
                    <div className="hidden md:block absolute left-1/2 top-1/2 w-4 h-4 bg-blue-600 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                    <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">{aboutContent.team.title}</h3>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {aboutContent.team.members.map((member, index) => (
                <div key={index} className="text-center">
                  <div className="mx-auto h-32 w-32 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                    <div className="text-gray-500">Team Photo</div>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">{member.name}</h4>
                  <p className="text-blue-600 font-medium">{member.position}</p>
                  <p className="mt-2 text-gray-600">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Community Impact */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">{aboutContent.community_impact.title}</h3>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {aboutContent.community_impact.initiatives.map((initiative, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="text-lg font-semibold text-gray-900">{initiative.title}</h4>
                  <p className="mt-2 text-gray-600">{initiative.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">{aboutContent.certifications.title}</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {aboutContent.certifications.items.map((cert, index) => (
                <div key={index} className="bg-gray-100 px-6 py-3 rounded-lg">
                  <span className="text-gray-800 font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-800 to-teal-700 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {aboutContent.cta.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-blue-100">
              {aboutContent.cta.description}
            </p>
            <div className="mt-10">
              <Link
                href={aboutContent.cta.cta_link}
                className="rounded-md bg-white px-8 py-4 text-lg font-semibold text-blue-900 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                {aboutContent.cta.cta_text}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}