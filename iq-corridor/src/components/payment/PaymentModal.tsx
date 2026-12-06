'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import StripePayment from './StripePayment';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  applicationId: number;
  amount: number;
  description: string;
  onSuccess: () => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  applicationId,
  amount,
  description,
  onSuccess,
}: PaymentModalProps) {
  const [clientSecret, setClientSecret] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const initializePayment = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://127.0.0.1:8000/api/payments/create-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        credentials: 'include',
        body: JSON.stringify({
          amount,
          currency: 'USD',
          application_id: applicationId,
          description,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.client_secret) {
          setClientSecret(data.client_secret);
        } else {
          setError('Failed to initialize payment');
        }
      } else {
        setError('Failed to initialize payment');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    }

    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-xl font-semibold text-gray-900">Make Payment</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          {!clientSecret ? (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <p className="text-2xl font-bold text-gray-900">
                  ${amount.toFixed(2)}
                </p>
                <p className="text-gray-600 mt-1">{description}</p>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">{error}</p>
                </div>
              )}

              <button
                onClick={initializePayment}
                disabled={isLoading}
                className="w-full py-3 px-4 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors"
              >
                {isLoading ? 'Initializing...' : 'Proceed to Payment'}
              </button>
            </div>
          ) : (
            <StripePayment
              clientSecret={clientSecret}
              amount={amount}
              description={description}
              applicationId={applicationId}
              onSuccess={() => {
                onSuccess();
                onClose();
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
