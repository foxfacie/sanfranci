import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { Slider } from '../../components/ui/slider';
import { Calculator, RefreshCw, PieChart } from 'lucide-react';

const EMICalculator = () => {
  const [formData, setFormData] = useState({
    loanAmount: '1000000',
    interestRate: '8.5',
    loanTenure: '20'
  });

  const [results, setResults] = useState(null);

  const calculateEMI = () => {
    const principal = parseFloat(formData.loanAmount) || 0;
    const rate = (parseFloat(formData.interestRate) || 0) / 12 / 100;
    const tenure = (parseFloat(formData.loanTenure) || 0) * 12;

    if (principal <= 0 || rate <= 0 || tenure <= 0) {
      setResults(null);
      return;
    }

    // EMI Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
    const emi = (principal * rate * Math.pow(1 + rate, tenure)) / (Math.pow(1 + rate, tenure) - 1);
    const totalAmount = emi * tenure;
    const totalInterest = totalAmount - principal;

    // Create amortization schedule (first 12 months)
    const schedule = [];
    let balance = principal;
    
    for (let i = 1; i <= Math.min(12, tenure); i++) {
      const interestPayment = balance * rate;
      const principalPayment = emi - interestPayment;
      balance -= principalPayment;
      
      schedule.push({
        month: i,
        emi: emi,
        principal: principalPayment,
        interest: interestPayment,
        balance: Math.max(0, balance)
      });
    }

    setResults({
      emi,
      totalAmount,
      totalInterest,
      principalAmount: principal,
      interestPercentage: (totalInterest / totalAmount) * 100,
      principalPercentage: (principal / totalAmount) * 100,
      schedule
    });
  };

  useEffect(() => {
    calculateEMI();
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetCalculator = () => {
    setFormData({
      loanAmount: '1000000',
      interestRate: '8.5',
      loanTenure: '20'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <Badge className="bg-green-100 text-green-800 px-4 py-2 text-sm font-medium mb-4">
            Loan Calculator
          </Badge>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">EMI Calculator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Calculate Equated Monthly Installment (EMI) for your home, car, or personal loans
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="h-5 w-5 text-green-600" />
                <span>Loan Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <Label className="text-sm font-medium text-gray-700">Loan Amount</Label>
                  <span className="text-lg font-semibold text-green-600">
                    ₹{parseInt(formData.loanAmount).toLocaleString()}
                  </span>
                </div>
                <Slider
                  value={[parseInt(formData.loanAmount)]}
                  onValueChange={(value) => handleInputChange('loanAmount', value[0].toString())}
                  min={100000}
                  max={10000000}
                  step={50000}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>₹1L</span>
                  <span>₹1Cr</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <Label className="text-sm font-medium text-gray-700">Interest Rate (% per annum)</Label>
                  <span className="text-lg font-semibold text-green-600">
                    {parseFloat(formData.interestRate).toFixed(1)}%
                  </span>
                </div>
                <Slider
                  value={[parseFloat(formData.interestRate)]}
                  onValueChange={(value) => handleInputChange('interestRate', value[0].toString())}
                  min={1}
                  max={20}
                  step={0.1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1%</span>
                  <span>20%</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <Label className="text-sm font-medium text-gray-700">Loan Tenure</Label>
                  <span className="text-lg font-semibold text-green-600">
                    {formData.loanTenure} years
                  </span>
                </div>
                <Slider
                  value={[parseInt(formData.loanTenure)]}
                  onValueChange={(value) => handleInputChange('loanTenure', value[0].toString())}
                  min={1}
                  max={30}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1 year</span>
                  <span>30 years</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label className="text-xs text-gray-600">Loan Amount</Label>
                  <Input
                    type="number"
                    value={formData.loanAmount}
                    onChange={(e) => handleInputChange('loanAmount', e.target.value)}
                    className="mt-1 text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs text-gray-600">Interest Rate (%)</Label>
                  <Input
                    type="number"
                    step="0.1"
                    value={formData.interestRate}
                    onChange={(e) => handleInputChange('interestRate', e.target.value)}
                    className="mt-1 text-sm"
                  />
                </div>
                <div>
                  <Label className="text-xs text-gray-600">Tenure (Years)</Label>
                  <Input
                    type="number"
                    value={formData.loanTenure}
                    onChange={(e) => handleInputChange('loanTenure', e.target.value)}
                    className="mt-1 text-sm"
                  />
                </div>
              </div>

              <Button onClick={resetCalculator} variant="outline" className="w-full">
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset Calculator
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          {results && (
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-green-600 flex items-center space-x-2">
                  <PieChart className="h-5 w-5" />
                  <span>EMI Calculation Results</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Key Results */}
                  <div className="grid grid-cols-1 gap-4">
                    <div className="text-center p-6 bg-green-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Monthly EMI</div>
                      <div className="text-3xl font-bold text-green-600">
                        ₹{results.emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Total Interest</div>
                        <div className="text-xl font-semibold text-blue-600">
                          ₹{results.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-sm text-gray-600 mb-1">Total Amount</div>
                        <div className="text-xl font-semibold text-orange-600">
                          ₹{results.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Breakdown */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-gray-900">Payment Breakdown</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Principal Amount</span>
                        <span className="font-medium">₹{results.principalAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Interest</span>
                        <span className="font-medium">₹{results.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                      </div>
                      <div className="flex justify-between items-center font-semibold border-t pt-2">
                        <span>Total Payable</span>
                        <span>₹{results.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                      </div>
                    </div>
                  </div>

                  {/* Visual Breakdown */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-gray-900">Interest vs Principal</h3>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Principal ({results.principalPercentage.toFixed(1)}%)</span>
                          <span>₹{results.principalAmount.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${results.principalPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Interest ({results.interestPercentage.toFixed(1)}%)</span>
                          <span>₹{results.totalInterest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-red-500 h-2 rounded-full" 
                            style={{ width: `${results.interestPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Amortization Schedule */}
        {results && results.schedule.length > 0 && (
          <Card className="mt-8 border-0 shadow-lg">
            <CardHeader>
              <CardTitle>Payment Schedule (First 12 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Month</th>
                      <th className="text-right p-2">EMI</th>
                      <th className="text-right p-2">Principal</th>
                      <th className="text-right p-2">Interest</th>
                      <th className="text-right p-2">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.schedule.map((payment) => (
                      <tr key={payment.month} className="border-b">
                        <td className="p-2">{payment.month}</td>
                        <td className="text-right p-2">₹{payment.emi.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                        <td className="text-right p-2">₹{payment.principal.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                        <td className="text-right p-2">₹{payment.interest.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                        <td className="text-right p-2">₹{payment.balance.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tips */}
        <Card className="mt-8 border-0 shadow-lg">
          <CardHeader>
            <CardTitle>EMI Tips & Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Loan Tips</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Keep EMI under 40% of monthly income</li>
                  <li>• Compare interest rates from multiple lenders</li>
                  <li>• Consider prepayment to reduce interest burden</li>
                  <li>• Choose tenure based on your financial goals</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Interest Rate Factors</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Credit score affects interest rates significantly</li>
                  <li>• Home loans have lower rates than personal loans</li>
                  <li>• Fixed vs floating rate considerations</li>
                  <li>• Processing fees and other charges apply</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EMICalculator;