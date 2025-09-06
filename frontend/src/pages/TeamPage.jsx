import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Mail, Linkedin, Award, GraduationCap } from 'lucide-react';
import mockData from '../mock';

const TeamPage = () => {
  const teamMembers = [
    {
      id: 1,
      name: "CA Rajesh Kumar",
      position: "Managing Partner",
      qualifications: "FCA, DISA (ICAI)",
      experience: "18+ years",
      specialization: "Corporate Restructuring, M&A Advisory",
      description: "Expert in corporate finance and strategic advisory with extensive experience in merger & acquisitions, corporate restructuring, and regulatory compliance.",
      email: "rajesh.kumar@starca.com",
      image: null
    },
    {
      id: 2,
      name: "CA Priya Sharma",
      position: "Partner - Tax & Compliance",
      qualifications: "FCA, DISA",
      experience: "15+ years",
      specialization: "International Tax, Transfer Pricing",
      description: "Specialist in international taxation, transfer pricing, and cross-border transactions with expertise in BEPS compliance and tax optimization strategies.",
      email: "priya.sharma@starca.com",
      image: null
    },
    {
      id: 3,
      name: "CS Amit Patel",
      position: "Partner - Corporate Law",
      qualifications: "FCS, LLB",
      experience: "12+ years",
      specialization: "Corporate Law, SEBI Compliance",
      description: "Corporate law expert specializing in securities law, SEBI compliance, corporate governance, and regulatory matters for listed and unlisted companies.",
      email: "amit.patel@starca.com",
      image: null
    },
    {
      id: 4,
      name: "CA Neha Gupta",
      position: "Senior Manager - Audit",
      qualifications: "ACA, DISA",
      experience: "10+ years",
      specialization: "Forensic Audit, Internal Audit",
      description: "Forensic accounting specialist with expertise in fraud investigation, internal audit, risk assessment, and compliance audit across various industries.",
      email: "neha.gupta@starca.com",
      image: null
    },
    {
      id: 5,
      name: "CA Vikash Singh",
      position: "Manager - GST & Indirect Tax",
      qualifications: "ACA",
      experience: "8+ years",
      specialization: "GST, Customs, Excise",
      description: "Indirect tax expert with comprehensive knowledge of GST, customs, and excise laws, providing end-to-end compliance and advisory services.",
      email: "vikash.singh@starca.com",
      image: null
    },
    {
      id: 6,
      name: "CA Ritu Agarwal",
      position: "Manager - Valuation Services",
      qualifications: "ACA, Registered Valuer",
      experience: "7+ years",
      specialization: "Business Valuation, Asset Valuation",
      description: "Certified valuer specializing in business valuation, share valuation, and asset valuation for various corporate and regulatory purposes.",
      email: "ritu.agarwal@starca.com",
      image: null
    }
  ];

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${mockData.company.whatsapp.replace(/[^0-9]/g, '')}`, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm font-medium mb-6">
            Our Team
          </Badge>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Meet Our Expert Team
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our team of qualified chartered accountants, company secretaries, and legal experts 
            bring decades of combined experience to serve your business needs.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card 
                key={member.id} 
                className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8 text-center">
                  {/* Profile Image Placeholder */}
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:from-blue-200 group-hover:to-blue-300 transition-all duration-300">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">
                        {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {member.name}
                  </h3>
                  
                  <p className="text-blue-600 font-medium mb-2">{member.position}</p>
                  
                  <div className="flex justify-center space-x-2 mb-4">
                    <Badge variant="outline" className="text-xs">
                      {member.qualifications}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {member.experience}
                    </Badge>
                  </div>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 mb-1">Specialization</div>
                    <div className="text-sm text-blue-600">{member.specialization}</div>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {member.description}
                  </p>
                  
                  <div className="flex justify-center space-x-3">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => window.open(`mailto:${member.email}`, '_self')}
                      className="flex items-center space-x-1"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email</span>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="flex items-center space-x-1"
                    >
                      <Linkedin className="h-4 w-4" />
                      <span>LinkedIn</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team Strength</h2>
            <p className="text-xl text-gray-600">
              Qualified professionals with diverse expertise and proven track record
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Qualified CAs</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-8 w-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-green-600 mb-2">5+</div>
              <div className="text-gray-600">Company Secretaries</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">200+</div>
              <div className="text-gray-600">Years Combined Experience</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-orange-600" />
              </div>
              <div className="text-3xl font-bold text-orange-600 mb-2">500+</div>
              <div className="text-gray-600">Clients Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Affiliations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Certifications & Affiliations</h2>
            <p className="text-xl text-gray-600">
              Our team holds prestigious certifications and memberships
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-8 border-0 shadow-lg">
              <CardContent className="p-0">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-2xl font-bold text-blue-600">ICAI</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Institute of Chartered Accountants of India
                </h3>
                <p className="text-gray-600 text-sm">
                  All our CAs are members of ICAI with valid certificates of practice
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8 border-0 shadow-lg">
              <CardContent className="p-0">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-2xl font-bold text-green-600">ICSI</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Institute of Company Secretaries of India
                </h3>
                <p className="text-gray-600 text-sm">
                  Our company secretaries are qualified members of ICSI
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-8 border-0 shadow-lg">
              <CardContent className="p-0">
                <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-2xl font-bold text-purple-600">IBBI</div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Insolvency and Bankruptcy Board of India
                </h3>
                <p className="text-gray-600 text-sm">
                  Registered insolvency professionals for IBC matters
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Work with Our Expert Team</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Get professional advice and solutions from our qualified team of experts
          </p>
          <Button 
            onClick={handleWhatsApp}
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

export default TeamPage;