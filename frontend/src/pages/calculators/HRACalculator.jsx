import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { Calculator, RefreshCw, Home } from 'lucide-react';

const HRACalculator = () => {
  const [formData, setFormData] = useState({
    basicSalary: '',
    hraReceived: '',
    rentPaid: '',
    city: 'metro'
  });

  const [results, setResults] = useState(null);

  const calculateHRA = () => {
    const basic = parseFloat(formData.basicSalary) || 0;
    const hra = parseFloat(formData.hraReceived) || 0;
    const rent = parseFloat(formData.rentPaid) || 0;
    
    if (basic <= 0) {
      setResults(null);
      return;
    }

    // HRA exemption calculation
    const basicPercentage = formData.city === 'metro' ? 0.5 : 0.4; // 50% for metro, 40% for non-metro
    const basicThreshold = basic * 0.1; // 10% of basic salary

    const exemptionOptions = [
      hra, // Actual HRA received
      basic * basicPercentage, // 50% or 40% of basic salary
      Math.max(0, rent - basicThreshold) // Rent paid minus 10% of basic salary
    ];

    const hraExemption = Math.min(...exemptionOptions);
    const taxableHRA = hra - hraExemption;
    const annualExemption = hraExemption * 12;
    const annualTaxableHRA = taxableHRA * 12;

    setResults({
      basicSalary: basic,
      hraReceived: hra,
      rentPaid: rent,
      hraExemption,
      taxableHRA,
      annualExemption,
      annualTaxableHRA,
      exemptionBreakdown: {
        actualHRA: hra,
        basicPercentage: basic * basicPercentage,
        rentMinusBasic: Math.max(0, rent - basicThreshold),
        selectedExemption: hraExemption,
        basicThreshold
      },
      savingsPerMonth: hraExemption,
      savingsPerYear: annualExemption
    });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetCalculator = () => {
    setFormData({
      basicSalary: '',
      hraReceived: '',
      rentPaid: '',
      city: 'metro'
    });
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm font-medium mb-4">
            Tax Calculator
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">HRA Calculator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Calculate House Rent Allowance (HRA) exemption under Section 10(13A) of Income Tax Act
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Home className="h-5 w-5 text-blue-600" />
                <span>HRA Calculation Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Monthly Basic Salary (₹)</Label>
                <Input
                  type="number"
                  placeholder="e.g., 50000"
                  value={formData.basicSalary}
                  onChange={(e) => handleInputChange('basicSalary', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">Enter your basic salary (excluding allowances)</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Monthly HRA Received (₹)</Label>
                <Input
                  type="number"
                  placeholder="e.g., 25000"
                  value={formData.hraReceived}
                  onChange={(e) => handleInputChange('hraReceived', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">HRA component in your salary</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Monthly Rent Paid (₹)</Label>
                <Input
                  type="number"
                  placeholder="e.g., 20000"
                  value={formData.rentPaid}
                  onChange={(e) => handleInputChange('rentPaid', e.target.value)}
                  className="mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">Actual rent you pay for accommodation</p>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">City Type</Label>
                <Select value={formData.city} onValueChange={(value) => handleInputChange('city', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="metro">Metro City (Mumbai, Delhi, Chennai, Kolkata)</SelectItem>
                    <SelectItem value="non-metro">Non-Metro City</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500 mt-1">Metro cities have higher exemption limits</p>
              </div>

              <div className="flex space-x-3">
                <Button onClick={calculateHRA} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Calculate HRA Exemption
                </Button>
                <Button onClick={resetCalculator} variant="outline" className="flex items-center space-x-2">
                  <RefreshCw className="h-4 w-4" />
                  <span>Reset</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          {results && (
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-green-600">HRA Exemption Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Key Results */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Monthly HRA Exemption</div>
                      <div className="text-2xl font-bold text-green-600">
                        ₹{results.hraExemption.toLocaleString()}
                      </div>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Annual Tax Savings</div>
                      <div className="text-2xl font-bold text-blue-600">
                        ₹{results.annualExemption.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  {/* Calculation Breakdown */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900">Calculation Breakdown</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                      <div className="text-sm text-gray-600 mb-2">HRA exemption is the minimum of:</div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-2 bg-white rounded">
                          <span className="text-sm">1. Actual HRA received</span>
                          <span className="font-medium">₹{results.exemptionBreakdown.actualHRA.toLocaleString()}</span>
                        </div>
                        
                        <div className="flex justify-between items-center p-2 bg-white rounded">
                          <span className="text-sm">
                            2. {formData.city === 'metro' ? '50%' : '40%'} of Basic Salary
                          </span>
                          <span className="font-medium">₹{results.exemptionBreakdown.basicPercentage.toLocaleString()}</span>
                        </div>
                        
                        <div className="flex justify-between items-center p-2 bg-white rounded">
                          <span className="text-sm">3. Rent - 10% of Basic</span>
                          <span className="font-medium">₹{results.exemptionBreakdown.rentMinusBasic.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-green-100 rounded font-semibold">
                          <span className="text-sm">Selected Exemption (Minimum)</span>
                          <span className="text-green-600">₹{results.exemptionBreakdown.selectedExemption.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Monthly & Annual Summary */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-gray-900">Summary</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly HRA Received</span>
                        <span className="font-medium">₹{results.hraReceived.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly HRA Exemption</span>
                        <span className="font-medium text-green-600">₹{results.hraExemption.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Monthly Taxable HRA</span>
                        <span className="font-medium text-red-600">₹{results.taxableHRA.toLocaleString()}</span>
                      </div>
                      <div className="border-t pt-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Annual HRA Exemption</span>
                          <span className="font-medium text-green-600">₹{results.annualExemption.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Annual Taxable HRA</span>
                          <span className="font-medium text-red-600">₹{results.annualTaxableHRA.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tax Savings Estimate */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">Estimated Tax Savings</h3>
                    <div className="text-sm text-blue-700">
                      <p>At 30% tax rate: ₹{(results.annualExemption * 0.3).toLocaleString()} per year</p>
                      <p>At 20% tax rate: ₹{(results.annualExemption * 0.2).toLocaleString()} per year</p>
                      <p>At 5% tax rate: ₹{(results.annualExemption * 0.05).toLocaleString()} per year</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* HRA Guidelines */}
        <Card className="mt-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>HRA Exemption Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Eligibility Conditions</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Must be paying rent for accommodation</li>
                  <li>• HRA must be part of salary structure</li>
                  <li>• Cannot claim if living in own house</li>
                  <li>• Rent receipts required for amounts > ₹1L annually</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Important Notes</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Metro cities: Delhi, Mumbai, Chennai, Kolkata</li>
                  <li>• Basic salary includes DA if forms part of retirement benefits</li>
                  <li>• Keep rent agreement and receipts as proof</li>
                  <li>• PAN of landlord needed for rent > ₹1L annually</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HRACalculator;