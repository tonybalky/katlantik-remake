import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

// Load content from our curated content
const excursionsContent = {
  "title": "Excursions & Tours - Katlantik",
  "description": "Discover unforgettable adventures on Boa Vista Island with our premium excursions and tours",
  "hero": {
    "heading": "Adventure Awaits on Boa Vista",
    "subheading": "Explore the stunning landscapes, marine life, and cultural experiences of Cape Verde"
  },
  "categories": [
    {
      "id": "land-excursions",
      "title": "Land Adventures",
      "description": "Explore the island's diverse terrain with our guided tours",
      "activities": [
        {
          "name": "Buggy Tours",
          "description": "Thrilling off-road adventures through desert landscapes and coastal areas",
          "duration": "Half or Full Day",
          "price": "Available on request",
          "image": "/images/buggy-tour.jpg",
          "features": ["Professional guide", "Safety equipment", "Drinks included"]
        },
        {
          "name": "4x4 Excursions",
          "description": "Comfortable exploration of remote areas and hidden gems",
          "duration": "Half or Full Day",
          "price": "Available on request",
          "image": "/images/4x4-excursion.jpg",
          "features": ["Air-conditioned vehicle", "Expert driver", "Scenic stops"]
        },
        {
          "name": "Quad Bike Adventures",
          "description": "Exciting rides through dunes and trails for thrill-seekers",
          "duration": "2-4 hours",
          "price": "Available on request",
          "image": "/images/quad-bike.jpg",
          "features": ["All safety gear", "Training provided", "Guided routes"]
        },
        {
          "name": "Hiking & Nature Walks",
          "description": "Discover the island's flora, fauna, and geological formations",
          "duration": "2-3 hours",
          "price": "Available on request",
          "image": "/images/hiking-tour.jpg",
          "features": ["Naturalist guide", "Educational", "Photography stops"]
        }
      ]
    },
    {
      "id": "water-activities",
      "title": "Water Activities",
      "description": "Experience the crystal-clear waters and marine life around the island",
      "activities": [
        {
          "name": "Snorkeling Tours",
          "description": "Discover vibrant coral reefs and tropical fish in pristine waters",
          "duration": "2 hours",
          "price": "Available on request",
          "image": "/images/snorkeling.jpg",
          "features": ["Equipment provided", "Beginner friendly", "Small groups"]
        },
        {
          "name": "Boat Tours",
          "description": "Explore secluded beaches and coves accessible only by water",
          "duration": "Half Day",
          "price": "Available on request",
          "image": "/images/boat-tour.jpg",
          "features": ["BBQ lunch", "Swimming stops", "Marine wildlife spotting"]
        },
        {
          "name": "Kayak Rentals",
          "description": "Paddle through calm lagoons and along scenic coastlines",
          "duration": "Flexible",
          "price": "Available on request",
          "image": "/images/kayaking.jpg",
          "features": ["Single or double kayaks", "Life jackets", "Paddles included"]
        },
        {
          "name": "Fishing Trips",
          "description": "Join local fishermen for traditional fishing experiences",
          "duration": "Half Day",
          "price": "Available on request",
          "image": "/images/fishing-trip.jpg",
          "features": ["Equipment provided", "Local expertise", "Catch and release"]
        }
      ]
    },
    {
      "id": "wildlife-experiences",
      "title": "Wildlife Encounters",
      "description": "Unique opportunities to observe Cape Verde's distinctive fauna",
      "activities": [
        {
          "name": "Turtle Watching",
          "description": "Witness sea turtles nesting and hatching on protected beaches",
          "duration": "Evening tour",
          "price": "Available on request",
          "image": "/images/turtle-watching.jpg",
          "features": ["Conservation focused", "Expert guide", "Night vision equipment"]
        },
        {
          "name": "Whale Watching",
          "description": "Spot humpback whales during migration season (July-September)",
          "duration": "3-4 hours",
          "price": "Available on request",
          "image": "/images/whale-watching.jpg",
          "features": ["High probability sightings", "Professional guide", "Photography tips"]
        },
        {
          "name": "Horseback Riding",
          "description": "Ride along beaches and through desert landscapes",
          "duration": "1-2 hours",
          "price": "Available on request",
          "image": "/images/horseback-riding.jpg",
          "features": ["All skill levels", "Safety equipment", "Scenic routes"]
        }
      ]
    }
  ],
  "booking_info": {
    "heading": "Book Your Adventure",
    "description": "Contact us to reserve your spot on these exclusive excursions",
    "cta_text": "Request Booking",
    "cta_link": "/contact"
  }
};

export const metadata: Metadata = {
  title: excursionsContent.title,
  description: excursionsContent.description,
};

export default function ExcursionsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-900 to-teal-800 text-white">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {excursionsContent.hero.heading}
            </h1>
            <p className="mt-6 text-lg leading-8 text-green-100">
              {excursionsContent.hero.subheading}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {excursionsContent.categories.map((category, categoryIndex) => (
            <div key={category.id} className="mb-20">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  {category.title}
                </h2>
                <p className="mt-4 text-lg leading-8 text-gray-600">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {category.activities.map((activity, activityIndex) => (
                  <div 
                    key={activityIndex} 
                    className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-gray-200 transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <div className="h-48 bg-gray-200 flex items-center justify-center">
                      <div className="text-gray-500">Activity Image</div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900">{activity.name}</h3>
                      <p className="mt-2 text-gray-600">{activity.description}</p>
                      
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Duration:</span>
                          <span className="font-medium">{activity.duration}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Price:</span>
                          <span className="font-medium">{activity.price}</span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-900">What's Included:</h4>
                        <ul className="mt-2 space-y-1">
                          {activity.features.map((feature, idx) => (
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
        </div>
      </section>

      {/* Booking CTA */}
      <section className="bg-gradient-to-r from-blue-800 to-teal-700 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {excursionsContent.booking_info.heading}
            </h2>
            <p className="mt-4 text-lg leading-8 text-blue-100">
              {excursionsContent.booking_info.description}
            </p>
            <div className="mt-10">
              <Link
                href={excursionsContent.booking_info.cta_link}
                className="rounded-md bg-white px-8 py-4 text-lg font-semibold text-blue-900 shadow-sm hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors"
              >
                {excursionsContent.booking_info.cta_text}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}