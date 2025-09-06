import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Calculator, TrendingUp, Home, DollarSign, PieChart, FileText } from 'lucide-react';

const CalculatorsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const calculators = [
    {
      id: 'income-tax',
      title: 'Income Tax Calculator',
      description: 'Calculate your income tax liability based on current tax slabs and deductions',
      category: 'Tax',
      icon: 'Calculator',
      path: '/calculators/income-tax',
      comingSoon: false
    },
    {
      id: 'hra',
      title: 'HRA Calculator',
      description: 'Calculate House Rent Allowance (HRA) exemption under Section 10(13A)',
      category: 'Tax',
      icon: 'FileText',
      path: '/calculators/hra',
      comingSoon: false
    },
    {
      id: 'emi',
      title: 'EMI Calculator',
      description: 'Calculate Equated Monthly Installment required for your home or vehicle loans',
      category: 'Loan',
      icon: 'Home',
      path: '/calculators/emi',
      comingSoon: false
    },
    {
      id: 'gst',
      title: 'GST Calculator',
      description: 'Calculate GST amount for your business transactions and invoicing',
      category: 'Tax',
      icon: 'Calculator',
      path: '/calculators/gst',
      comingSoon: false
    },
    {
      id: 'home-loan',
      title: 'Home Loan Calculator',
      description: 'Calculate EMI and total cost for various home loan amounts and tenures',
      category: 'Loan',
      icon: 'Home',
      path: '/calculators/home-loan',
      comingSoon: false
    },
    {
      id: 'auto-loan',
      title: 'Auto Loan Calculator',
      description: 'Calculate EMI and total cost for vehicle loans with different interest rates',
      category: 'Loan',
      icon: 'Calculator',
      path: '/calculators/auto-loan',
      comingSoon: false
    },
    {
      id: 'nsc',
      title: 'NSC Calculator',
      description: 'Calculate returns on National Savings Certificate investments',
      category: 'Investment',
      icon: 'TrendingUp',
      path: '/calculators/nsc',
      comingSoon: true
    },
    {
      id: 'sip',
      title: 'SIP Calculator',
      description: 'Calculate Systematic Investment Plan returns and maturity amounts',
      category: 'Investment',
      icon: 'PieChart',
      path: '/calculators/sip',
      comingSoon: true
    }
  ];

  const categories = ['All', 'Tax', 'Loan', 'Investment'];

  const getIcon = (iconName) => {
    const icons = { Calculator, TrendingUp, Home, DollarSign, PieChart, FileText };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent className="h-6 w-6" /> : <Calculator className="h-6 w-6" />;
  };

  const filteredCalculators = activeCategory === 'All' 
    ? calculators 
    : calculators.filter(calc => calc.category === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm font-medium mb-6">
            Financial Tools
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Financial Calculators
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Use our comprehensive suite of financial calculators to make informed decisions about 
            taxes, loans, investments, and financial planning.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Calculators Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCalculators.map((calculator, index) => (
              <Card 
                key={calculator.id} 
                className={`group transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg ${
                  calculator.comingSoon ? 'opacity-75' : 'hover:shadow-xl'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      calculator.category === 'Tax' ? 'bg-blue-100' :
                      calculator.category === 'Loan' ? 'bg-green-100' : 'bg-purple-100'
                    }`}>
                      <div className={`${
                        calculator.category === 'Tax' ? 'text-blue-600' :
                        calculator.category === 'Loan' ? 'text-green-600' : 'text-purple-600'
                      }`}>
                        {getIcon(calculator.icon)}
                      </div>
                    </div>
                    <Badge className={`text-xs ${
                      calculator.category === 'Tax' ? 'bg-blue-100 text-blue-800' :
                      calculator.category === 'Loan' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {calculator.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                    {calculator.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {calculator.description}
                  </p>
                  {calculator.comingSoon ? (
                    <Button 
                      disabled 
                      className="w-full bg-gray-300 text-gray-500 cursor-not-allowed"
                    >
                      Coming Soon
                    </Button>
                  ) : (
                    <Button 
                      asChild
                      className={`w-full ${
                        calculator.category === 'Tax' ? 'bg-blue-600 hover:bg-blue-700' :
                        calculator.category === 'Loan' ? 'bg-green-600 hover:bg-green-700' : 'bg-purple-600 hover:bg-purple-700'
                      } text-white transition-all duration-300`}
                    >
                      <Link to={calculator.path}>Use Calculator</Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Use Our Calculators */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Use Our Calculators?</h2>
            <p className="text-xl text-gray-600">
              Accurate, easy-to-use tools designed by financial experts
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: 'Calculator',
                title: 'Accurate Results',
                description: 'Based on latest tax rules and regulations'
              },
              {
                icon: 'TrendingUp',
                title: 'Easy to Use',
                description: 'Simple interface with step-by-step guidance'
              },
              {
                icon: 'PieChart',
                title: 'Instant Calculations',
                description: 'Get results immediately without any delays'
              },
              {
                icon: 'FileText',
                title: 'Expert Validated',
                description: 'Formulas verified by certified professionals'
              }
            ].map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-blue-600">
                    {getIcon(feature.icon)}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Need Professional Help */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Professional Help?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Our calculators are great for estimates, but for complex financial planning, 
            consult our experts
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-lg"
            asChild
          >
            <Link to="/contact">Schedule Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default CalculatorsPage;