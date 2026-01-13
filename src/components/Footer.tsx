import Link from 'next/link';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Excursions', href: '/excursions' },
    { name: 'Rentals', href: '/rentals' },
    { name: 'Real Estate', href: '/real-estate' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const contactInfo = [
    { label: 'Phone', value: '+238 950 6771' },
    { label: 'WhatsApp', value: '+238 950 6771' },
    { label: 'Email', value: 'gestione@katlantik.com' },
    { label: 'Location', value: 'Santa Monica, Boa Vista, Cape Verde' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl overflow-hidden px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">Katlantik</h3>
            <p className="text-gray-300 text-sm">
              Your trusted partner for unforgettable experiences in Cape Verde. 
              Premium excursions, luxury rentals, and real estate opportunities.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2">
              {contactInfo.map((info, index) => (
                <li key={index} className="text-gray-300 text-sm">
                  <span className="font-medium">{info.label}:</span> {info.value}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Office Hours</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Mon-Fri: 8:00 AM - 8:00 PM</li>
              <li>Sat: 9:00 AM - 6:00 PM</li>
              <li>Sun: 10:00 AM - 4:00 PM</li>
              <li className="pt-2">(GMT - Cape Verde Time)</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} Katlantik. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link href="/privacy-policy" className="text-sm text-gray-400 hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-sm text-gray-400 hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};