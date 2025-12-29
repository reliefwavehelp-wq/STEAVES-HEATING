export default function MapSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Serving <strong>Santa Monica</strong> &amp; Los Angeles
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Proudly providing expert HVAC services throughout Santa Monica and the greater Los Angeles area. Fast, reliable service when you need it most.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-900 text-white rounded-lg flex-shrink-0">
                  <i className="ri-map-pin-line text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-2">Service Area</h4>
                  <p className="text-gray-600 text-sm">
                    Santa Monica, Los Angeles, West LA, Pacific Palisades, Brentwood, Venice, Marina del Rey, and surrounding areas
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-900 text-white rounded-lg flex-shrink-0">
                  <i className="ri-phone-line text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-2">Contact Us</h4>
                  <a href="tel:999-283-5583" className="text-gray-900 font-semibold text-xl hover:text-gray-700 transition-colors cursor-pointer">
                    999-283-5583
                  </a>
                  <p className="text-gray-600 text-sm mt-1">Available 24/7 for emergencies</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-gray-900 text-white rounded-lg flex-shrink-0">
                  <i className="ri-time-line text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-2">Business Hours</h4>
                  <div className="text-gray-600 text-sm space-y-1">
                    <p><strong>Monday - Friday:</strong> 8:00 AM - 6:00 PM</p>
                    <p><strong>Saturday:</strong> 9:00 AM - 3:00 PM</p>
                    <p><strong>Sunday:</strong> Emergency Service Only</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden shadow-lg h-[500px] w-full">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d52901.321234567!2d-118.5!3d34.0195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2a4cec2910019%3A0xb4170ab5ff23f5ab!2sSanta%20Monica%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Steve's Heating Service Area - Santa Monica, CA"
              aria-label="Google Map showing Steve's Heating service area in Santa Monica"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
