import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiLock, FiCheck, FiCreditCard, FiSmartphone } from 'react-icons/fi';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', desc: 'GPay, PhonePe, Paytm', icon: FiSmartphone },
  { id: 'card', label: 'Debit/Credit Card', desc: 'Visa, Mastercard, Rupay', icon: FiCreditCard },
  { id: 'netbanking', label: 'Net Banking', desc: 'All major banks', icon: FiLock },
  { id: 'cash', label: 'Pay at Spot', desc: 'Cash payment to host', icon: FiLock },
];

const Payment = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Mock booking data
  const booking = {
    id: bookingId || 'PK123456',
    spotTitle: 'Safe Driveway near MG Road Metro',
    duration: '3 hours',
    amount: 90,
    serviceFee: 9,
    total: 99,
  };

  const handlePayment = () => {
    setIsProcessing(true);

    // Simulate Razorpay payment (placeholder)
    // In production: call backend → initiate Razorpay order → open Razorpay checkout
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 2500);
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheck className="text-4xl text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Payment Successful!</h2>
          <p className="text-gray-500 mt-2 mb-6">Your parking spot is confirmed</p>

          <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-gray-500">Transaction ID</span>
              <span className="font-mono text-xs">#TXN{Date.now().toString().slice(-8)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Amount Paid</span>
              <span className="font-bold text-green-600">₹{booking.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Method</span>
              <span className="font-medium">{PAYMENT_METHODS.find(m => m.id === selectedMethod)?.label}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Booking</span>
              <span className="font-medium">{booking.spotTitle}</span>
            </div>
          </div>

          <div className="space-y-3">
            <button onClick={() => navigate('/dashboard/driver')} className="w-full btn-primary">
              View My Bookings
            </button>
            <button onClick={() => navigate('/')} className="w-full btn-outline">
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-lg mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Complete Payment</h1>
          <p className="text-sm text-gray-500 mt-1">Secure payment powered by Razorpay</p>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl p-5 shadow-sm mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Parking: {booking.spotTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Duration</span>
              <span>{booking.duration}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Parking Fee</span>
              <span>₹{booking.amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Service Fee</span>
              <span>₹{booking.serviceFee}</span>
            </div>
            <hr />
            <div className="flex justify-between font-bold text-base">
              <span>Total</span>
              <span className="text-primary-600">₹{booking.total}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl p-5 shadow-sm mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Select Payment Method</h3>
          <div className="space-y-2">
            {PAYMENT_METHODS.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all text-left ${
                  selectedMethod === method.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <method.icon className={`text-lg ${selectedMethod === method.id ? 'text-primary-600' : 'text-gray-400'}`} />
                <div>
                  <p className="font-medium text-sm">{method.label}</p>
                  <p className="text-xs text-gray-500">{method.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* UPI Input */}
        {selectedMethod === 'upi' && (
          <div className="bg-white rounded-xl p-5 shadow-sm mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Enter UPI ID</h3>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="yourname@upi"
              className="input-field"
            />
            <p className="text-xs text-gray-400 mt-2">Or scan QR code in the app</p>
          </div>
        )}

        {/* Card Input */}
        {selectedMethod === 'card' && (
          <div className="bg-white rounded-xl p-5 shadow-sm mb-6 space-y-3">
            <h3 className="font-semibold text-gray-900 mb-3">Card Details</h3>
            <input
              type="text"
              placeholder="Card Number"
              value={cardData.number}
              onChange={(e) => setCardData(p => ({...p, number: e.target.value}))}
              className="input-field"
              maxLength={19}
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                value={cardData.expiry}
                onChange={(e) => setCardData(p => ({...p, expiry: e.target.value}))}
                className="input-field"
                maxLength={5}
              />
              <input
                type="password"
                placeholder="CVV"
                value={cardData.cvv}
                onChange={(e) => setCardData(p => ({...p, cvv: e.target.value}))}
                className="input-field"
                maxLength={4}
              />
            </div>
            <input
              type="text"
              placeholder="Cardholder Name"
              value={cardData.name}
              onChange={(e) => setCardData(p => ({...p, name: e.target.value}))}
              className="input-field"
            />
          </div>
        )}

        {/* Pay Button */}
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all flex items-center justify-center gap-2 ${
            isProcessing
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-primary-600 hover:bg-primary-700'
          }`}
        >
          <FiLock />
          {isProcessing ? 'Processing...' : `Pay ₹${booking.total}`}
        </button>

        <p className="text-xs text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
          <FiLock className="text-xs" /> Secured by Razorpay • 256-bit encryption
        </p>
      </div>
    </div>
  );
};

export default Payment;
