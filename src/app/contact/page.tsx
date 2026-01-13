import { Metadata } from 'next';
import Link from 'next/link';
import { EnvelopeIcon, PhoneIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/outline';

// Load content from our curated content
const contactContent = {
  "title": "Contact Us - Katlantik Cape Verde",
  "description": "Get in touch with our team for excursions, rentals, real estate, or any inquiries about Cape Verde",
  "hero": {
    "heading": "Get in Touch",
    "subheading": "Our team is ready to assist you with planning your Cape Verde experience"
  },
  "contact_methods": [
    {
      "type": "phone",
      "label": "Phone",
      "value": "+238 950 6771",
      "secondary_value": "+238 950 9389",
      "description": "Available daily 8am-8pm Cape Verde time"
    },
    {
      "type": "whatsapp",
      "label": "WhatsApp",
      "value": "+238 950 6771",
      "secondary_value": "+238 983 0055",
      "description": "Quick responses for booking and inquiries"
    },
    {
      "type": "email",
      "label": "Email",
      "value": "gestione@katlantik.com",
      "description": "For detailed inquiries and bookings"
    },
    {
      "type": "address",
      "label": "Office",
      "value": "Santa Monica, Boa Vista",
      "description": "Our main office location on Boa Vista Island"
    }
  ],
  "form_fields": [
    {
      "name": "name",
      "label": "Full Name",
      "type": "text",
      "required": true
    },
    {
      "name": "email",
      "label": "Email Address",
      "type": "email",
      "required": true
    },
    {
      "name": "phone",
      "label": "Phone Number",
      "type": "tel",
      "required": false
    },
    {
      "name": "service_type",
      "label": "Service Interest",
      "type": "select",
      "options": ["Excursions", "Rental Inquiry", "Real Estate", "General Information", "Other"],
      "required": true
    },
    {
      "name": "message",
      "label": "Your Message",
      "type": "textarea",
      "required": true
    }
  ],
  "office_hours": {
    "title": "Office Hours",
    "days": [
      {"day": "Monday - Friday", "hours": "8:00 AM - 8:00 PM"},
      {"day": "Saturday", "hours": "9:00 AM - 6:00 PM"},
      {"day": "Sunday", "hours": "10:00 AM - 4:00 PM"}
    ],
    "timezone": "GMT (Cape Verde Time)"
  },
  "social_links": [
    {
      "platform": "Facebook",
      "url": "https://www.facebook.com/FabienMarta/",
      "description": "Follow us for updates and travel inspiration"
    }
  ],
  "emergency": {
    "title": "Emergency Contacts",
    "items": [
      {
        "name": "Tourist Police",
        "number": "132"
      },
      {
        "name": "Ambulance",
        "number": "130"
      },
      {
        "name": "Fire Department",
        "number": "131"
      }
    ]
  }
};

export const metadata: Metadata = {
  title: contactContent.title,
  description: contactContent.description,
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-teal-900 to-cyan-800 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {contactContent.hero.heading}
            </h1>
            <p className="mt-6 text-lg leading-8 text-teal-100">
              {contactContent.hero.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
                Contact Information
              </h2>
              
              <div className="space-y-8">
                {contactContent.contact_methods.map((method, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0">
                      {method.type === 'phone' && (
                        <PhoneIcon className="h-6 w-6 text-blue-600" />
                      )}
                      {method.type === 'email' && (
                        <EnvelopeIcon className="h-6 w-6 text-blue-600" />
                      )}
                      {method.type === 'address' && (
                        <MapPinIcon className="h-6 w-6 text-blue-600" />
                      )}
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">{method.label}</h3>
                      <p className="text-gray-600 mt-1">
                        {method.value}
                        {method.secondary_value && (
                          <>
                            <br />
                            {method.secondary_value}
                          </>
                        )}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">{method.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Office Hours */}
              <div className="mt-12">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <ClockIcon className="h-5 w-5 mr-2 text-blue-600" />
                  {contactContent.office_hours.title}
                </h3>
                <div className="space-y-2">
                  {contactContent.office_hours.days.map((day, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-600">{day.day}</span>
                      <span className="text-gray-900 font-medium">{day.hours}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-4">{contactContent.office_hours.timezone}</p>
              </div>

              {/* Emergency Contacts */}
              <div className="mt-12">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{contactContent.emergency.title}</h3>
                <div className="space-y-2">
                  {contactContent.emergency.items.map((item, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-gray-600">{item.name}</span>
                      <span className="text-gray-900 font-medium">{item.number}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-8">
                Send us a Message
              </h2>
              
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border"
                  />
                </div>

                <div>
                  <label htmlFor="service_type" className="block text-sm font-medium text-gray-700">
                    Service Interest *
                  </label>
                  <select
                    id="service_type"
                    name="service_type"
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border"
                  >
                    <option value="">Select a service</option>
                    <option value="Excursions">Excursions</option>
                    <option value="Rental Inquiry">Rental Inquiry</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="General Information">General Information</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border"
                  ></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Find Us
            </h2>
            <p className="mt-4 text-lg leading-8 text-gray-600">
              Visit our office in Santa Monica, Boa Vista
            </p>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="h-96 bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPinIcon className="h-12 w-12 text-blue-600 mx-auto" />
                <p className="mt-4 text-gray-600">Interactive map showing our location in Santa Monica, Boa Vista</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}