import React from 'react';
import { ExternalLink, TrendingUp, Users, DollarSign } from 'lucide-react';

const Work = () => {
  const projects = [
    {
      title: 'Indolady.in',
      category: 'E-commerce Fashion',
      description: 'Complete digital marketing overhaul for a premium women\'s fashion brand, focusing on Meta Ads and Google Shopping campaigns.',
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      stats: [
        { icon: TrendingUp, label: 'ROAS', value: '4.2x' },
        { icon: Users, label: 'Traffic Increase', value: '+180%' },
        { icon: DollarSign, label: 'Revenue Growth', value: '+250%' }
      ],
      technologies: ['Meta Ads', 'Google Ads', 'Email Marketing', 'SEO']
    },
    {
      title: 'Planteria',
      category: 'Plant & Garden Store',
      description: 'Launched comprehensive digital presence for an online plant store with focus on local SEO and social media marketing.',
      image: 'https://planteria.in/wp-content/uploads/2023/05/planteria-logo.png',
      stats: [
        { icon: TrendingUp, label: 'Conversion Rate', value: '+300%' },
        { icon: Users, label: 'New Customers', value: '1,200+' },
        { icon: DollarSign, label: 'Monthly Revenue', value: '$15K' }
      ],
      technologies: ['Local SEO', 'Social Media', 'Content Marketing', 'PPC']
    }
  ];

  return (
    <section id="work" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Featured <span className="text-blue-600">Work</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real campaigns, real results. Here's how I've helped businesses achieve their digital marketing goals.
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="relative group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-80 object-cover rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <button className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110">
                    <ExternalLink className="w-5 h-5 text-gray-700" />
                  </button>
                </div>
              </div>

              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
                  {project.category}
                </div>
                
                <h3 className="text-3xl font-bold text-gray-900 mb-4">{project.title}</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">{project.description}</p>

                <div className="grid grid-cols-3 gap-6 mb-8">
                  {project.stats.map((stat, statIndex) => (
                    <div key={statIndex} className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <stat.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;