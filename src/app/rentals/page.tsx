import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

// Load content from our curated content
const rentalsContent = {
  "title": "Rentals & Accommodations - Katlantik",
  "description": "Premium vacation rentals including apartments, villas, and unique properties on Boa Vista Island",
  "hero": {
    "heading": "Luxury Stays in Paradise",
    "subheading": "Choose from our carefully selected accommodations for your perfect Cape Verde getaway"
  },
  "property_types": [
    {
      "id": "apartments",
      "title": "Luxury Apartments",
      "description": "Modern, comfortable apartments with stunning views and premium amenities",
      "properties": [
        {
          "name": "Ocean View Apartment",
          "location": "Santa Monica",
          "bedrooms": 2,
          "bathrooms": 2,
          "capacity": 4,
          "amenities": ["Sea view", "Private terrace", "Fully equipped kitchen", "AC", "WiFi"],
          "price": "Available on request",
          "image": "/images/ocean-view-apartment.jpg",
          "features": ["Direct beach access", "Pool", "Parking"]
        },
        {
          "name": "Desert Oasis Apartment",
          "location": "Sal Rei",
          "bedrooms": 1,
          "bathrooms": 1,
          "capacity": 2,
          "amenities": ["Traditional architecture", "Courtyard", "Kitchenette", "AC", "WiFi"],
          "price": "Available on request",
          "image": "/images/desert-oasis-apartment.jpg",
          "features": ["Quiet location", "Garden", "Parking"]
        }
      ]
    },
    {
      "id": "villas",
      "title": "Exclusive Villas",
      "description": "Private villas offering ultimate comfort and privacy for families and groups",
      "properties": [
        {
          "name": "Beachfront Villa",
          "location": "Santa Monica",
          "bedrooms": 4,
          "bathrooms": 4,
          "capacity": 8,
          "amenities": ["Private beach access", "Infinity pool", "Chef's kitchen", "Multiple terraces", "AC", "WiFi"],
          "price": "Available on request",
          "image": "/images/beachfront-villa.jpg",
          "features": ["Personal chef available", "Housekeeping", "Concierge service"]
        },
        {
          "name": "Desert Luxury Villa",
          "location": "Vila do Maio",
          "bedrooms": 3,
          "bathrooms": 3,
          "capacity": 6,
          "amenities": ["Panoramic views", "Private pool", "Outdoor kitchen", "AC", "WiFi"],
          "price": "Available on request",
          "image": "/images/desert-luxury-villa.jpg",
          "features": ["BBQ area", "Lounge areas", "Stargazing deck"]
        }
      ]
    },
    {
      "id": "unique-properties",
      "title": "Unique Properties",
      "description": "Special accommodations with character and authentic Cape Verdean charm",
      "properties": [
        {
          "name": "Ca Madeira Deluxe",
          "location": "Santa Monica",
          "bedrooms": 2,
          "bathrooms": 2,
          "capacity": 4,
          "amenities": ["Traditional design", "Wooden architecture", "Terrace", "Kitchen", "AC", "WiFi"],
          "price": "Available on request",
          "image": "/images/ca-madeira-deluxe.jpg",
          "features": ["Authentic experience", "Local materials", "Cultural immersion"]
        },
        {
          "name": "Ca Jinni",
          "location": "Santa Monica",
          "bedrooms": 1,
          "bathrooms": 1,
          "capacity": 2,
          "amenities": ["Intimate setting", "Garden view", "Compact kitchen", "AC", "WiFi"],
          "price": "Available on request",
          "image": "/images/ca-jinni.jpg",
          "features": ["Peaceful location", "Garden access", "Cozy atmosphere"]
        }
      ]
    }
  ],
  "services": {
    "title": "Premium Services",
    "items": [
      {
        "name": "Concierge Service",
        "description": "Personalized recommendations and arrangements for activities, dining, and transportation"
      },
      {
        "name": "Airport Transfer",
        "description": "Comfortable transfers between the airport and your accommodation"
      },
      {
        "name": "Car Rental",
        "description": "Explore the island at your own pace with our reliable vehicles"
      },
      {
        "name": "Cook Service",
        "description": "Authentic Cape Verdean cuisine prepared by local chefs"
      }
    ]
  },
  "booking_info": {
    "heading": "Reserve Your Stay",
    "description": "Contact us to check availability and book your perfect accommodation",
    "cta_text": "Check Availability",
    "cta_link": "/contact"
  }
};

export const metadata: Metadata = {
  title: rentalsContent.title,
  description: rentalsContent.description,
};

export default function RentalsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-amber-900 to-orange-800 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {rentalsContent.hero.heading}
            </h1>
            <p className="mt-6 text-lg leading-8 text-amber-100">
              {rentalsContent.hero.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {rentalsContent.property_types.map((propertyType, typeIndex) => (
            <div key={propertyType.id} className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  {propertyType.title}
                </h2>
                <p className="mt-4 text-lg leading-8 text-gray-600">
                  {propertyType.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                {propertyType.properties.map((property, propertyIndex) => (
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
                        <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                          {property.price}
                        </span>
                      </div>
                      
                      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-gray-900">{property.bedrooms}</p>
                          <p className="text-sm text-gray-600">Bedrooms</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-900">{property.bathrooms}</p>
                          <p className="text-sm text-gray-600">Bathrooms</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-gray-900">{property.capacity}</p>
                          <p className="text-sm text-gray-600">Capacity</p>
                        </div>
                      </div>

                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-900">Amenities:</h4>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {property.amenities.map((amenity, idx) => (
                            <span 
                              key={idx} 
                              className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-800"
                            >
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-900">Features:</h4>
                        <ul className="mt-2 space-y-1">
                          {property.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start text-sm text-gray-600">
                              <svg className="mr-2 mt-0.5 h-4 w-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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

          {/* Premium Services */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                {rentalsContent.services.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {rentalsContent.services.items.map((service, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                  <p className="mt-2 text-gray-600">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="bg-gradient-to-r from-blue-800 to-teal-700 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {rentalsContent.booking_info.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-blue-100">
              {rentalsContent.booking_info.description}
            </p>
            <div className="mt-10">
              <Link
                href={rentalsContent.booking_info.cta_link}
                className="rounded-md bg-white px-8 py-4 text-lg font-semibold text-blue-900 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                {rentalsContent.booking_info.cta_text}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}