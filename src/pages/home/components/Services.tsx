export default function Services() {
  const services = [
    {
      icon: 'ri-temp-cold-line',
      title: 'AC Repair & Installation',
      description: 'Expert air conditioning repair and installation services in Santa Monica. We service all major brands and provide same-day emergency AC repair to keep your home cool and comfortable.',
      image: 'https://readdy.ai/api/search-image?query=professional%20technician%20installing%20modern%20air%20conditioning%20unit%20clean%20white%20wall%20minimal%20grey%20interior%20professional%20service%20photography%20bright%20natural%20light&width=600&height=400&seq=service-ac-1&orientation=landscape'
    },
    {
      icon: 'ri-fire-line',
      title: 'Heating System Services',
      description: 'Complete heating solutions including furnace repair, heating installation, and maintenance. Our certified HVAC technicians ensure your heating system operates efficiently throughout the winter.',
      image: 'https://readdy.ai/api/search-image?query=modern%20furnace%20heating%20system%20installation%20clean%20basement%20professional%20HVAC%20equipment%20grey%20tones%20technical%20service%20photography%20well%20lit%20environment&width=600&height=400&seq=service-heat-2&orientation=landscape'
    },
    {
      icon: 'ri-tools-line',
      title: 'HVAC Maintenance',
      description: 'Preventive HVAC maintenance plans to extend system life and improve efficiency. Regular maintenance in Santa Monica helps prevent costly repairs and ensures optimal performance year-round.',
      image: 'https://readdy.ai/api/search-image?query=HVAC%20technician%20performing%20maintenance%20check%20on%20air%20conditioning%20system%20professional%20tools%20clean%20modern%20home%20grey%20color%20scheme%20service%20documentation&width=600&height=400&seq=service-maint-3&orientation=landscape'
    },
    {
      icon: 'ri-flashlight-line',
      title: 'Emergency Repairs',
      description: 'Available 24/7 for emergency HVAC repairs in Los Angeles. When your heating or cooling system fails, our Santa Monica team responds quickly to restore comfort to your home.',
      image: 'https://readdy.ai/api/search-image?query=emergency%20HVAC%20service%20van%20arriving%20at%20residential%20home%20professional%20technician%20with%20tools%20grey%20service%20vehicle%20urgent%20repair%20situation%20clean%20suburban%20setting&width=600&height=400&seq=service-emerg-4&orientation=landscape'
    },
    {
      icon: 'ri-air-condition-line',
      title: 'Duct Cleaning',
      description: 'Professional air duct cleaning services to improve indoor air quality. Remove dust, allergens, and debris from your HVAC system for healthier air circulation in your Santa Monica home.',
      image: 'https://readdy.ai/api/search-image?query=clean%20air%20duct%20ventilation%20system%20professional%20cleaning%20equipment%20modern%20home%20interior%20grey%20tones%20fresh%20air%20quality%20service%20photography&width=600&height=400&seq=service-duct-5&orientation=landscape'
    },
    {
      icon: 'ri-settings-3-line',
      title: 'System Replacement',
      description: 'Complete HVAC system replacement with energy-efficient models. Our Los Angeles experts help you choose the right heating and cooling system for your home and budget.',
      image: 'https://readdy.ai/api/search-image?query=new%20modern%20HVAC%20system%20installation%20energy%20efficient%20unit%20clean%20professional%20setup%20grey%20and%20white%20contemporary%20home%20technical%20equipment%20display&width=600&height=400&seq=service-replace-6&orientation=landscape'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <strong>HVAC Services</strong>
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive heating and cooling solutions for Santa Monica homes and businesses. Professional HVAC services you can trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <article key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer">
              <div className="relative h-56 w-full overflow-hidden">
                <img 
                  src={service.image}
                  alt={service.title}
                  title={`${service.title} - Steve's Heating Santa Monica`}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="w-14 h-14 flex items-center justify-center bg-gray-900 text-white rounded-lg mb-4">
                  <i className={`${service.icon} text-2xl`}></i>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  <a href="#contact" className="hover:text-gray-700 transition-colors">
                    {service.title}
                  </a>
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a 
            href="tel:999-283-5583"
            className="inline-block bg-gray-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-800 transition-colors shadow-lg whitespace-nowrap cursor-pointer"
          >
            Schedule Service Today
          </a>
        </div>
      </div>
    </section>
  );
}
