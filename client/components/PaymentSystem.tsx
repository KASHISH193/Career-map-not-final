import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { useToast } from '../hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import {
  CreditCard,
  Smartphone,
  Building2,
  Shield,
  Clock,
  Check,
  AlertTriangle,
  DollarSign,
  Lock,
  RefreshCw
} from 'lucide-react';
import { PaymentForm, PaymentMethod, PaymentTransaction } from '../../shared/agreements';

interface PaymentProcessorProps {
  agreementId: string;
  amount: number;
  currency: string;
  onPaymentComplete: (transaction: PaymentTransaction) => void;
  onCancel: () => void;
}

interface EscrowStatusProps {
  transaction: PaymentTransaction;
  onRelease?: () => void;
  onDispute?: () => void;
}

export const PaymentProcessor: React.FC<PaymentProcessorProps> = ({
  agreementId,
  amount,
  currency,
  onPaymentComplete,
  onCancel
}) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
  const [paymentForm, setPaymentForm] = useState<Partial<PaymentForm>>({
    agreementId
  });
  const [processing, setProcessing] = useState(false);
  const { toast } = useToast();

  const paymentMethods = [
    {
      type: 'card',
      provider: 'stripe',
      name: 'Credit/Debit Card',
      icon: <CreditCard className="h-5 w-5" />,
      description: 'Visa, Mastercard, American Express',
      fees: '2.9% + PKR 30'
    },
    {
      type: 'digital_wallet',
      provider: 'jazzcash',
      name: 'JazzCash',
      icon: <Smartphone className="h-5 w-5" />,
      description: 'Mobile wallet payment',
      fees: '1.5% + PKR 10'
    },
    {
      type: 'digital_wallet',
      provider: 'easypaisa',
      name: 'EasyPaisa',
      icon: <Smartphone className="h-5 w-5" />,
      description: 'Mobile wallet payment',
      fees: '1.5% + PKR 10'
    },
    {
      type: 'bank_transfer',
      provider: 'stripe',
      name: 'Bank Transfer',
      icon: <Building2 className="h-5 w-5" />,
      description: 'Direct bank transfer',
      fees: '0.8% + PKR 20'
    }
  ];

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast({
        title: 'Payment Method Required',
        description: 'Please select a payment method',
        variant: 'destructive'
      });
      return;
    }

    setProcessing(true);
    try {
      const response = await fetch('/api/payments/process', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          ...paymentForm,
          paymentMethod: selectedMethod,
          amount,
          currency
        })
      });

      const data = await response.json();

      if (data.success) {
        // If payment gateway returns a redirect URL (for 3D Secure, etc.)
        if (data.data.redirectUrl) {
          window.location.href = data.data.redirectUrl;
        } else {
          toast({
            title: 'Payment Successful',
            description: 'Your payment has been processed and held in escrow'
          });
          onPaymentComplete(data.data.transaction);
        }
      } else {
        throw new Error(data.message);
      }
    } catch (error: any) {
      toast({
        title: 'Payment Failed',
        description: error.message || 'Failed to process payment',
        variant: 'destructive'
      });
    } finally {
      setProcessing(false);
    }
  };

  const renderPaymentForm = () => {
    if (!selectedMethod) return null;

    switch (selectedMethod.type) {
      case 'card':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                placeholder="1234 5678 9012 3456"
                onChange={(e) => setPaymentForm(prev => ({ 
                  ...prev, 
                  cardNumber: e.target.value 
                }))}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiry">Expiry Date</Label>
                <Input
                  id="expiry"
                  placeholder="MM/YY"
                  onChange={(e) => setPaymentForm(prev => ({ 
                    ...prev, 
                    expiry: e.target.value 
                  }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  placeholder="123"
                  type="password"
                  onChange={(e) => setPaymentForm(prev => ({ 
                    ...prev, 
                    cvv: e.target.value 
                  }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardName">Cardholder Name</Label>
              <Input
                id="cardName"
                placeholder="John Doe"
                onChange={(e) => setPaymentForm(prev => ({ 
                  ...prev, 
                  cardName: e.target.value 
                }))}
              />
            </div>
          </div>
        );

      case 'digital_wallet':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Mobile Number</Label>
              <Input
                id="phoneNumber"
                placeholder="+92 300 1234567"
                onChange={(e) => setPaymentForm(prev => ({ 
                  ...prev, 
                  phoneNumber: e.target.value 
                }))}
              />
            </div>
            
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-700">
                You will receive a payment request on your {selectedMethod.name} app. 
                Please approve the transaction to complete payment.
              </p>
            </div>
          </div>
        );

      case 'bank_transfer':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="accountNumber">Account Number</Label>
              <Input
                id="accountNumber"
                placeholder="Enter account number"
                onChange={(e) => setPaymentForm(prev => ({ 
                  ...prev, 
                  accountNumber: e.target.value 
                }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bankName">Bank Name</Label>
              <Select onValueChange={(value) => setPaymentForm(prev => ({ 
                ...prev, 
                bankName: value 
              }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select your bank" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hbl">HBL</SelectItem>
                  <SelectItem value="ubl">UBL</SelectItem>
                  <SelectItem value="mcb">MCB</SelectItem>
                  <SelectItem value="allied">Allied Bank</SelectItem>
                  <SelectItem value="meezan">Meezan Bank</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Secure Payment</h2>
        <Badge variant="outline" className="text-green-600 border-green-600">
          <Shield className="h-3 w-3 mr-1" />
          SSL Secured
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Amount</CardTitle>
          <CardDescription>
            This amount will be held in escrow until tutoring sessions are completed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-primary">
            {currency} {amount.toLocaleString()}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Choose Payment Method</CardTitle>
          <CardDescription>
            Select your preferred payment method
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paymentMethods.map((method) => (
              <div
                key={`${method.type}-${method.provider}`}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedMethod?.provider === method.provider
                    ? 'border-primary bg-primary/5'
                    : 'border-muted hover:border-primary/50'
                }`}
                onClick={() => setSelectedMethod(method as PaymentMethod)}
              >
                <div className="flex items-center gap-3">
                  {method.icon}
                  <div>
                    <div className="font-medium">{method.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {method.description}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Fee: {method.fees}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {selectedMethod && (
        <Card>
          <CardHeader>
            <CardTitle>Payment Details</CardTitle>
            <CardDescription>
              Enter your {selectedMethod.name} details
            </CardDescription>
          </CardHeader>
          <CardContent>
            {renderPaymentForm()}
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button 
          onClick={handlePayment} 
          disabled={!selectedMethod || processing}
        >
          {processing ? (
            <>
              <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Lock className="h-4 w-4 mr-2" />
              Pay Securely
            </>
          )}
        </Button>
      </div>

      <div className="p-4 bg-gray-50 border rounded-lg">
        <div className="flex items-start gap-2">
          <Shield className="h-5 w-5 text-green-600 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium">Escrow Protection</p>
            <p className="text-muted-foreground">
              Your payment is protected by our escrow system. Funds are only released 
              to the tutor after successful completion of tutoring sessions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const EscrowStatus: React.FC<EscrowStatusProps> = ({
  transaction,
  onRelease,
  onDispute
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'held': return 'bg-yellow-100 text-yellow-800';
      case 'released': return 'bg-green-100 text-green-800';
      case 'disputed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'held': return <Clock className="h-4 w-4" />;
      case 'released': return <Check className="h-4 w-4" />;
      case 'disputed': return <AlertTriangle className="h-4 w-4" />;
      case 'refunded': return <RefreshCw className="h-4 w-4" />;
      default: return <DollarSign className="h-4 w-4" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Escrow Status
        </CardTitle>
        <CardDescription>
          Your payment protection status
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span>Payment Amount:</span>
          <span className="font-semibold">
            {transaction.currency} {transaction.amount.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span>Status:</span>
          <Badge className={getStatusColor(transaction.escrowDetails?.status || 'pending')}>
            {getStatusIcon(transaction.escrowDetails?.status || 'pending')}
            <span className="ml-1 capitalize">
              {transaction.escrowDetails?.status || 'pending'}
            </span>
          </Badge>
        </div>

        {transaction.escrowDetails?.disputeDeadline && (
          <div className="flex items-center justify-between">
            <span>Dispute Deadline:</span>
            <span className="text-sm text-muted-foreground">
              {new Date(transaction.escrowDetails.disputeDeadline).toLocaleDateString()}
            </span>
          </div>
        )}

        {transaction.escrowDetails?.status === 'held' && (
          <div className="space-y-2">
            <h4 className="font-medium">Release Conditions:</h4>
            <div className="space-y-1">
              {transaction.escrowDetails.releaseConditions?.map((condition, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  {condition.met ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <Clock className="h-4 w-4 text-yellow-600" />
                  )}
                  <span className={condition.met ? 'text-green-600' : 'text-muted-foreground'}>
                    {condition.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {transaction.escrowDetails?.status === 'held' && (
          <div className="flex gap-2">
            {onRelease && (
              <Button size="sm" onClick={onRelease}>
                Release Payment
              </Button>
            )}
            {onDispute && (
              <Button size="sm" variant="outline" onClick={onDispute}>
                Raise Dispute
              </Button>
            )}
          </div>
        )}

        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="text-sm text-blue-700">
            <p className="font-medium">Escrow Protection Active</p>
            <p>
              Your payment is held securely until all conditions are met. 
              You can raise a dispute if there are any issues with the tutoring service.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const PaymentHistory: React.FC<{ agreementId: string }> = ({ agreementId }) => {
  const [transactions, setTransactions] = useState<PaymentTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await fetch(`/api/payments/history/${agreementId}`, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        const data = await response.json();
        if (data.success) {
          setTransactions(data.data);
        }
      } catch (error) {
        console.error('Failed to fetch payment history:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [agreementId]);

  if (loading) {
    return <div>Loading payment history...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment History</CardTitle>
        <CardDescription>
          Transaction history for this agreement
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.length === 0 ? (
            <p className="text-muted-foreground text-center py-4">
              No payment transactions yet
            </p>
          ) : (
            transactions.map((transaction) => (
              <div key={transaction._id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium capitalize">{transaction.type}</div>
                  <div className="text-sm text-muted-foreground">
                    {new Date(transaction.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">
                    {transaction.currency} {transaction.amount.toLocaleString()}
                  </div>
                  <Badge variant={
                    transaction.status === 'completed' ? 'default' :
                    transaction.status === 'failed' ? 'destructive' :
                    'secondary'
                  }>
                    {transaction.status}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};
