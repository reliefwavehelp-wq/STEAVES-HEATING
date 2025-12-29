export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img 
              src="https://static.readdy.ai/image/c9e5fe1254f6174282a8d2603f68822d/8d9248f888c996f8f4a26d1ff57bf527.png" 
              alt="Steve's Heating Logo" 
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Professional HVAC services in Santa Monica and Los Angeles. Licensed, insured, and trusted for over 15 years.
            </p>
            <div className="flex gap-3">
              <a href="#" rel="nofollow" className="w-10 h-10 flex items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-lg"></i>
              </a>
              <a href="#" rel="nofollow" className="w-10 h-10 flex items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors cursor-pointer">
                <i className="ri-twitter-fill text-lg"></i>
              </a>
              <a href="#" rel="nofollow" className="w-10 h-10 flex items-center justify-center bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors cursor-pointer">
                <i className="ri-instagram-line text-lg"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">
              <a href="#services" className="hover:text-gray-300 transition-colors">Services</a>
            </h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors cursor-pointer">AC Repair</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Heating Services</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors cursor-pointer">HVAC Maintenance</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors cursor-pointer">Emergency Repairs</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-white transition-colors cursor-pointer">System Replacement</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">
              <a href="#contact" className="hover:text-gray-300 transition-colors">Contact Info</a>
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <i className="ri-map-pin-line text-lg mt-0.5 flex-shrink-0"></i>
                <span className="text-gray-300">Santa Monica, Los Angeles, CA</span>
              </li>
              <li className="flex items-start gap-2">
                <i className="ri-phone-line text-lg mt-0.5 flex-shrink-0"></i>
                <a href="tel:999-283-5583" className="text-gray-300 hover:text-white transition-colors cursor-pointer">999-283-5583</a>
              </li>
              <li className="flex items-start gap-2">
                <i className="ri-time-line text-lg mt-0.5 flex-shrink-0"></i>
                <span className="text-gray-300">24/7 Emergency Service</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Service Areas</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Santa Monica</li>
              <li>Los Angeles</li>
              <li>West LA</li>
              <li>Pacific Palisades</li>
              <li>Brentwood</li>
              <li>Venice</li>
              <li>Marina del Rey</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; {currentYear} Steve's Heating. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors cursor-pointer">
                Website Builder
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
