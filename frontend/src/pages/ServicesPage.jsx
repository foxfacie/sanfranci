import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { 
  Search, FileText, Building, RefreshCw, CheckCircle, Globe, 
  Scale, Calculator, Users, Briefcase, TrendingUp, ArrowRight,
  Shield, FileCheck, Gavel, BookOpen
} from 'lucide-react';
import mockData from '../mock';

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const allServices = [
    {
      id: 1,
      title: "Forensic Audit & Investigations",
      icon: "Search",
      description: "Professional forensic accounting services to detect fraud and ensure financial integrity through comprehensive investigation and analysis.",
      category: "audit",
      features: ["Fraud Detection", "Financial Investigation", "Evidence Collection", "Expert Testimony"]
    },
    {
      id: 2,
      title: "Tax Advisory & Compliance",
      icon: "FileText",
      description: "Complete tax planning and compliance solutions including income tax, corporate tax, and advisory services.",
      category: "tax",
      features: ["Tax Planning", "Return Filing", "Tax Optimization", "Compliance Management"]
    },
    {
      id: 3,
      title: "Company Formation",
      icon: "Building",
      description: "End-to-end company registration and legal entity formation services including private and public companies.",
      category: "corporate",
      features: ["Private Limited", "Public Limited", "LLP Formation", "OPC Registration"]
    },
    {
      id: 4,
      title: "Corporate Restructuring",
      icon: "RefreshCw",
      description: "Mergers, acquisitions, and corporate restructuring advisory services for optimal business structure.",
      category: "corporate",
      features: ["Mergers & Acquisitions", "Demergers", "Amalgamations", "Strategic Advisory"]
    },
    {
      id: 5,
      title: "Audit & Assurance",
      icon: "CheckCircle",
      description: "Statutory audit, internal audit, and assurance services complying with latest auditing standards.",
      category: "audit",
      features: ["Statutory Audit", "Internal Audit", "Management Audit", "Compliance Audit"]
    },
    {
      id: 6,
      title: "International Tax & Transfer Pricing",
      icon: "Globe",
      description: "Cross-border tax optimization and transfer pricing advisory for multinational operations.",
      category: "tax",
      features: ["Transfer Pricing", "BEPS Compliance", "Tax Treaties", "International Structuring"]
    },
    {
      id: 7,
      title: "GST Advisory & Litigation",
      icon: "Scale",
      description: "Complete GST compliance, advisory, and litigation support for businesses of all sizes.",
      category: "tax",
      features: ["GST Registration", "Return Filing", "Refund Claims", "Litigation Support"]
    },
    {
      id: 8,
      title: "Valuation Services",
      icon: "Calculator",
      description: "Business, share, and asset valuation services for various corporate and regulatory purposes.",
      category: "corporate",
      features: ["Business Valuation", "Share Valuation", "Asset Valuation", "Fairness Opinion"]
    },
    {
      id: 9,
      title: "Insolvency & Bankruptcy",
      icon: "Gavel",
      description: "IBC advisory and resolution services for corporate insolvency and debt restructuring matters.",
      category: "corporate",
      features: ["IBC Advisory", "Resolution Planning", "Liquidation Services", "NCLT Matters"]
    },
    {
      id: 10,
      title: "Secretarial Services",
      icon: "FileCheck",
      description: "Complete company secretarial services ensuring regulatory compliance and corporate governance.",
      category: "corporate",
      features: ["Board Meetings", "AGM/EGM", "Compliance Calendar", "MCA Filings"]
    },
    {
      id: 11,
      title: "FEMA & RBI Compliance",
      icon: "Shield",
      description: "Foreign exchange management and RBI compliance for cross-border transactions and investments.",
      category: "regulatory",
      features: ["FEMA Advisory", "RBI Approvals", "ODI/FDI", "LRS Compliance"]
    },
    {
      id: 12,
      title: "Financial Advisory",
      icon: "TrendingUp",
      description: "Strategic financial advisory services for business growth, funding, and investment decisions.",
      category: "advisory",
      features: ["Financial Planning", "Investment Advisory", "Funding Support", "Strategic Planning"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services', count: allServices.length },
    { id: 'audit', name: 'Audit & Investigation', count: allServices.filter(s => s.category === 'audit').length },
    { id: 'tax', name: 'Tax Services', count: allServices.filter(s => s.category === 'tax').length },
    { id: 'corporate', name: 'Corporate Services', count: allServices.filter(s => s.category === 'corporate').length },
    { id: 'regulatory', name: 'Regulatory', count: allServices.filter(s => s.category === 'regulatory').length },
    { id: 'advisory', name: 'Advisory Services', count: allServices.filter(s => s.category === 'advisory').length }
  ];

  const getIcon = (iconName) => {
    const icons = {
      Search, FileText, Building, RefreshCw, CheckCircle, Globe,
      Scale, Calculator, Users, Briefcase, TrendingUp, Gavel, FileCheck, Shield
    };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent className="h-6 w-6" /> : null;
  };

  const filteredServices = activeCategory === 'all' 
    ? allServices 
    : allServices.filter(service => service.category === activeCategory);

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${mockData.company.whatsapp.replace(/[^0-9]/g, '')}`, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm font-medium mb-6">
            Our Services
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Financial & Legal Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From audit and taxation to corporate restructuring and compliance, we provide 
            end-to-end solutions for all your business needs with expertise and integrity.
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-16 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <Card 
                key={service.id} 
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-white"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                      <div className="text-blue-600 group-hover:text-white transition-colors duration-300">
                        {getIcon(service.icon)}
                      </div>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800 text-xs">
                      {categories.find(c => c.id === service.category)?.name}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    onClick={handleWhatsApp}
                    variant="ghost" 
                    className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium group-hover:translate-x-2 transition-transform duration-300 w-full justify-start"
                  >
                    Get Quote <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Service Process</h2>
            <p className="text-xl text-gray-600">
              A structured approach to deliver exceptional results
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Consultation', desc: 'Initial discussion to understand your requirements and challenges' },
              { step: '02', title: 'Analysis', desc: 'Comprehensive analysis of your current situation and needs' },
              { step: '03', title: 'Strategy', desc: 'Development of customized solutions and implementation roadmap' },
              { step: '04', title: 'Execution', desc: 'Professional delivery with regular updates and quality assurance' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Work with Us?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Get professional financial and legal advisory to meet your business and compliance needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleWhatsApp}
              size="lg" 
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-lg"
            >
              Schedule Consultation
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              asChild
              className="px-8 py-4 text-lg rounded-lg border-2 border-white text-white hover:bg-white hover:text-blue-600"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;