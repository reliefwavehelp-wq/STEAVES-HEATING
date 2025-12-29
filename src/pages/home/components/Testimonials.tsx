import { useState } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Jennifer Martinez',
      location: 'Santa Monica, CA',
      rating: 5,
      text: 'Steve\'s Heating saved us during a heatwave! Our AC broke down and they came out the same day. The technician was professional, explained everything clearly, and had us up and running in no time. Best HVAC service in Santa Monica!',
      image: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20satisfied%20female%20homeowner%20smiling%20in%20modern%20grey%20and%20white%20home%20interior%20natural%20lighting%20happy%20customer%20testimonial%20photography&width=400&height=400&seq=testimonial-1&orientation=squarish'
    },
    {
      name: 'Michael Chen',
      location: 'Los Angeles, CA',
      rating: 5,
      text: 'I\'ve used Steve\'s Heating for both AC repair and furnace maintenance. They\'re always on time, fair with pricing, and do excellent work. Highly recommend their HVAC services to anyone in the LA area.',
      image: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20satisfied%20male%20homeowner%20in%20contemporary%20grey%20home%20office%20natural%20light%20happy%20customer%20review%20photography%20style&width=400&height=400&seq=testimonial-2&orientation=squarish'
    },
    {
      name: 'Sarah Thompson',
      location: 'Santa Monica, CA',
      rating: 5,
      text: 'Outstanding service! They installed a new heating system in our home and the difference is incredible. Lower energy bills and much more comfortable. The team was clean, efficient, and respectful of our home.',
      image: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20happy%20female%20customer%20in%20bright%20modern%20grey%20living%20room%20natural%20daylight%20satisfied%20homeowner%20testimonial%20photo&width=400&height=400&seq=testimonial-3&orientation=squarish'
    },
    {
      name: 'David Rodriguez',
      location: 'Los Angeles, CA',
      rating: 5,
      text: 'Called Steve\'s Heating for an emergency repair late at night. They answered immediately and had someone at my house within an hour. Professional, knowledgeable, and got our heating working again. True 24/7 service!',
      image: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20satisfied%20male%20customer%20in%20modern%20grey%20home%20interior%20natural%20lighting%20happy%20homeowner%20review%20photography&width=400&height=400&seq=testimonial-4&orientation=squarish'
    },
    {
      name: 'Emily Watson',
      location: 'Santa Monica, CA',
      rating: 5,
      text: 'We\'ve been using Steve\'s Heating for our HVAC maintenance for 3 years now. They\'re reliable, thorough, and always remind us when it\'s time for service. Our system runs perfectly thanks to their preventive care.',
      image: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20female%20homeowner%20in%20contemporary%20grey%20and%20white%20kitchen%20natural%20light%20satisfied%20customer%20testimonial%20style&width=400&height=400&seq=testimonial-5&orientation=squarish'
    },
    {
      name: 'Robert Kim',
      location: 'Los Angeles, CA',
      rating: 5,
      text: 'Excellent HVAC company! They replaced our old AC unit with a new energy-efficient model. The installation was seamless and the team cleaned up everything. Our home is so much cooler now and our bills are lower.',
      image: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20happy%20male%20homeowner%20in%20modern%20grey%20home%20setting%20natural%20daylight%20satisfied%20customer%20review%20photography&width=400&height=400&seq=testimonial-6&orientation=squarish'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our <strong>Customers Say</strong>
          </h3>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. See why Santa Monica residents trust Steve's Heating for their HVAC needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <article key={index} className="bg-gray-50 rounded-lg p-8 shadow-md hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  <img 
                    src={testimonial.image}
                    alt={`${testimonial.name} - Customer Review`}
                    title={`${testimonial.name} Review`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <i key={i} className="ri-star-fill text-yellow-500 text-lg"></i>
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </article>
          ))}
        </div>

        <div className="bg-gray-900 rounded-lg p-12 text-center text-white">
          <h4 className="text-3xl font-bold mb-4">Ready to Experience 5-Star Service?</h4>
          <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
            Join hundreds of satisfied customers in Santa Monica and Los Angeles who trust Steve's Heating for their HVAC needs.
          </p>
          <a 
            href="tel:999-283-5583"
            className="inline-block bg-white text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg whitespace-nowrap cursor-pointer"
          >
            <i className="ri-phone-line mr-2"></i>
            Call 999-283-5583 Now
          </a>
        </div>
      </div>
    </section>
  );
}
