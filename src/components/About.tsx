import React from 'react';
import { Coffee, Monitor, Award, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="w-80 h-80 mx-auto lg:mx-0 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 p-1">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <div className="text-white text-6xl font-bold">S</div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white rounded-lg p-3 shadow-lg">
              <Coffee className="w-8 h-8 text-amber-600" />
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-blue-600">Me</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I'm a passionate digital marketing strategist with over 4 years of experience helping businesses 
              scale through data-driven campaigns. I specialize in creating high-converting ad campaigns 
              that not only drive traffic but actually move the needle on revenue.
            </p>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              My approach combines creative storytelling with analytical precision – because the best campaigns 
              speak to both hearts and spreadsheets.
            </p>

            <div className="bg-gradient-to-r from-amber-50 to-blue-50 rounded-xl p-6 mb-8">
              <p className="text-lg font-medium text-gray-800 flex items-center">
                <Coffee className="w-5 h-5 text-amber-600 mr-2" />
                Coffee + Campaigns = My Daily Routine ☕💻
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {[
                { icon: Monitor, label: 'Digital First' },
                { icon: Award, label: 'Results Driven' },
                { icon: Users, label: 'Client Focused' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <item.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;