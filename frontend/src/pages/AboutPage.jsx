import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Shield, Award, Users, Lightbulb } from 'lucide-react';
import mockData from '../mock';

const AboutPage = () => {
  const getIcon = (iconName) => {
    const icons = { Shield, Award, Users, Lightbulb };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent className="h-8 w-8" /> : null;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm font-medium mb-6">
            About STARCA
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Your Trusted Financial Partners
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Founded in {mockData.company.founded}, STARCA Chartered Accountants has grown from a small practice to 
            one of Delhi's most trusted financial advisory firms, serving clients across diverse 
            industries and sectors.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                STARCA Chartered Accountants was established with a vision to bridge the gap 
                between complex financial regulations and business success. What started as a 
                small chartered accountancy practice has evolved into a comprehensive financial 
                services advisory firm serving businesses across various industries.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Over the years, we have expanded our expertise to include forensic audit, 
                corporate restructuring, international tax, and regulatory compliance. Our team 
                has guided hundreds of businesses through complex financial challenges, 
                regulatory requirements, and growth opportunities.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, STARCA stands as a testament to the power of expertise, integrity, and 
                client-focused service delivery in the financial advisory space.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {mockData.stats.map((stat, index) => (
                <div key={index} className="text-center p-6 bg-blue-50 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Mission & Vision</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To empower businesses with comprehensive financial and legal 
                  advisory services, ensuring compliance while driving sustainable growth through expert guidance and innovative 
                  solutions.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To be the most trusted and preferred financial advisory firm in India, 
                  recognized for our expertise, integrity, and commitment to client 
                  success in an ever-evolving business landscape.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide our work and define our relationships with clients
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.coreValues.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                  <div className="text-blue-600 group-hover:text-white transition-colors duration-300">
                    {getIcon(value.icon)}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">
              Milestones that define our growth and commitment to excellence
            </p>
          </div>
          <div className="space-y-8">
            {mockData.journey.map((milestone, index) => (
              <div key={index} className="flex items-center space-x-8">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {milestone.year}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                  <p className="text-gray-600">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose STARCA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose STARCA?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4 p-6 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">✓</span>
              </div>
              <span className="text-gray-800 font-medium">ICAI & ICSI Registered Professionals</span>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">✓</span>
              </div>
              <span className="text-gray-800 font-medium">Technology-Driven Solutions</span>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">✓</span>
              </div>
              <span className="text-gray-800 font-medium">Multi-disciplinary Expert Team</span>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">✓</span>
              </div>
              <span className="text-gray-800 font-medium">Transparent Fee Structure</span>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">✓</span>
              </div>
              <span className="text-gray-800 font-medium">Proven Track Record of Success</span>
            </div>
            <div className="flex items-center space-x-4 p-6 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">✓</span>
              </div>
              <span className="text-gray-800 font-medium">Personalized Client Service</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;