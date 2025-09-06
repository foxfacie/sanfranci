import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Calculator, RefreshCw, Receipt, Plus, Minus } from 'lucide-react';

const GSTCalculator = () => {
  const [mode, setMode] = useState('exclusive'); // exclusive or inclusive
  const [formData, setFormData] = useState({
    amount: '',
    gstRate: '18'
  });

  const [results, setResults] = useState(null);

  const gstRates = [
    { value: '0', label: '0% - Exempt' },
    { value: '0.25', label: '0.25% - Rough Precious Stones' },
    { value: '3', label: '3% - Gold' },
    { value: '5', label: '5% - Essential Items' },
    { value: '12', label: '12% - Standard Items' },
    { value: '18', label: '18% - Standard Items' },
    { value: '28', label: '28% - Luxury Items' }
  ];

  const calculateGST = () => {
    const amount = parseFloat(formData.amount) || 0;
    const rate = parseFloat(formData.gstRate) || 0;

    if (amount <= 0) {
      setResults(null);
      return;
    }

    let baseAmount, gstAmount, totalAmount;
    let cgst, sgst, igst;

    if (mode === 'exclusive') {
      // Amount is without GST
      baseAmount = amount;
      gstAmount = (amount * rate) / 100;
      totalAmount = amount + gstAmount;
    } else {
      // Amount is with GST
      totalAmount = amount;
      baseAmount = amount / (1 + rate / 100);
      gstAmount = amount - baseAmount;
    }

    // For transactions within state: CGST + SGST
    // For interstate transactions: IGST
    cgst = gstAmount / 2;
    sgst = gstAmount / 2;
    igst = gstAmount;

    setResults({
      baseAmount,
      gstAmount,
      totalAmount,
      gstRate: rate,
      cgst,
      sgst,
      igst,
      effectiveRate: rate
    });
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetCalculator = () => {
    setFormData({
      amount: '',
      gstRate: '18'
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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">GST Calculator</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Calculate GST amount for your business transactions and invoicing with different tax rates
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Receipt className="h-5 w-5 text-blue-600" />
                <span>GST Calculation</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Calculation Mode Tabs */}
              <Tabs value={mode} onValueChange={setMode} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="exclusive" className="flex items-center space-x-2">
                    <Plus className="h-4 w-4" />
                    <span>Add GST</span>
                  </TabsTrigger>
                  <TabsTrigger value="inclusive" className="flex items-center space-x-2">
                    <Minus className="h-4 w-4" />
                    <span>Remove GST</span>
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="exclusive" className="mt-4">
                  <div className="text-sm text-gray-600 p-3 bg-blue-50 rounded-lg">
                    <strong>Add GST Mode:</strong> Enter amount excluding GST to calculate total amount with GST
                  </div>
                </TabsContent>
                
                <TabsContent value="inclusive" className="mt-4">
                  <div className="text-sm text-gray-600 p-3 bg-orange-50 rounded-lg">
                    <strong>Remove GST Mode:</strong> Enter total amount including GST to calculate base amount and GST separately
                  </div>
                </TabsContent>
              </Tabs>

              <div>
                <Label className="text-sm font-medium text-gray-700">
                  Amount {mode === 'exclusive' ? '(Excluding GST)' : '(Including GST)'} (₹)
                </Label>
                <Input
                  type="number"
                  placeholder="e.g., 1000"
                  value={formData.amount}
                  onChange={(e) => handleInputChange('amount', e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">GST Rate</Label>
                <Select value={formData.gstRate} onValueChange={(value) => handleInputChange('gstRate', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {gstRates.map((rate) => (
                      <SelectItem key={rate.value} value={rate.value}>
                        {rate.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex space-x-3">
                <Button onClick={calculateGST} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Calculate GST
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
                <CardTitle className="text-blue-600">GST Calculation Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Summary */}
                  <div className="grid grid-cols-1 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Base Amount (Without GST)</div>
                      <div className="text-2xl font-bold text-gray-900">
                        ₹{results.baseAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                      </div>
                    </div>
                    
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">GST Amount ({results.gstRate}%)</div>
                      <div className="text-2xl font-bold text-blue-600">
                        ₹{results.gstAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                      </div>
                    </div>
                    
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Total Amount (With GST)</div>
                      <div className="text-2xl font-bold text-green-600">
                        ₹{results.totalAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                      </div>
                    </div>
                  </div>

                  {/* GST Breakdown */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900">GST Breakdown</h3>
                    
                    <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                      <div className="text-sm text-gray-600 mb-2">For Intrastate Transactions:</div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">CGST ({(results.gstRate/2).toFixed(2)}%)</span>
                          <span className="font-medium">₹{results.cgst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm">SGST ({(results.gstRate/2).toFixed(2)}%)</span>
                          <span className="font-medium">₹{results.sgst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between items-center font-semibold border-t pt-2">
                          <span className="text-sm">Total GST</span>
                          <span>₹{(results.cgst + results.sgst).toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-orange-50 p-4 rounded-lg space-y-3">
                      <div className="text-sm text-gray-600 mb-2">For Interstate Transactions:</div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">IGST ({results.gstRate}%)</span>
                          <span className="font-medium">₹{results.igst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Calculation Formula */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-800 mb-2">Calculation Formula</h3>
                    <div className="text-sm text-blue-700">
                      {mode === 'exclusive' ? (
                        <>
                          <p>GST Amount = Base Amount × GST Rate ÷ 100</p>
                          <p>Total Amount = Base Amount + GST Amount</p>
                        </>
                      ) : (
                        <>
                          <p>Base Amount = Total Amount ÷ (1 + GST Rate ÷ 100)</p>
                          <p>GST Amount = Total Amount - Base Amount</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* GST Information */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>GST Rate Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded">
                  <span className="text-sm font-medium">0% - Exempt Items</span>
                  <span className="text-xs text-gray-600">Basic food items, books</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
                  <span className="text-sm font-medium">5% - Essential Items</span>
                  <span className="text-xs text-gray-600">Sugar, tea, coffee</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-yellow-50 rounded">
                  <span className="text-sm font-medium">12% - Standard Items</span>
                  <span className="text-xs text-gray-600">Computers, processed food</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-orange-50 rounded">
                  <span className="text-sm font-medium">18% - Standard Items</span>
                  <span className="text-xs text-gray-600">Most goods and services</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 rounded">
                  <span className="text-sm font-medium">28% - Luxury Items</span>
                  <span className="text-xs text-gray-600">Cars, cigarettes, luxury goods</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle>GST Components</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Intrastate (Within State)</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• CGST: Central GST (Goes to Central Government)</li>
                    <li>• SGST: State GST (Goes to State Government)</li>
                    <li>• Both are equal to GST Rate ÷ 2</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Interstate (Across States)</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    <li>• IGST: Integrated GST (Goes to Central Government)</li>
                    <li>• Equal to full GST Rate</li>
                    <li>• Later distributed between Central and State</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default GSTCalculator;