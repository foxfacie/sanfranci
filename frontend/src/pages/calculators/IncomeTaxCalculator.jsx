import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { Calculator, Download, RefreshCw } from 'lucide-react';

const IncomeTaxCalculator = () => {
  const [formData, setFormData] = useState({
    salary: '',
    hra: '',
    rentPaid: '',
    section80c: '',
    section80d: '',
    otherDeductions: '',
    taxRegime: 'old'
  });

  const [results, setResults] = useState(null);

  const oldRegimeSlabs = [
    { min: 0, max: 250000, rate: 0 },
    { min: 250000, max: 500000, rate: 5 },
    { min: 500000, max: 1000000, rate: 20 },
    { min: 1000000, max: Infinity, rate: 30 }
  ];

  const newRegimeSlabs = [
    { min: 0, max: 300000, rate: 0 },
    { min: 300000, max: 600000, rate: 5 },
    { min: 600000, max: 900000, rate: 10 },
    { min: 900000, max: 1200000, rate: 15 },
    { min: 1200000, max: 1500000, rate: 20 },
    { min: 1500000, max: Infinity, rate: 30 }
  ];

  const calculateTax = () => {
    const salary = parseFloat(formData.salary) || 0;
    const hra = parseFloat(formData.hra) || 0;
    const rentPaid = parseFloat(formData.rentPaid) || 0;
    const section80c = Math.min(parseFloat(formData.section80c) || 0, 150000);
    const section80d = Math.min(parseFloat(formData.section80d) || 0, 50000);
    const otherDeductions = parseFloat(formData.otherDeductions) || 0;

    // Calculate HRA exemption
    const basicSalary = salary * 0.5; // Assuming 50% is basic
    const hraExemption = formData.taxRegime === 'old' ? Math.min(
      hra,
      basicSalary * 0.5,
      Math.max(0, rentPaid - basicSalary * 0.1)
    ) : 0;

    // Calculate taxable income
    let taxableIncome = salary - hraExemption;
    
    if (formData.taxRegime === 'old') {
      taxableIncome -= (section80c + section80d + otherDeductions);
    }

    // Calculate tax based on regime
    const slabs = formData.taxRegime === 'old' ? oldRegimeSlabs : newRegimeSlabs;
    let tax = 0;
    let remainingIncome = Math.max(0, taxableIncome);

    const taxBreakdown = [];

    for (const slab of slabs) {
      if (remainingIncome <= 0) break;
      
      const slabIncome = Math.min(remainingIncome, slab.max - slab.min);
      const slabTax = slabIncome * (slab.rate / 100);
      
      if (slabTax > 0) {
        taxBreakdown.push({
          range: `₹${slab.min.toLocaleString()} - ${slab.max === Infinity ? 'Above' : '₹' + slab.max.toLocaleString()}`,
          rate: slab.rate,
          taxableAmount: slabIncome,
          tax: slabTax
        });
      }
      
      tax += slabTax;
      remainingIncome -= slabIncome;
    }

    // Add cess
    const cess = tax * 0.04;
    const totalTax = tax + cess;

    setResults({
      grossIncome: salary,
      hraExemption,
      deductions: formData.taxRegime === 'old' ? (section80c + section80d + otherDeductions) : 0,
      taxableIncome,
      incomeTax: tax,
      cess,
      totalTax,
      netIncome: salary - totalTax,
      effectiveRate: salary > 0 ? (totalTax / salary * 100) : 0,
      taxBreakdown
    });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetCalculator = () => {
    setFormData({
      salary: '',
      hra: '',
      rentPaid: '',
      section80c: '',
      section80d: '',
      otherDeductions: '',
      taxRegime: 'old'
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Income Tax Calculator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Calculate your income tax liability based on current tax slabs and available deductions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="h-5 w-5 text-blue-600" />
                <span>Tax Calculation Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-gray-700">Tax Regime</Label>
                <Select value={formData.taxRegime} onValueChange={(value) => handleInputChange('taxRegime', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="old">Old Tax Regime</SelectItem>
                    <SelectItem value="new">New Tax Regime</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">Annual Salary (₹)</Label>
                <Input
                  type="number"
                  placeholder="e.g., 800000"
                  value={formData.salary}
                  onChange={(e) => handleInputChange('salary', e.target.value)}
                  className="mt-1"
                />
              </div>

              {formData.taxRegime === 'old' && (
                <>
                  <div>
                    <Label className="text-sm font-medium text-gray-700">HRA Received (₹)</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 200000"
                      value={formData.hra}
                      onChange={(e) => handleInputChange('hra', e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700">Rent Paid (₹)</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 180000"
                      value={formData.rentPaid}
                      onChange={(e) => handleInputChange('rentPaid', e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700">Section 80C Deductions (₹)</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 150000 (Max)"
                      value={formData.section80c}
                      onChange={(e) => handleInputChange('section80c', e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700">Section 80D - Health Insurance (₹)</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 25000"
                      value={formData.section80d}
                      onChange={(e) => handleInputChange('section80d', e.target.value)}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700">Other Deductions (₹)</Label>
                    <Input
                      type="number"
                      placeholder="e.g., 50000"
                      value={formData.otherDeductions}
                      onChange={(e) => handleInputChange('otherDeductions', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </>
              )}

              <div className="flex space-x-3">
                <Button onClick={calculateTax} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Calculate Tax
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
                <CardTitle className="text-green-600">Tax Calculation Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="text-sm text-gray-600">Gross Income</div>
                      <div className="text-lg font-semibold">₹{results.grossIncome.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Net Income</div>
                      <div className="text-lg font-semibold text-green-600">₹{results.netIncome.toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">HRA Exemption</span>
                      <span className="font-medium">₹{results.hraExemption.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Deductions</span>
                      <span className="font-medium">₹{results.deductions.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Taxable Income</span>
                      <span className="font-medium">₹{results.taxableIncome.toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Income Tax</span>
                        <span className="font-medium">₹{results.incomeTax.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Health & Education Cess (4%)</span>
                        <span className="font-medium">₹{results.cess.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-lg font-semibold text-red-600 border-t pt-2 mt-2">
                        <span>Total Tax</span>
                        <span>₹{results.totalTax.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Effective Tax Rate</div>
                      <div className="text-xl font-bold text-blue-600">{results.effectiveRate.toFixed(2)}%</div>
                    </div>
                  </div>

                  {results.taxBreakdown.length > 0 && (
                    <div className="mt-6">
                      <h3 className="font-semibold text-gray-900 mb-3">Tax Slab Breakdown</h3>
                      <div className="space-y-2">
                        {results.taxBreakdown.map((slab, index) => (
                          <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                            <div>
                              <div className="text-sm font-medium">{slab.range}</div>
                              <div className="text-xs text-gray-600">{slab.rate}% on ₹{slab.taxableAmount.toLocaleString()}</div>
                            </div>
                            <div className="font-medium">₹{slab.tax.toLocaleString()}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Tax Saving Tips */}
        <Card className="mt-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>Tax Saving Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Popular Deductions (Old Regime)</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Section 80C: PPF, ELSS, Tax Saver FD (Max ₹1.5L)</li>
                  <li>• Section 80D: Health Insurance Premium (Max ₹50K)</li>
                  <li>• HRA: House Rent Allowance exemption</li>
                  <li>• Section 24: Home Loan Interest (Max ₹2L)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">New vs Old Regime</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• New Regime: Lower tax rates, no deductions</li>
                  <li>• Old Regime: Higher rates but deductions available</li>
                  <li>• Choose based on your deduction eligibility</li>
                  <li>• Consult tax advisor for complex situations</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default IncomeTaxCalculator;