import React from 'react';
import { Facebook, Search, TrendingUp, Mail } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Facebook,
      title: 'Meta Ads Strategy',
      description: 'Comprehensive Facebook & Instagram ad campaigns that drive qualified leads and boost brand awareness.',
      features: ['Audience Research', 'Creative Development', 'A/B Testing', 'Performance Optimization']
    },
    {
      icon: Search,
      title: 'Google Ads',
      description: 'Search and display campaigns optimized for maximum ROI and conversion rates across Google network.',
      features: ['Keyword Research', 'Ad Copy Writing', 'Landing Page Optimization', 'Bid Management']
    },
    {
      icon: TrendingUp,
      title: 'SEO Optimization',
      description: 'Data-driven SEO strategies that improve organic rankings and drive sustainable long-term growth.',
      features: ['Technical SEO', 'Content Strategy', 'Link Building', 'Local SEO']
    },
    {
      icon: Mail,
      title: 'Social Media Management',
      description: 'Strategic social media campaigns that build brand awareness and engage your target audience across platforms.',
      features: ['Content Creation', 'Community Management', 'Influencer Outreach', 'Social Analytics']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            My <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I offer comprehensive digital marketing solutions that drive measurable results for your business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;