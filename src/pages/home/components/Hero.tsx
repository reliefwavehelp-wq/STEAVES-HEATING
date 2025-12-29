export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://readdy.ai/api/search-image?query=modern%20professional%20HVAC%20technician%20working%20on%20air%20conditioning%20unit%20in%20clean%20contemporary%20home%20interior%20with%20soft%20natural%20lighting%20minimalist%20grey%20tones%20professional%20service%20atmosphere%20high%20quality%20commercial%20photography%20style&width=1920&height=1080&seq=hero-hvac-bg&orientation=landscape"
          alt="Professional HVAC Services"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/60"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-6 text-center w-full">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Expert <strong>HVAC Services</strong> in Santa Monica
          </h2>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed">
            Professional heating and cooling solutions for your home. Licensed, insured, and trusted by Santa Monica residents for over 15 years.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToContact}
              className="bg-gray-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
            >
              Get Free Estimate
            </button>
            <a 
              href="tel:999-283-5583"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
            >
              <i className="ri-phone-line mr-2"></i>
              Call 999-283-5583
            </a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-white">
            <div className="flex items-center gap-2">
              <i className="ri-shield-check-line text-2xl"></i>
              <span className="text-sm font-medium">Licensed &amp; Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="ri-time-line text-2xl"></i>
              <span className="text-sm font-medium">24/7 Emergency Service</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="ri-star-fill text-2xl"></i>
              <span className="text-sm font-medium">5-Star Rated</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
