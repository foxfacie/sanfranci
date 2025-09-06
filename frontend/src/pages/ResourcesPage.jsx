import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { 
  FileText, Download, ExternalLink, Search, Calendar, 
  BookOpen, Scale, Building, Calculator, Users
} from 'lucide-react';

const ResourcesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const resources = [
    {
      id: 1,
      title: "Income Tax Act, 1961",
      category: "Legal Acts & Statutes",
      type: "PDF",
      description: "Complete Income Tax Act with latest amendments",
      icon: "Scale",
      link: "#",
      size: "2.5 MB"
    },
    {
      id: 2,
      title: "Companies Act, 2013",
      category: "Legal Acts & Statutes",
      type: "PDF",
      description: "Companies Act 2013 with rules and amendments",
      icon: "Building",
      link: "#",
      size: "3.2 MB"
    },
    {
      id: 3,
      title: "GST Act & Rules",
      category: "Legal Acts & Statutes",
      type: "PDF",
      description: "Central GST Act with SGST and IGST provisions",
      icon: "FileText",
      link: "#",
      size: "4.1 MB"
    },
    {
      id: 4,
      title: "Form INC-1 - Company Name Reservation",
      category: "Forms & Returns",
      type: "PDF",
      description: "Application for reservation of name by a company",
      icon: "FileText",
      link: "#",
      size: "245 KB"
    },
    {
      id: 5,
      title: "Form INC-7 - Company Incorporation",
      category: "Forms & Returns",
      type: "PDF",
      description: "Application for incorporation of company",
      icon: "FileText",
      link: "#",
      size: "512 KB"
    },
    {
      id: 6,
      title: "Form GST REG-01",
      category: "Forms & Returns",
      type: "PDF",
      description: "Application for registration under GST",
      icon: "FileText",
      link: "#",
      size: "324 KB"
    },
    {
      id: 7,
      title: "ITR-1 (SAHAJ)",
      category: "Forms & Returns",
      type: "Excel",
      description: "Income Tax Return for individuals",
      icon: "Calculator",
      link: "#",
      size: "1.2 MB"
    },
    {
      id: 8,
      title: "ITR-3 - Business Income",
      category: "Forms & Returns",
      type: "Excel",
      description: "Income Tax Return for business income",
      icon: "Calculator",
      link: "#",
      size: "1.8 MB"
    }
  ];

  const governmentPortals = [
    {
      name: "MCA Portal",
      description: "Ministry of Corporate Affairs - Company registrations and filings",
      url: "https://www.mca.gov.in",
      icon: "Building"
    },
    {
      name: "Income Tax Department",
      description: "E-filing of income tax returns and tax payments",
      url: "https://www.incometax.gov.in",
      icon: "Calculator"
    },
    {
      name: "GST Portal",
      description: "GST registration, returns filing and payments",
      url: "https://www.gst.gov.in",
      icon: "FileText"
    },
    {
      name: "SEBI",
      description: "Securities and Exchange Board of India",
      url: "https://www.sebi.gov.in",
      icon: "Scale"
    },
    {
      name: "RBI",
      description: "Reserve Bank of India - FEMA and banking regulations",
      url: "https://www.rbi.org.in",
      icon: "Scale"
    },
    {
      name: "IBBI",
      description: "Insolvency and Bankruptcy Board of India",
      url: "https://www.ibbi.gov.in",
      icon: "Scale"
    }
  ];

  const complianceCalendar = [
    { date: "7th", task: "TDS Return Filing (Q3)", type: "TDS" },
    { date: "10th", task: "GST GSTR-1 Filing", type: "GST" },
    { date: "15th", task: "Advance Tax Payment (Q4)", type: "Income Tax" },
    { date: "20th", task: "GST GSTR-3B Filing", type: "GST" },
    { date: "30th", task: "ROC Annual Filing", type: "Corporate" },
    { date: "31st", task: "ITR Filing (AY 2024-25)", type: "Income Tax" }
  ];

  const categories = ['All', 'Legal Acts & Statutes', 'Forms & Returns', 'Government Portals'];

  const getIcon = (iconName) => {
    const icons = { FileText, Scale, Building, Calculator, Users, BookOpen };
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent className="h-6 w-6" /> : <FileText className="h-6 w-6" />;
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || resource.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm font-medium mb-6">
            Resources
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Business Resources & Tools
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access essential forms, legal documents, compliance calendars, and government 
            portals to streamline your business operations
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Forms & Documents */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Forms & Returns</h2>
            <p className="text-gray-600">Download essential forms and return formats</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource, index) => (
              <Card 
                key={resource.id} 
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 shadow-lg"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                      <div className="text-blue-600 group-hover:text-white transition-colors duration-300">
                        {getIcon(resource.icon)}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                        {resource.title}
                      </h3>
                      <Badge variant="outline" className="mb-2 text-xs">
                        {resource.category}
                      </Badge>
                      <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                        {resource.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span>{resource.type}</span>
                          <span>•</span>
                          <span>{resource.size}</span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          className="text-blue-600 hover:text-blue-700 p-0 h-auto"
                        >
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Government Portals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Government Portals</h2>
            <p className="text-gray-600">Quick access to important government websites and online services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {governmentPortals.map((portal, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 shadow-lg"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-600 transition-colors duration-300">
                      <div className="text-green-600 group-hover:text-white transition-colors duration-300">
                        {getIcon(portal.icon)}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600 transition-colors">
                        {portal.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {portal.description}
                  </p>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(portal.url, '_blank')}
                    className="w-full flex items-center justify-center space-x-2 group-hover:bg-green-50 group-hover:border-green-600 group-hover:text-green-600"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Visit Portal</span>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Calendar */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Compliance Calendar</h2>
            <p className="text-gray-600">Stay updated with compliance requirements and due dates</p>
          </div>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                <span>Upcoming Compliance Requirements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {complianceCalendar.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold">
                      {item.date}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{item.task}</h3>
                      <Badge 
                        className={`mt-1 ${
                          item.type === 'GST' ? 'bg-green-100 text-green-800' :
                          item.type === 'Income Tax' ? 'bg-blue-100 text-blue-800' :
                          item.type === 'TDS' ? 'bg-purple-100 text-purple-800' :
                          'bg-orange-100 text-orange-800'
                        }`}
                      >
                        {item.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Why Use Our Resources */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Use Our Resources?</h2>
            <p className="text-xl text-gray-600">
              Curated and updated resources to keep your business compliant and efficient
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: 'BookOpen',
                title: 'Always Updated',
                description: 'Latest forms and regulations with recent amendments'
              },
              {
                icon: 'Users',
                title: 'Expert Curated',
                description: 'Resources selected and verified by our CA experts'
              },
              {
                icon: 'FileText',
                title: 'Easy Access',
                description: 'Download forms and documents instantly'
              },
              {
                icon: 'Calendar',
                title: 'Compliance Ready',
                description: 'Stay ahead with our compliance calendar'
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

      {/* Need Help CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help with Compliance?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Our experts can guide you through complex compliance requirements and ensure 
            your business stays on track
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg rounded-lg"
          >
            Schedule Consultation
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;